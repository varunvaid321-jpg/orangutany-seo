/**
 * Quora Cleanup — Delete bad answers
 *
 * Opens each bad answer page and clicks the delete option.
 * Usage: npx tsx scripts/marketing/quora-cleanup.ts
 */

import { chromium } from "playwright";
import { readFileSync, writeFileSync } from "fs";
import path from "path";
import { loadCookies, saveCookies, hasCookies } from "./lib/cookies.js";
import { sleep, randomDelay } from "./lib/anti-spam.js";
import { getLog } from "./lib/tracker.js";

const MARKETING_DIR = path.join(process.cwd(), "public", "marketing");
const QUESTIONS_PATH = path.join(MARKETING_DIR, "quora-questions.json");

// All URLs where we posted Green Elfcup answers on general questions
const BAD_ANSWER_URLS = [
  "https://www.quora.com/Can-you-learn-how-to-identify-wild-mushrooms-without-taking-classes-or-having-an-expert-show-you",
  "https://www.quora.com/unanswered/How-can-I-identify-wild-mushrooms-at-Castle-in-the-Clouds",
  "https://www.quora.com/unanswered/How-long-does-it-take-to-learn-how-to-safely-identify-wild-mushrooms-Is-it-worth-learning-or-is-it-better-to-buy-them-from-stores",
  "https://www.quora.com/Is-this-mushroom-poisonous-Not-looking-for-advice-of-whether-or-not-to-forage-just-want-a-learned-opinion-please",
  "https://www.quora.com/How-do-mushrooms-become-poisonous",
  "https://www.quora.com/Are-red-mushrooms-poisonous",
  "https://demystifyingmushrooms.quora.com/Is-this-mushrooms-poisonous",
  "https://www.quora.com/unanswered/How-can-artificial-intelligence-guide-books-on-mushroom-identification-be-improved-to-prevent-misinformation-and-potential-poisonings",
  "https://www.quora.com/Ive-always-heard-about-how-dangerous-eating-wild-mushrooms-can-be-but-people-do-it-all-over-the-world-How-dangerous-are-wild-mushrooms-in-reality",
  "https://www.quora.com/Whats-the-best-mushroom-identification-book-for-Europe",
  "https://www.quora.com/Are-there-any-poisonous-look-alikes-to-common-edible-wild-mushrooms",
  "https://www.quora.com/What-tree-species-can-produce-edible-wild-mushrooms",
  "https://www.quora.com/unanswered/How-can-someone-learn-to-safely-identify-edible-wild-mushrooms",
  "https://www.quora.com/How-can-you-distinguish-poisonous-mushrooms-from-edible-ones-2",
  "https://www.quora.com/When-you-are-out-in-nature-how-do-you-identify-an-edible-mushroom-from-a-non-edible-one",
  "https://www.quora.com/What-are-the-best-books-for-beginner-mushroom-foragers",
  "https://www.quora.com/Why-do-people-enjoy-foraging-for-mushrooms-despite-the-risks-and-what-are-some-tips-for-beginners-to-start-safely",
  "https://www.quora.com/How-would-the-casual-wildlife-forager-recognize-poisonous-mushrooms-Death-cap-Amanita-phalloides-Just-half-of-the-tasty-fungi-contains-enough-toxin-to-kill-an-adult-human-and-is-responsible-for-90-of-mushroom",
  "https://www.quora.com/Where-should-a-foraging-beginner-start",
];

async function cleanup() {
  if (!hasCookies("quora")) {
    console.log("No cookies. Run: npx tsx scripts/marketing/quora.ts login");
    return;
  }

  const browser = await chromium.launch({ headless: false, slowMo: 100 });
  const context = await browser.newContext({ viewport: { width: 1280, height: 800 } });
  await loadCookies(context, "quora");
  const page = await context.newPage();

  let deleted = 0;
  let failed = 0;

  console.log(`Deleting ${BAD_ANSWER_URLS.length} bad answers...\n`);

  for (const url of BAD_ANSWER_URLS) {
    // Strip query params for navigation but match on base URL
    const baseUrl = url.split("?")[0];
    console.log(`Deleting answer on: ${baseUrl.slice(0, 70)}`);

    await page.goto(baseUrl, { waitUntil: "domcontentloaded", timeout: 30000 }).catch(() => {});
    await sleep(3000);

    // Look for "You've written an answer" and click to scroll to it
    const ourBanner = page.locator('text="You\'ve written an answer"').first();
    if (await ourBanner.isVisible({ timeout: 3000 }).catch(() => false)) {
      await ourBanner.click();
      await sleep(2000);
    }

    // Scroll to find our answer
    for (let s = 0; s < 15; s++) {
      await page.evaluate(() => window.scrollBy(0, 600));
      await sleep(600);
      const varunText = await page.locator('text="- Varun"').isVisible().catch(() => false);
      if (varunText) break;
    }

    // Find the three-dot menu (more options) near our answer
    // Look for "You can edit or delete it at anytime" link which appears near our answer
    const editDeleteLink = page.locator('text="You can edit or delete it at anytime"').first();
    if (await editDeleteLink.isVisible({ timeout: 3000 }).catch(() => false)) {
      await editDeleteLink.click();
      await sleep(1500);
    }

    // Try to find the more/three-dot menu button near our answer
    let menuFound = false;
    const moreButtons = page.locator('[aria-label="More"], [aria-label="more options"], button:has-text("⋯"), button:has-text("…")');
    const count = await moreButtons.count();

    // Click the last "more" button (likely ours since we scrolled to our answer)
    for (let i = count - 1; i >= 0; i--) {
      try {
        const btn = moreButtons.nth(i);
        if (await btn.isVisible()) {
          await btn.click();
          await sleep(1000);

          // Look for "Delete" in the dropdown
          const deleteOption = page.locator('div:has-text("Delete answer"), span:has-text("Delete answer"), [role="menuitem"]:has-text("Delete")').first();
          if (await deleteOption.isVisible({ timeout: 2000 }).catch(() => false)) {
            await deleteOption.click();
            await sleep(1000);

            // Confirm deletion
            const confirmBtn = page.locator('button:has-text("Delete"), button:has-text("Confirm")').first();
            if (await confirmBtn.isVisible({ timeout: 2000 }).catch(() => false)) {
              await confirmBtn.click();
              await sleep(2000);
              menuFound = true;
              deleted++;
              console.log("  Deleted!");
              break;
            }
          } else {
            // Close menu and try next button
            await page.keyboard.press("Escape");
            await sleep(500);
          }
        }
      } catch {
        continue;
      }
    }

    if (!menuFound) {
      console.log("  Could not find delete option");
      failed++;
    }

    await randomDelay(3, 8);
  }

  // Clean up post-log: remove entries for deleted answers
  const logPath = path.join(MARKETING_DIR, "post-log.json");
  const log = JSON.parse(readFileSync(logPath, "utf-8"));
  const badBaseUrls = new Set(BAD_ANSWER_URLS.map((u) => u.split("?")[0]));
  const cleanedLog = log.filter((e: any) => {
    if (e.platform !== "quora") return true;
    const entryBase = (e.url || "").split("?")[0];
    return !badBaseUrls.has(entryBase);
  });
  writeFileSync(logPath, JSON.stringify(cleanedLog, null, 2));

  // Reset answered status on these questions so they can be re-answered with proper content
  const questions = JSON.parse(readFileSync(QUESTIONS_PATH, "utf-8"));
  for (const q of questions) {
    const qBase = (q.url || "").split("?")[0];
    if (badBaseUrls.has(qBase)) {
      q.answered = false;
    }
  }
  writeFileSync(QUESTIONS_PATH, JSON.stringify(questions, null, 2));

  await saveCookies(context, "quora");
  await browser.close();

  console.log(`\nDone! ${deleted} deleted, ${failed} failed.`);
  console.log("Post-log and questions updated. Bad answers marked as unanswered for re-posting with correct content.");
}

cleanup().catch(console.error);
