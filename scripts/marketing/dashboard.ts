/**
 * Unified Marketing Dashboard — All Platforms
 *
 * Usage:
 *   npx tsx scripts/marketing/dashboard.ts              # Full summary
 *   npx tsx scripts/marketing/dashboard.ts check-all    # Scrape engagement from all platforms
 *   npx tsx scripts/marketing/dashboard.ts open-all     # Open all posts in browser
 */

import { chromium } from "playwright";
import { readFileSync, writeFileSync, existsSync } from "fs";
import path from "path";
import { loadCookies, saveCookies, hasCookies } from "./lib/cookies.js";
import { sleep, randomDelay } from "./lib/anti-spam.js";
import { getLog } from "./lib/tracker.js";

const MARKETING_DIR = path.join(process.cwd(), "public", "marketing");
const ENGAGEMENT_PATH = path.join(MARKETING_DIR, "engagement.json");
const PINS_DIR = path.join(process.cwd(), "public", "pins");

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
  return JSON.parse(readFileSync(ENGAGEMENT_PATH, "utf-8"));
}

function saveEngagement(data: Engagement[]): void {
  writeFileSync(ENGAGEMENT_PATH, JSON.stringify(data, null, 2));
}

function summary() {
  const log = getLog();
  const engagement = getEngagement();

  const platforms = ["pinterest", "quora", "facebook"];
  const now = new Date();
  const today = now.toISOString().slice(0, 10);
  const weekAgo = new Date(now.getTime() - 7 * 86400000).toISOString();

  console.log("");
  console.log("┌────────────────────────────────────────────────────────┐");
  console.log("│          ORANGUTANY COMMUNITY OUTREACH REPORT          │");
  console.log("│          " + today + "                                    │");
  console.log("├────────────────────────────────────────────────────────┤");

  // Per platform summary
  for (const platform of platforms) {
    const posts = log.filter((e) => e.platform === platform);
    const todayPosts = posts.filter((e) => e.posted_at.startsWith(today));
    const weekPosts = posts.filter((e) => e.posted_at >= weekAgo);
    const eng = engagement.filter((e) => e.platform === platform);

    const totalImpressions = eng.reduce((n, e) => n + e.impressions, 0);
    const totalClicks = eng.reduce((n, e) => n + e.clicks, 0);
    const totalSaves = eng.reduce((n, e) => n + e.saves, 0);
    const totalUpvotes = eng.reduce((n, e) => n + e.upvotes, 0);
    const totalComments = eng.reduce((n, e) => n + e.comments, 0);

    const icon = platform === "pinterest" ? "📌" : platform === "quora" ? "❓" : "📘";
    console.log(`│                                                        │`);
    console.log(`│  ${icon} ${platform.toUpperCase().padEnd(52)}│`);
    console.log(`│    Posts: ${String(posts.length).padEnd(6)} (today: ${String(todayPosts.length).padEnd(3)} this week: ${String(weekPosts.length).padEnd(3)})     │`);

    if (eng.length > 0) {
      if (platform === "pinterest") {
        console.log(`│    Impressions: ${String(totalImpressions).padEnd(10)} Saves: ${String(totalSaves).padEnd(10)}      │`);
        console.log(`│    Clicks: ${String(totalClicks).padEnd(10)}     Comments: ${String(totalComments).padEnd(10)} │`);
      } else if (platform === "quora") {
        console.log(`│    Upvotes: ${String(totalUpvotes).padEnd(10)}    Views: ${String(totalImpressions).padEnd(10)}     │`);
        console.log(`│    Comments: ${String(totalComments).padEnd(10)}                              │`);
      } else {
        console.log(`│    Likes: ${String(totalUpvotes).padEnd(10)}     Shares: ${String(totalSaves).padEnd(10)}     │`);
        console.log(`│    Comments: ${String(totalComments).padEnd(10)}   Reach: ${String(totalImpressions).padEnd(10)}    │`);
      }

      // Top performer
      const top = [...eng].sort((a, b) => (b.impressions + b.upvotes * 10) - (a.impressions + a.upvotes * 10))[0];
      if (top) {
        console.log(`│    Best: ${top.title.slice(0, 45).padEnd(45)}  │`);
      }
    } else {
      console.log(`│    (no engagement data yet — run 'check-all')         │`);
    }
  }

  // Pinterest upload progress
  const uploadedPath = path.join(PINS_DIR, "uploaded.json");
  if (existsSync(uploadedPath)) {
    const uploaded = JSON.parse(readFileSync(uploadedPath, "utf-8"));
    console.log(`│                                                        │`);
    console.log(`├────────────────────────────────────────────────────────┤`);
    console.log(`│  📊 PINTEREST UPLOAD PROGRESS                          │`);
    const pct = Math.round((uploaded.length / 144) * 100);
    const bar = "█".repeat(Math.round(pct / 4)).padEnd(25);
    console.log(`│    [${bar}] ${pct}% (${uploaded.length}/144)`.padEnd(57) + "│");
  }

  // Total reach estimate
  const totalReach = engagement.reduce((n, e) => n + e.impressions, 0);
  const totalEngagement = engagement.reduce((n, e) => n + e.upvotes + e.comments + e.saves + e.clicks, 0);

  console.log(`│                                                        │`);
  console.log(`├────────────────────────────────────────────────────────┤`);
  console.log(`│  🌍 TOTAL REACH                                        │`);
  console.log(`│    Total impressions:    ${String(totalReach).padEnd(10)}                    │`);
  console.log(`│    Total engagement:     ${String(totalEngagement).padEnd(10)}                    │`);
  console.log(`│    Posts across all:     ${String(log.length).padEnd(10)}                    │`);
  console.log(`└────────────────────────────────────────────────────────┘`);
  console.log("");
}

async function checkAll() {
  console.log("Checking engagement across all platforms...\n");
  const engagement = getEngagement();

  // Pinterest — check pin analytics
  if (hasCookies("pinterest")) {
    console.log("📌 Checking Pinterest...");
    const browser = await chromium.launch({ headless: false, slowMo: 50 });
    const context = await browser.newContext({ viewport: { width: 1280, height: 800 } });

    const cookiesPath = path.join(PINS_DIR, ".pinterest-cookies.json");
    if (existsSync(cookiesPath)) {
      const cookies = JSON.parse(readFileSync(cookiesPath, "utf-8"));
      await context.addCookies(cookies);
    }

    const page = await context.newPage();

    // Go to analytics overview
    await page.goto("https://ca.pinterest.com/OrangutanyMushrooms/_saved/", {
      waitUntil: "domcontentloaded",
      timeout: 30000,
    }).catch(() => {});
    await sleep(3000);

    // Try analytics page
    await page.goto("https://analytics.pinterest.com/", {
      waitUntil: "domcontentloaded",
      timeout: 30000,
    }).catch(() => {});
    await sleep(3000);

    // Scrape overall stats
    const allText = await page.locator("body").textContent().catch(() => "");
    const impressionMatch = allText?.match(/([\d,.]+)\s*impression/i);
    const clickMatch = allText?.match(/([\d,.]+)\s*click/i);
    const saveMatch = allText?.match(/([\d,.]+)\s*save/i);

    if (impressionMatch || clickMatch || saveMatch) {
      const parseNum = (s: string) => parseInt(s.replace(/[,.\s]/g, "")) || 0;

      // Update aggregate Pinterest engagement
      const pinEng: Engagement = {
        platform: "pinterest",
        url: "https://ca.pinterest.com/OrangutanyMushrooms/",
        title: "All Pins (aggregate)",
        posted_at: new Date().toISOString(),
        impressions: impressionMatch ? parseNum(impressionMatch[1]) : 0,
        clicks: clickMatch ? parseNum(clickMatch[1]) : 0,
        saves: saveMatch ? parseNum(saveMatch[1]) : 0,
        upvotes: 0,
        comments: 0,
        last_checked: new Date().toISOString(),
      };

      const idx = engagement.findIndex((e) => e.platform === "pinterest" && e.title === "All Pins (aggregate)");
      if (idx >= 0) engagement[idx] = pinEng;
      else engagement.push(pinEng);

      console.log(`  Impressions: ${pinEng.impressions}, Clicks: ${pinEng.clicks}, Saves: ${pinEng.saves}`);
    } else {
      console.log("  Could not scrape Pinterest analytics (may need business account access)");
    }

    await browser.close();
  } else {
    console.log("📌 Pinterest: no cookies, skipping");
  }

  // Quora — check answer stats
  if (hasCookies("quora")) {
    console.log("\n❓ Checking Quora...");
    const quoraLog = getLog().filter((e) => e.platform === "quora" && e.url);

    if (quoraLog.length > 0) {
      const browser = await chromium.launch({ headless: false, slowMo: 50 });
      const context = await browser.newContext({ viewport: { width: 1280, height: 800 } });
      await loadCookies(context, "quora");
      const page = await context.newPage();

      for (const entry of quoraLog) {
        if (!entry.url) continue;
        console.log(`  Checking: ${entry.url.slice(0, 60)}`);

        await page.goto(entry.url, { waitUntil: "domcontentloaded", timeout: 30000 }).catch(() => {});
        await sleep(3000);

        // Scrape stats
        let upvotes = 0;
        let views = 0;
        let comments = 0;

        const pageText = await page.locator("body").textContent().catch(() => "");

        // Look for upvote counts
        const upvoteEls = await page.locator('button[class*="upvote"], [aria-label*="upvote"]').allTextContents();
        for (const t of upvoteEls) {
          const num = parseInt(t.replace(/[^\d]/g, ""));
          if (!isNaN(num) && num > 0) upvotes = Math.max(upvotes, num);
        }

        // Views
        const viewMatch = pageText?.match(/([\d,.]+[KkMm]?)\s*views?/);
        if (viewMatch) {
          let v = viewMatch[1].replace(/,/g, "");
          if (/[Kk]$/.test(v)) views = Math.round(parseFloat(v) * 1000);
          else if (/[Mm]$/.test(v)) views = Math.round(parseFloat(v) * 1000000);
          else views = parseInt(v) || 0;
        }

        const eng: Engagement = {
          platform: "quora",
          url: entry.url,
          title: entry.url.split("/").pop()?.replace(/-/g, " ").slice(0, 60) || "",
          posted_at: entry.posted_at,
          impressions: views,
          clicks: 0,
          saves: 0,
          upvotes,
          comments,
          last_checked: new Date().toISOString(),
        };

        const idx = engagement.findIndex((e) => e.url === entry.url);
        if (idx >= 0) engagement[idx] = eng;
        else engagement.push(eng);

        console.log(`    ▲${upvotes} upvotes, 👁${views} views`);
        await randomDelay(3, 6);
      }

      await saveCookies(context, "quora");
      await browser.close();
    } else {
      console.log("  No answers posted yet");
    }
  } else {
    console.log("❓ Quora: no cookies, skipping");
  }

  saveEngagement(engagement);
  console.log("\nEngagement data saved! Run without args to see dashboard.");
}

async function openAll() {
  const log = getLog();
  if (log.length === 0) {
    console.log("No posts yet.");
    return;
  }

  console.log(`Opening ${log.length} posts across all platforms...\n`);

  const browser = await chromium.launch({ headless: false });
  const context = await browser.newContext({ viewport: { width: 1280, height: 900 } });

  // Load all available cookies
  for (const platform of ["quora", "facebook"]) {
    if (hasCookies(platform)) {
      try { await loadCookies(context, platform); } catch {}
    }
  }
  const pinterestCookies = path.join(PINS_DIR, ".pinterest-cookies.json");
  if (existsSync(pinterestCookies)) {
    const cookies = JSON.parse(readFileSync(pinterestCookies, "utf-8"));
    await context.addCookies(cookies);
  }

  for (const entry of log) {
    if (!entry.url) continue;
    const page = await context.newPage();
    await page.goto(entry.url, { waitUntil: "domcontentloaded", timeout: 15000 }).catch(() => {});
    console.log(`  ${entry.platform}: ${entry.url.slice(0, 70)}`);
    await sleep(300);
  }

  console.log(`\n${log.length} tabs opened. Press Ctrl+C when done.`);
  await new Promise(() => {});
}

// CLI
const command = process.argv[2];

if (command === "check-all") {
  checkAll().catch(console.error);
} else if (command === "open-all") {
  openAll().catch(console.error);
} else {
  summary();
}
