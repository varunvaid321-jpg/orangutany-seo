/**
 * Quora Dashboard — Gamified Stats & Review
 *
 * Usage:
 *   npx tsx scripts/marketing/quora-dashboard.ts stats        # Show scoreboard
 *   npx tsx scripts/marketing/quora-dashboard.ts open-all     # Open all answered pages in browser
 *   npx tsx scripts/marketing/quora-dashboard.ts check-stats  # Scrape upvotes/views on answered questions
 */

import { chromium } from "playwright";
import { readFileSync, writeFileSync, existsSync } from "fs";
import path from "path";
import { loadCookies, saveCookies, hasCookies } from "./lib/cookies.js";
import { sleep, randomDelay } from "./lib/anti-spam.js";
import { getLog } from "./lib/tracker.js";

const MARKETING_DIR = path.join(process.cwd(), "public", "marketing");
const QUESTIONS_PATH = path.join(MARKETING_DIR, "quora-questions.json");
const STATS_PATH = path.join(MARKETING_DIR, "quora-stats.json");

interface AnswerStats {
  url: string;
  title: string;
  species: string;
  posted_at: string;
  upvotes: number;
  views: number;
  comments: number;
  last_checked: string;
}

function getStats(): AnswerStats[] {
  if (!existsSync(STATS_PATH)) return [];
  return JSON.parse(readFileSync(STATS_PATH, "utf-8"));
}

function saveStats(stats: AnswerStats[]): void {
  writeFileSync(STATS_PATH, JSON.stringify(stats, null, 2));
}

function stats() {
  const log = getLog().filter((e) => e.platform === "quora");
  const answerStats = getStats();

  console.log("╔══════════════════════════════════════════════════╗");
  console.log("║           🍄 QUORA MUSHROOM SCOREBOARD          ║");
  console.log("╠══════════════════════════════════════════════════╣");
  console.log(`║  Total answers posted:  ${String(log.length).padStart(4)}                     ║`);

  const totalUpvotes = answerStats.reduce((n, s) => n + s.upvotes, 0);
  const totalViews = answerStats.reduce((n, s) => n + s.views, 0);
  const totalComments = answerStats.reduce((n, s) => n + s.comments, 0);

  console.log(`║  Total upvotes:         ${String(totalUpvotes).padStart(4)}                     ║`);
  console.log(`║  Total views:           ${String(totalViews).padStart(6)}                   ║`);
  console.log(`║  Total comments:        ${String(totalComments).padStart(4)}                     ║`);
  console.log("╠══════════════════════════════════════════════════╣");

  // By day
  const byDay: Record<string, number> = {};
  for (const entry of log) {
    const day = entry.posted_at.slice(0, 10);
    byDay[day] = (byDay[day] || 0) + 1;
  }
  console.log("║  Posts by day:                                   ║");
  for (const [day, count] of Object.entries(byDay).sort()) {
    const bar = "█".repeat(Math.min(count, 20));
    console.log(`║    ${day}  ${bar} ${count}`.padEnd(51) + "║");
  }

  // Top performing answers
  if (answerStats.length > 0) {
    console.log("╠══════════════════════════════════════════════════╣");
    console.log("║  TOP ANSWERS (by upvotes):                       ║");
    const sorted = [...answerStats].sort((a, b) => b.upvotes - a.upvotes);
    for (const s of sorted.slice(0, 5)) {
      const title = s.title.slice(0, 35).padEnd(35);
      console.log(`║    ${title} ▲${s.upvotes} 👁${s.views}`.padEnd(51) + "║");
    }
  }

  console.log("╠══════════════════════════════════════════════════╣");

  // Unanswered questions remaining
  if (existsSync(QUESTIONS_PATH)) {
    const questions = JSON.parse(readFileSync(QUESTIONS_PATH, "utf-8"));
    const remaining = questions.filter((q: any) => !q.answered).length;
    console.log(`║  Questions in bank:     ${String(questions.length).padStart(4)}                     ║`);
    console.log(`║  Remaining to answer:   ${String(remaining).padStart(4)}                     ║`);
  }

  // Next milestone
  const nextMilestone = [10, 25, 50, 100, 250, 500].find((m) => m > log.length) || 1000;
  const toGo = nextMilestone - log.length;
  console.log(`║  Next milestone:        ${String(nextMilestone).padStart(4)} (${toGo} to go)`.padEnd(51) + "║");
  console.log("╚══════════════════════════════════════════════════╝");
}

async function openAll() {
  const log = getLog().filter((e) => e.platform === "quora" && e.url);
  if (log.length === 0) {
    console.log("No answered questions yet.");
    return;
  }

  console.log(`Opening ${log.length} answered questions in browser...\n`);

  const browser = await chromium.launch({ headless: false });
  const context = await browser.newContext({ viewport: { width: 1280, height: 900 } });

  if (hasCookies("quora")) {
    await loadCookies(context, "quora");
  }

  for (const entry of log) {
    const page = await context.newPage();
    await page.goto(entry.url!, { waitUntil: "domcontentloaded", timeout: 30000 }).catch(() => {});
    console.log(`  Opened: ${entry.url}`);
    await sleep(500);
  }

  console.log(`\n${log.length} tabs opened. Review your answers!`);
  console.log("Press Ctrl+C when done reviewing.");

  // Keep alive
  await new Promise(() => {});
}

async function checkStats() {
  if (!hasCookies("quora")) {
    console.log("No cookies. Run: npx tsx scripts/marketing/quora.ts login");
    return;
  }

  const log = getLog().filter((e) => e.platform === "quora" && e.url);
  if (log.length === 0) {
    console.log("No answered questions to check.");
    return;
  }

  console.log(`Checking stats on ${log.length} answers...\n`);

  const browser = await chromium.launch({ headless: false, slowMo: 50 });
  const context = await browser.newContext({ viewport: { width: 1280, height: 800 } });
  await loadCookies(context, "quora");
  const page = await context.newPage();

  const stats: AnswerStats[] = getStats();
  const existingUrls = new Set(stats.map((s) => s.url));

  for (const entry of log) {
    if (!entry.url) continue;

    console.log(`Checking: ${entry.url.slice(0, 80)}`);
    await page.goto(entry.url, { waitUntil: "domcontentloaded", timeout: 30000 }).catch(() => {});
    await sleep(3000);

    // Try to scrape upvote count
    let upvotes = 0;
    let views = 0;
    let comments = 0;

    // Upvotes — look for upvote count near our answer
    const upvoteText = await page.locator('[class*="upvote"] span, [data-functional-selector*="upvote"] span').allTextContents();
    for (const t of upvoteText) {
      const num = parseInt(t.replace(/[^\d]/g, ""));
      if (!isNaN(num) && num > upvotes) upvotes = num;
    }

    // Views — sometimes shown on question page
    const viewText = await page.locator('span:has-text("view"), span:has-text("View")').allTextContents();
    for (const t of viewText) {
      const match = t.match(/([\d,.]+[KkMm]?)\s*views?/i);
      if (match) {
        let v = match[1].replace(/,/g, "");
        if (v.endsWith("K") || v.endsWith("k")) v = String(parseFloat(v) * 1000);
        if (v.endsWith("M") || v.endsWith("m")) v = String(parseFloat(v) * 1000000);
        views = Math.max(views, parseInt(v) || 0);
      }
    }

    // Comments
    const commentText = await page.locator('span:has-text("comment"), a:has-text("comment")').allTextContents();
    for (const t of commentText) {
      const num = parseInt(t.replace(/[^\d]/g, ""));
      if (!isNaN(num)) comments = Math.max(comments, num);
    }

    const question = existsSync(QUESTIONS_PATH)
      ? JSON.parse(readFileSync(QUESTIONS_PATH, "utf-8")).find((q: any) => q.url === entry.url)
      : null;

    const stat: AnswerStats = {
      url: entry.url,
      title: question?.title || entry.url.split("/").pop()?.replace(/-/g, " ") || "",
      species: entry.species || "general",
      posted_at: entry.posted_at,
      upvotes,
      views,
      comments,
      last_checked: new Date().toISOString(),
    };

    // Update or add
    const idx = stats.findIndex((s) => s.url === entry.url);
    if (idx >= 0) {
      stats[idx] = stat;
    } else {
      stats.push(stat);
    }

    console.log(`  ▲${upvotes} upvotes, 👁${views} views, 💬${comments} comments`);
    await randomDelay(3, 8);
  }

  saveStats(stats);
  await saveCookies(context, "quora");
  await browser.close();

  console.log("\nStats updated! Run 'stats' to see scoreboard.");
}

// CLI
const args = process.argv.slice(2);
const command = args[0];

if (command === "stats") {
  stats();
} else if (command === "open-all") {
  openAll().catch(console.error);
} else if (command === "check-stats") {
  checkStats().catch(console.error);
} else {
  console.log("Quora Dashboard");
  console.log("");
  console.log("Usage:");
  console.log("  npx tsx scripts/marketing/quora-dashboard.ts stats        # Scoreboard");
  console.log("  npx tsx scripts/marketing/quora-dashboard.ts open-all     # Open all answered in browser");
  console.log("  npx tsx scripts/marketing/quora-dashboard.ts check-stats  # Scrape upvotes/views");
}
