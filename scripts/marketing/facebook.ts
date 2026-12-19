/**
 * Facebook Marketing Automation
 *
 * Usage:
 *   npx tsx scripts/marketing/facebook.ts login
 *   npx tsx scripts/marketing/facebook.ts create-page
 *   npx tsx scripts/marketing/facebook.ts post-to-page --batch 1
 *   npx tsx scripts/marketing/facebook.ts status
 */

import { chromium } from "playwright";
import { readFileSync, writeFileSync, existsSync } from "fs";
import path from "path";
import { loadCookies, saveCookies, hasCookies } from "./lib/cookies.js";
import { sleep, randomDelay, humanScroll } from "./lib/anti-spam.js";
import { addLogEntry, todayCount, weekCount } from "./lib/tracker.js";

const MARKETING_DIR = path.join(process.cwd(), "public", "marketing");
const CONTENT_BANK_PATH = path.join(MARKETING_DIR, "content-bank.json");
const FB_STATE_PATH = path.join(MARKETING_DIR, "facebook-state.json");

interface FBState {
  page_created: boolean;
  page_url: string;
  posted_slugs: string[];
}

function getState(): FBState {
  if (!existsSync(FB_STATE_PATH)) return { page_created: false, page_url: "", posted_slugs: [] };
  return JSON.parse(readFileSync(FB_STATE_PATH, "utf-8"));
}

function saveState(state: FBState): void {
  writeFileSync(FB_STATE_PATH, JSON.stringify(state, null, 2));
}

async function login() {
  console.log("Opening Facebook login page...");
  console.log("Log in manually, then press Enter.\n");

  const browser = await chromium.launch({ headless: false });
  const context = await browser.newContext({ viewport: { width: 1280, height: 800 } });
  const page = await context.newPage();

  await page.goto("https://www.facebook.com/");
  await sleep(2000);

  process.stdout.write("Press Enter after you've logged in... ");
  await new Promise<void>((resolve) => {
    process.stdin.once("data", () => resolve());
  });

  await saveCookies(context, "facebook");
  console.log("Cookies saved!");
  await browser.close();
}

async function createPage() {
  if (!hasCookies("facebook")) {
    console.log("No cookies. Run: npx tsx scripts/marketing/facebook.ts login");
    return;
  }

  const state = getState();
  if (state.page_created) {
    console.log(`Page already created: ${state.page_url}`);
    return;
  }

  const browser = await chromium.launch({ headless: false, slowMo: 100 });
  const context = await browser.newContext({ viewport: { width: 1280, height: 800 } });
  await loadCookies(context, "facebook");
  const page = await context.newPage();

  console.log("Navigating to page creation...");
  await page.goto("https://www.facebook.com/pages/create", { waitUntil: "networkidle" });
  await sleep(3000);

  // Fill page name
  const nameInput = page.locator('input[placeholder*="name" i], input[aria-label*="name" i], input[name="page_name"]').first();
  if (await nameInput.isVisible({ timeout: 5000 }).catch(() => false)) {
    await nameInput.click();
    await nameInput.fill("Orangutany - Mushroom Identification Guide");
    await sleep(1000);
  } else {
    console.log("Could not find page name input. Facebook may need manual page creation.");
    console.log("Go to: https://www.facebook.com/pages/create");
    console.log('Page name: "Orangutany - Mushroom Identification Guide"');
    console.log("Category: Science, Nature, Education");
    console.log("Bio: Free mushroom identification guides with real field photos, safety ratings, and look-alike warnings. 143 species. Built by foragers in Canada.");
  }

  // Fill category
  const catInput = page.locator('input[placeholder*="category" i], input[aria-label*="category" i]').first();
  if (await catInput.isVisible({ timeout: 3000 }).catch(() => false)) {
    await catInput.click();
    await catInput.fill("Science");
    await sleep(1500);
    // Click first suggestion
    const suggestion = page.locator('[role="option"], [role="listbox"] div').first();
    if (await suggestion.isVisible({ timeout: 2000 }).catch(() => false)) {
      await suggestion.click();
      await sleep(500);
    }
  }

  // Fill bio
  const bioInput = page.locator('textarea[placeholder*="bio" i], textarea[aria-label*="bio" i], textarea').first();
  if (await bioInput.isVisible({ timeout: 3000 }).catch(() => false)) {
    await bioInput.click();
    await bioInput.fill(
      "Free mushroom identification guides with real field photos, safety ratings, and look-alike warnings. 143 species. Built by foragers in Canada. guide.orangutany.com"
    );
    await sleep(500);
  }

  // Click create
  const createBtn = page.locator('button:has-text("Create"), div[role="button"]:has-text("Create")').first();
  if (await createBtn.isVisible({ timeout: 3000 }).catch(() => false)) {
    await createBtn.click();
    await sleep(5000);

    const url = page.url();
    state.page_created = true;
    state.page_url = url;
    saveState(state);
    console.log(`Page created! URL: ${url}`);
  } else {
    console.log("Could not find Create button. Complete manually.");
    // Debug
    const btns = await page.locator('button, div[role="button"]').allTextContents();
    console.log(`Buttons: ${btns.filter((b) => b.trim()).join(", ")}`);
  }

  await saveCookies(context, "facebook");
  await browser.close();
}

async function postToPage(batchSize: number) {
  if (!hasCookies("facebook")) {
    console.log("No cookies. Run login first.");
    return;
  }

  const today = todayCount("facebook");
  if (today >= 1) {
    console.log(`Already posted ${today} time(s) today. Max 1/day.`);
    return;
  }

  const state = getState();
  const bank = JSON.parse(readFileSync(CONTENT_BANK_PATH, "utf-8"));

  // Find unposted species
  const posted = new Set(state.posted_slugs);
  const unposted = bank.filter((s: any) => !posted.has(s.slug) && s.facebook.length > 0);

  if (unposted.length === 0) {
    console.log("All species posted! Reset facebook-state.json to start over.");
    return;
  }

  // Prioritize deadly/toxic species (more engaging) then edible
  const prioritized = [
    ...unposted.filter((s: any) => s.edibility === "deadly"),
    ...unposted.filter((s: any) => s.edibility === "toxic"),
    ...unposted.filter((s: any) => s.edibility === "edible-with-caution"),
    ...unposted.filter((s: any) => s.edibility === "edible"),
    ...unposted.filter((s: any) => !["deadly", "toxic", "edible-with-caution", "edible"].includes(s.edibility)),
  ];

  const batch = prioritized.slice(0, batchSize);

  const browser = await chromium.launch({ headless: false, slowMo: 100 });
  const context = await browser.newContext({ viewport: { width: 1280, height: 800 } });
  await loadCookies(context, "facebook");
  const page = await context.newPage();

  for (const species of batch) {
    const post = species.facebook[0]; // spotlight post
    console.log(`\nPosting about: ${species.commonName}`);
    console.log(`  Text preview: ${post.text.slice(0, 100)}...`);

    // Navigate to page
    if (state.page_url) {
      await page.goto(state.page_url, { waitUntil: "networkidle" });
    } else {
      // Try to find the page
      await page.goto("https://www.facebook.com/pages/?category=your_pages", { waitUntil: "networkidle" });
    }
    await sleep(3000);

    // Click "Create post" or the post composer
    const composer = page.locator(
      '[aria-label*="Create a post" i], [aria-label*="Write something" i], [role="button"]:has-text("Write something"), div:has-text("What\'s on your mind")'
    ).first();

    if (await composer.isVisible({ timeout: 5000 }).catch(() => false)) {
      await composer.click();
      await sleep(2000);

      // Type in the post editor
      const editor = page.locator('[contenteditable="true"][role="textbox"], [contenteditable="true"]').first();
      if (await editor.isVisible({ timeout: 5000 }).catch(() => false)) {
        await editor.click();
        await sleep(500);

        // Type post content
        await page.keyboard.type(post.text, { delay: 20 });
        await sleep(2000);

        // Add image if available
        if (post.image) {
          const imgPath = path.join(process.cwd(), "public", "images", "species", species.slug, post.image);
          if (existsSync(imgPath)) {
            // Look for photo/video button
            const photoBtn = page.locator('[aria-label*="Photo" i], [aria-label*="photo" i]').first();
            if (await photoBtn.isVisible({ timeout: 3000 }).catch(() => false)) {
              await photoBtn.click();
              await sleep(1500);
              const fileInput = page.locator('input[type="file"]').first();
              if (await fileInput.isVisible({ timeout: 3000 }).catch(() => false)) {
                await fileInput.setInputFiles(imgPath);
                await sleep(3000);
              }
            }
          }
        }

        // Click Post
        const postBtn = page.locator('div[aria-label="Post"], button:has-text("Post"), div[role="button"]:has-text("Post")').first();
        if (await postBtn.isVisible({ timeout: 3000 }).catch(() => false)) {
          await postBtn.click();
          await sleep(5000);

          state.posted_slugs.push(species.slug);
          saveState(state);

          addLogEntry({
            id: `fb-${new Date().toISOString().slice(0, 10)}-${species.slug}`,
            platform: "facebook",
            species: species.slug,
            content_type: "page-post",
            posted_at: new Date().toISOString(),
            has_link: post.text.includes("orangutany"),
          });

          console.log("  Posted!");
        } else {
          console.log("  Could not find Post button");
        }
      }
    } else {
      console.log("  Could not find post composer. Page may need manual setup first.");
    }
  }

  await saveCookies(context, "facebook");
  await browser.close();
}

function status() {
  const state = getState();
  const today = todayCount("facebook");
  const week = weekCount("facebook");

  console.log("Facebook Status:");
  console.log(`  Page created: ${state.page_created ? "Yes" : "No"}`);
  console.log(`  Page URL: ${state.page_url || "N/A"}`);
  console.log(`  Species posted: ${state.posted_slugs.length}`);
  console.log(`  Today: ${today}/1`);
  console.log(`  This week: ${week}/7`);
}

// CLI
const args = process.argv.slice(2);
const command = args[0];

if (command === "login") {
  login().catch(console.error);
} else if (command === "create-page") {
  createPage().catch(console.error);
} else if (command === "post-to-page") {
  const batchIdx = args.indexOf("--batch");
  const batchSize = batchIdx !== -1 ? parseInt(args[batchIdx + 1]) || 1 : 1;
  postToPage(batchSize).catch(console.error);
} else if (command === "status") {
  status();
} else {
  console.log("Facebook Marketing");
  console.log("");
  console.log("Usage:");
  console.log("  npx tsx scripts/marketing/facebook.ts login           # Login and save cookies");
  console.log("  npx tsx scripts/marketing/facebook.ts create-page     # Create Orangutany FB page");
  console.log("  npx tsx scripts/marketing/facebook.ts post-to-page    # Post 1 species to page");
  console.log("  npx tsx scripts/marketing/facebook.ts status          # Show stats");
}
