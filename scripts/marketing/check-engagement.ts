/**
 * Check Engagement Across All Platforms
 *
 * Scrapes interaction data (views, upvotes, saves, clicks, comments)
 * from all platforms where we've posted, updates engagement.json,
 * then regenerates report-data.json for the dashboard page.
 *
 * Usage:
 *   npx tsx scripts/marketing/check-engagement.ts
 *
 * Needs: Quora cookies (login once), Pinterest cookies (from pin uploads)
 * Will skip platforms where cookies are missing.
 */

import { chromium } from "playwright";
import { readFileSync, writeFileSync, existsSync } from "fs";
import path from "path";
import { loadCookies, saveCookies, hasCookies } from "./lib/cookies.js";
import { sleep, randomDelay } from "./lib/anti-spam.js";
import { getLog } from "./lib/tracker.js";

const MARKETING_DIR = path.join(process.cwd(), "public", "marketing");
const PINS_DIR = path.join(process.cwd(), "public", "pins");
const ENGAGEMENT_PATH = path.join(MARKETING_DIR, "engagement.json");

interface Engagement {
  platform: string;
  url: string;
  title: string;
  posted_at: string;
  impressions: number;
  clicks: number;
  saves: number;
  upvotes: number;
  comments: number;
  last_checked: string;
}

function getEngagement(): Engagement[] {
  if (!existsSync(ENGAGEMENT_PATH)) return [];
  try { return JSON.parse(readFileSync(ENGAGEMENT_PATH, "utf-8")); } catch { return []; }
}

function saveEngagement(data: Engagement[]): void {
  writeFileSync(ENGAGEMENT_PATH, JSON.stringify(data, null, 2));
}

function upsert(data: Engagement[], entry: Engagement): void {
  const idx = data.findIndex((e) => e.url === entry.url && e.platform === entry.platform);
  if (idx >= 0) data[idx] = entry;
  else data.push(entry);
}

async function checkPinterest(engagement: Engagement[]): Promise<void> {
  const cookiesPath = path.join(PINS_DIR, ".pinterest-cookies.json");
  if (!existsSync(cookiesPath)) {
    console.log("  No Pinterest cookies, skipping");
    return;
  }

  const browser = await chromium.launch({ headless: false, slowMo: 50 });
  const context = await browser.newContext({ viewport: { width: 1280, height: 800 } });
  const cookies = JSON.parse(readFileSync(cookiesPath, "utf-8"));
  await context.addCookies(cookies);
  const page = await context.newPage();

  // Check Pinterest analytics
  console.log("  Checking analytics page...");
  await page.goto("https://analytics.pinterest.com/", {
    waitUntil: "domcontentloaded",
    timeout: 30000,
  }).catch(() => {});
  await sleep(5000);

  // Try business analytics overview
  let impressions = 0, clicks = 0, saves = 0;
  const bodyText = await page.locator("body").textContent().catch(() => "") || "";

  // Parse numbers from analytics page
  const parseNum = (s: string): number => {
    s = s.replace(/,/g, "");
    if (/[Kk]$/.test(s)) return Math.round(parseFloat(s) * 1000);
    if (/[Mm]$/.test(s)) return Math.round(parseFloat(s) * 1000000);
    return parseInt(s) || 0;
  };

  const impMatch = bodyText.match(/([\d,.]+[KkMm]?)\s*(?:total\s+)?impression/i);
  const clickMatch = bodyText.match(/([\d,.]+[KkMm]?)\s*(?:total\s+)?(?:outbound\s+)?click/i);
  const saveMatch = bodyText.match(/([\d,.]+[KkMm]?)\s*(?:total\s+)?save/i);

  if (impMatch) impressions = parseNum(impMatch[1]);
  if (clickMatch) clicks = parseNum(clickMatch[1]);
  if (saveMatch) saves = parseNum(saveMatch[1]);

  // Also try the profile page for follower/pin stats
  await page.goto("https://ca.pinterest.com/OrangutanyMushrooms/", {
    waitUntil: "domcontentloaded",
    timeout: 30000,
  }).catch(() => {});
  await sleep(3000);

  const profileText = await page.locator("body").textContent().catch(() => "") || "";
  const followerMatch = profileText.match(/([\d,.]+)\s*follower/i);
  const followers = followerMatch ? parseNum(followerMatch[1]) : 0;

  // Now check individual boards for pin counts
  const boards = ["mushroom-identification-guide", "poisonous-mushrooms-to-avoid", "edible-wild-mushrooms", "mushroom-facts"];
  for (const board of boards) {
    await page.goto(`https://ca.pinterest.com/OrangutanyMushrooms/${board}/`, {
      waitUntil: "domcontentloaded",
      timeout: 20000,
    }).catch(() => {});
    await sleep(2000);

    const boardText = await page.locator("body").textContent().catch(() => "") || "";
    const pinCountMatch = boardText.match(/(\d+)\s*Pin/);
    const pinCount = pinCountMatch ? parseInt(pinCountMatch[1]) : 0;

    const boardName = board.replace(/-/g, " ").replace(/\b\w/g, (c) => c.toUpperCase());

    upsert(engagement, {
      platform: "pinterest",
      url: `https://ca.pinterest.com/OrangutanyMushrooms/${board}/`,
      title: `Board: ${boardName}`,
      posted_at: new Date().toISOString(),
      impressions: 0,
      clicks: 0,
      saves: pinCount,
      upvotes: 0,
      comments: 0,
      last_checked: new Date().toISOString(),
    });

    console.log(`  Board "${boardName}": ${pinCount} pins`);
  }

  // Aggregate stats
  upsert(engagement, {
    platform: "pinterest",
    url: "https://ca.pinterest.com/OrangutanyMushrooms/",
    title: "All Pins (aggregate)",
    posted_at: new Date().toISOString(),
    impressions,
    clicks,
    saves,
    upvotes: followers,
    comments: 0,
    last_checked: new Date().toISOString(),
  });

  console.log(`  Aggregate: ${impressions} impressions, ${clicks} clicks, ${saves} saves, ${followers} followers`);

  // Save refreshed cookies
  const newCookies = await context.cookies();
  writeFileSync(cookiesPath, JSON.stringify(newCookies, null, 2));
  await browser.close();
}

async function checkQuora(engagement: Engagement[]): Promise<void> {
  if (!hasCookies("quora")) {
    console.log("  No Quora cookies, skipping");
    return;
  }

  const quoraLog = getLog().filter((e) => e.platform === "quora" && e.url);
  if (quoraLog.length === 0) {
    console.log("  No Quora answers to check");
    return;
  }

  const browser = await chromium.launch({ headless: false, slowMo: 50 });
  const context = await browser.newContext({ viewport: { width: 1280, height: 800 } });
  await loadCookies(context, "quora");
  const page = await context.newPage();

  // Check Quora profile stats first
  console.log("  Checking profile stats...");
  await page.goto("https://www.quora.com/profile", {
    waitUntil: "domcontentloaded",
    timeout: 30000,
  }).catch(() => {});
  await sleep(3000);

  const profileText = await page.locator("body").textContent().catch(() => "") || "";
  const answerViewsMatch = profileText.match(/([\d,.]+[KkMm]?)\s*(?:content\s+)?views?/i);
  const totalViews = answerViewsMatch ? parseInt(answerViewsMatch[1].replace(/,/g, "")) || 0 : 0;

  if (totalViews > 0) {
    console.log(`  Profile total views: ${totalViews}`);
  }

  // Check each answered question
  console.log(`  Checking ${quoraLog.length} answered questions...`);
  for (const entry of quoraLog) {
    if (!entry.url) continue;

    await page.goto(entry.url, {
      waitUntil: "domcontentloaded",
      timeout: 20000,
    }).catch(() => {});
    await sleep(3000);

    let upvotes = 0;
    let views = 0;
    let comments = 0;

    // Page shows "You've written an answer" banner — our answer is below other answers
    // Click the banner to jump to our answer
    const ourAnswerLink = page.locator('text="You\'ve written an answer"').first();
    if (await ourAnswerLink.isVisible({ timeout: 3000 }).catch(() => false)) {
      await ourAnswerLink.click();
      await sleep(2000);
    } else {
      // Scroll down to find our answer
      for (let s = 0; s < 10; s++) {
        await page.evaluate(() => window.scrollBy(0, 800));
        await sleep(800);
        // Check if we can see "- Varun" or "Hope that helps" (our answer signature)
        const varunVisible = await page.locator('text="- Varun"').isVisible().catch(() => false);
        if (varunVisible) break;
      }
    }

    await sleep(1000);

    // Now find the upvote count specifically near our answer
    // Quora format: "Upvote · 174" button with numbers
    // Our answer is new so likely 0 or small number
    const answerStats = await page.evaluate(() => {
      // Find "- Varun" or "Hope that helps" to locate our answer
      const allSpans = document.querySelectorAll("span, p");
      let ourAnswerEl: Element | null = null;

      for (const el of allSpans) {
        const text = el.textContent?.trim() || "";
        if (text === "- Varun" || text.endsWith("- Varun")) {
          ourAnswerEl = el;
          break;
        }
      }

      if (!ourAnswerEl) {
        return { found: false, upvotes: 0, comments: 0 };
      }

      // Walk up to find the answer container (a large parent div)
      let container: Element | null = ourAnswerEl;
      for (let i = 0; i < 30; i++) {
        container = container?.parentElement || null;
        if (!container) break;
        // Answer containers are typically 300px+ tall
        if (container.clientHeight > 250 && container.clientWidth > 500) break;
      }

      if (!container) {
        return { found: true, upvotes: 0, comments: 0 };
      }

      // Find "Upvote" button within this container and get the number next to it
      const buttons = container.querySelectorAll("button");
      let upvotes = 0;
      let comments = 0;

      for (const btn of buttons) {
        const text = btn.textContent?.trim() || "";
        const ariaLabel = (btn.getAttribute("aria-label") || "").toLowerCase();

        // "Upvote · 3" or just "Upvote" (0 upvotes)
        if (ariaLabel.includes("upvote") || text.startsWith("Upvote")) {
          // The number might be the next sibling or inside the button
          const numMatch = text.match(/(\d+)/);
          if (numMatch) {
            const n = parseInt(numMatch[1]);
            // Sanity check: our new answers won't have >1000 upvotes
            if (n < 1000) upvotes = n;
          }
        }

        // Comment count
        if (text.includes("Comment") || text.includes("comment")) {
          const numMatch = text.match(/(\d+)/);
          if (numMatch) {
            const n = parseInt(numMatch[1]);
            if (n < 1000) comments = n;
          }
        }
      }

      return { found: true, upvotes, comments };
    }).catch(() => ({ found: false, upvotes: 0, comments: 0 }));

    upvotes = answerStats.upvotes;
    comments = answerStats.comments;

    // Views: check "All related (N)" count as a proxy for question popularity
    const relatedText = await page.locator('text=/All related/i').first().textContent().catch(() => "");
    const relatedMatch = relatedText?.match(/(\d+)/);
    views = relatedMatch ? parseInt(relatedMatch[1]) : 0;

    const title = entry.url.split("/").pop()?.replace(/-/g, " ").replace(/\?.*/, "").slice(0, 80) || "";

    upsert(engagement, {
      platform: "quora",
      url: entry.url,
      title,
      posted_at: entry.posted_at,
      impressions: views,
      clicks: 0,
      saves: 0,
      upvotes,
      comments,
      last_checked: new Date().toISOString(),
    });

    console.log(`  ${title.slice(0, 50)}... ▲${upvotes} 👁${views} 💬${comments}`);
    await randomDelay(2, 5);
  }

  await saveCookies(context, "quora");
  await browser.close();
}

async function checkFacebook(engagement: Engagement[]): Promise<void> {
  if (!hasCookies("facebook")) {
    console.log("  No Facebook cookies, skipping");
    return;
  }

  const fbLog = getLog().filter((e) => e.platform === "facebook" && e.url);
  if (fbLog.length === 0) {
    console.log("  No Facebook posts to check");
    return;
  }

  // Facebook scraping would go here — similar pattern
  console.log(`  ${fbLog.length} Facebook posts (scraping not yet implemented)`);
}

async function main() {
  console.log("═══════════════════════════════════════════");
  console.log("  CHECKING ENGAGEMENT ACROSS ALL PLATFORMS");
  console.log("═══════════════════════════════════════════\n");

  const engagement = getEngagement();

  // Auto-discover platforms from post log
  const log = getLog();
  const activePlatforms = [...new Set(log.map((e) => e.platform))];
  console.log(`Active platforms: ${activePlatforms.join(", ") || "none"}\n`);

  // Platform checkers — add new ones here as platforms are added
  const checkers: Record<string, (eng: Engagement[]) => Promise<void>> = {
    pinterest: checkPinterest,
    quora: checkQuora,
    facebook: checkFacebook,
    // When adding TikTok, Instagram, etc:
    // tiktok: checkTikTok,
    // instagram: checkInstagram,
  };

  const icons: Record<string, string> = {
    pinterest: "📌",
    quora: "❓",
    facebook: "📘",
    tiktok: "🎵",
    instagram: "📸",
    youtube: "▶️",
    reddit: "🟠",
  };

  // Always check Pinterest + Quora, plus any new platforms with posts
  const toCheck = new Set([...activePlatforms, "pinterest", "quora"]);

  for (const platform of toCheck) {
    const icon = icons[platform] || "📊";
    console.log(`${icon} ${platform.charAt(0).toUpperCase() + platform.slice(1)}`);

    if (checkers[platform]) {
      await checkers[platform](engagement).catch((e: Error) => console.log(`  Error: ${e.message}`));
    } else {
      const count = log.filter((e) => e.platform === platform).length;
      console.log(`  ${count} posts tracked (no engagement scraper yet — add check${platform.charAt(0).toUpperCase() + platform.slice(1)}() to check-engagement.ts)`);
    }
    console.log("");
  }

  // Save engagement data
  saveEngagement(engagement);
  console.log(`\nEngagement data saved (${engagement.length} entries)`);

  // Regenerate report data for dashboard
  console.log("Regenerating dashboard data...");
  const { execSync } = await import("child_process");
  execSync("npx tsx scripts/marketing/generate-report-data.ts", { stdio: "inherit" });

  // Print quick summary
  const allLog = getLog();
  const totalImpressions = engagement.reduce((n, e) => n + e.impressions, 0);
  const totalUpvotes = engagement.reduce((n, e) => n + e.upvotes, 0);
  const totalComments = engagement.reduce((n, e) => n + e.comments, 0);

  console.log("\n═══════════════════════════════════════════");
  console.log("  SUMMARY");
  console.log("═══════════════════════════════════════════");
  console.log(`  Total posts:       ${allLog.length}`);
  console.log(`  Total impressions: ${totalImpressions.toLocaleString()}`);
  console.log(`  Total upvotes:     ${totalUpvotes}`);
  console.log(`  Total comments:    ${totalComments}`);
  console.log(`  Platforms active:  ${[...new Set(allLog.map((e) => e.platform))].join(", ")}`);
  console.log("═══════════════════════════════════════════");
  console.log("\nDashboard updated. View at: guide.orangutany.com/marketingreport");
  console.log("Or locally: npx next dev -p 3002 → localhost:3002/marketingreport");
}

main().catch(console.error);
