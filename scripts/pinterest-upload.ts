/**
 * Pinterest Pin Uploader (Browser Automation)
 *
 * Uses Playwright to automatically upload pins to Pinterest.
 *
 * Step 1: Login and save cookies
 *   npx tsx scripts/pinterest-upload.ts login
 *
 * Step 2: Upload pins (defaults to 15 per batch)
 *   npx tsx scripts/pinterest-upload.ts upload
 *   npx tsx scripts/pinterest-upload.ts upload --batch 20
 *   npx tsx scripts/pinterest-upload.ts upload --start 50
 *
 * Tracks uploaded pins in public/pins/uploaded.json to avoid duplicates.
 */

import { chromium, Browser, Page } from "playwright";
import { readFileSync, writeFileSync, existsSync } from "fs";
import path from "path";
import { addLogEntry } from "./marketing/lib/tracker.js";

const PINS_DIR = path.join(process.cwd(), "public", "pins");
const CSV_PATH = path.join(PINS_DIR, "pins.csv");
const UPLOADED_PATH = path.join(PINS_DIR, "uploaded.json");
const COOKIES_PATH = path.join(PINS_DIR, ".pinterest-cookies.json");

interface PinData {
  filename: string;
  title: string;
  description: string;
  link: string;
  board: string;
  hashtags: string;
  hook: string;
  altHook: string;
}

function parseCSV(): PinData[] {
  const raw = readFileSync(CSV_PATH, "utf-8");
  const lines = raw.split("\n").filter((l) => l.trim());
  // Skip header
  const rows = lines.slice(1);

  return rows.map((row) => {
    // Parse CSV with quoted fields
    const fields: string[] = [];
    let current = "";
    let inQuotes = false;

    for (let i = 0; i < row.length; i++) {
      const char = row[i];
      if (char === '"') {
        if (inQuotes && row[i + 1] === '"') {
          current += '"';
          i++;
        } else {
          inQuotes = !inQuotes;
        }
      } else if (char === "," && !inQuotes) {
        fields.push(current);
        current = "";
      } else {
        current += char;
      }
    }
    fields.push(current);

    return {
      filename: fields[0],
      title: fields[1],
      description: fields[2] + " " + fields[5], // description + hashtags
      link: fields[3],
      board: fields[4],
      hashtags: fields[5],
      hook: fields[6],
      altHook: fields[7],
    };
  });
}

function getUploaded(): Set<string> {
  if (!existsSync(UPLOADED_PATH)) return new Set();
  const data = JSON.parse(readFileSync(UPLOADED_PATH, "utf-8"));
  return new Set(data);
}

function saveUploaded(uploaded: Set<string>) {
  writeFileSync(UPLOADED_PATH, JSON.stringify([...uploaded], null, 2));
}

function sleep(ms: number): Promise<void> {
  return new Promise((r) => setTimeout(r, ms));
}

function randomDelay(min: number, max: number): Promise<void> {
  const ms = Math.floor(Math.random() * (max - min) + min);
  return sleep(ms);
}

async function login() {
  console.log("Opening Pinterest login page...");
  console.log("Log in manually, then press Enter in this terminal.\n");

  const browser = await chromium.launch({ headless: false });
  const context = await browser.newContext({
    viewport: { width: 1280, height: 800 },
  });
  const page = await context.newPage();

  await page.goto("https://ca.pinterest.com/login/");

  // Wait for user to log in
  process.stdout.write("Press Enter after you've logged in... ");
  await new Promise<void>((resolve) => {
    process.stdin.once("data", () => resolve());
  });

  // Save cookies
  const cookies = await context.cookies();
  writeFileSync(COOKIES_PATH, JSON.stringify(cookies, null, 2));
  console.log(`Saved ${cookies.length} cookies to ${COOKIES_PATH}`);

  await browser.close();
  console.log("Done! Now run: npx tsx scripts/pinterest-upload.ts upload");
}

async function uploadPin(page: Page, pin: PinData): Promise<boolean> {
  try {
    // Go to pin creation page
    await page.goto("https://ca.pinterest.com/pin-creation-tool/", {
      waitUntil: "networkidle",
    });
    await sleep(2000);

    // Upload image
    const imgPath = path.join(PINS_DIR, pin.filename);
    if (!existsSync(imgPath)) {
      console.log(`  Image not found: ${pin.filename}`);
      return false;
    }

    // Find the file input (hidden) and upload
    const fileInput = await page.locator('input[type="file"]').first();
    await fileInput.setInputFiles(imgPath);
    await sleep(3000);

    // Fill title
    const titleInput = await page.locator('[data-test-id="pin-draft-title"] textarea, [data-test-id="pin-draft-title"] input, div[data-test-id="pin-draft-title"] [contenteditable], input[placeholder*="title" i], textarea[placeholder*="title" i]').first();
    if (await titleInput.isVisible()) {
      await titleInput.click();
      await titleInput.fill(pin.title);
    }
    await sleep(500);

    // Fill description
    const descInput = await page.locator('[data-test-id="pin-draft-description"] textarea, [data-test-id="pin-draft-description"] [contenteditable], textarea[placeholder*="description" i], textarea[placeholder*="Tell us" i]').first();
    if (await descInput.isVisible()) {
      await descInput.click();
      await descInput.fill(pin.description);
    }
    await sleep(500);

    // Fill link
    const linkInput = await page.locator('[data-test-id="pin-draft-link"] input, input[placeholder*="link" i], input[placeholder*="url" i], input[placeholder*="http" i], input[type="url"]').first();
    if (await linkInput.isVisible()) {
      await linkInput.click();
      await linkInput.fill(pin.link);
    }
    await sleep(500);

    // Fill alt text
    const altButton = await page.locator('button:has-text("Alt text"), button:has-text("alt text")').first();
    if (await altButton.isVisible().catch(() => false)) {
      await altButton.click();
      await sleep(500);
      const altInput = await page.locator('textarea[placeholder*="alt" i], textarea[placeholder*="screen reader" i]').first();
      if (await altInput.isVisible()) {
        await altInput.fill(`${pin.title} - mushroom identification photo`);
      }
      await sleep(300);
    }

    // Select board
    const boardSelector = await page.locator('[data-test-id="board-dropdown-select-button"], button:has-text("Board"), [data-test-id="board-dropdown"]').first();
    if (await boardSelector.isVisible()) {
      await boardSelector.click();
      await sleep(1000);

      // Search for the board
      const boardSearch = await page.locator('[data-test-id="board-search-input"] input, input[placeholder*="Search" i]').first();
      if (await boardSearch.isVisible().catch(() => false)) {
        await boardSearch.fill(pin.board);
        await sleep(1000);
      }

      // Click the matching board
      const boardOption = await page.locator(`[data-test-id="board-row"]:has-text("${pin.board}"), div[role="option"]:has-text("${pin.board}"), li:has-text("${pin.board}")`).first();
      if (await boardOption.isVisible().catch(() => false)) {
        await boardOption.click();
        await sleep(500);
      }
    }

    // Click publish
    const publishButton = await page.locator('[data-test-id="board-dropdown-save-button"], button:has-text("Publish"), button:has-text("Save")').first();
    if (await publishButton.isVisible()) {
      await publishButton.click();
      await sleep(3000);
    }

    return true;
  } catch (err) {
    console.log(`  Error uploading ${pin.filename}: ${err}`);
    return false;
  }
}

async function upload(batchSize: number, startIndex: number) {
  if (!existsSync(COOKIES_PATH)) {
    console.log("No cookies found. Run login first:");
    console.log("  npx tsx scripts/pinterest-upload.ts login");
    process.exit(1);
  }

  const cookies = JSON.parse(readFileSync(COOKIES_PATH, "utf-8"));
  const allPins = parseCSV();
  const uploaded = getUploaded();

  // Filter out already uploaded pins
  const pending = allPins
    .slice(startIndex)
    .filter((p) => !uploaded.has(p.filename));

  const batch = pending.slice(0, batchSize);

  if (batch.length === 0) {
    console.log("All pins have been uploaded!");
    return;
  }

  console.log(
    `Uploading ${batch.length} pins (${uploaded.size} already done, ${pending.length - batch.length} remaining after this batch)\n`
  );

  const browser = await chromium.launch({
    headless: false,
    slowMo: 100,
  });
  const context = await browser.newContext({
    viewport: { width: 1280, height: 900 },
  });

  // Load cookies
  await context.addCookies(cookies);

  const page = await context.newPage();

  // Verify login
  await page.goto("https://ca.pinterest.com/", { waitUntil: "networkidle" });
  await sleep(2000);

  let successCount = 0;
  let failCount = 0;

  for (let i = 0; i < batch.length; i++) {
    const pin = batch[i];
    console.log(
      `[${i + 1}/${batch.length}] ${pin.filename} → ${pin.board}`
    );

    const ok = await uploadPin(page, pin);

    if (ok) {
      uploaded.add(pin.filename);
      saveUploaded(uploaded);
      successCount++;

      const slug = pin.filename.replace(".jpg", "");
      addLogEntry({
        id: `pin-${new Date().toISOString().slice(0, 10)}-${slug}`,
        platform: "pinterest",
        species: slug === "host-reishi-pin" ? undefined : slug,
        content_type: "pin",
        url: pin.link,
        posted_at: new Date().toISOString(),
        has_link: true,
      });

      console.log(`  OK`);
    } else {
      failCount++;
      console.log(`  FAILED`);
    }

    // Random delay between pins (90-180 seconds for safety)
    if (i < batch.length - 1) {
      const delaySec = Math.floor(Math.random() * 90 + 90);
      console.log(`  Waiting ${delaySec}s before next pin...`);
      await sleep(delaySec * 1000);
    }
  }

  console.log(
    `\nDone! ${successCount} uploaded, ${failCount} failed, ${pending.length - batch.length} remaining.`
  );

  // Refresh cookies for next run
  const newCookies = await context.cookies();
  writeFileSync(COOKIES_PATH, JSON.stringify(newCookies, null, 2));

  await browser.close();
}

async function deleteAllPins() {
  if (!existsSync(COOKIES_PATH)) {
    console.log("No cookies found. Run login first:");
    console.log("  npx tsx scripts/pinterest-upload.ts login");
    process.exit(1);
  }

  const cookies = JSON.parse(readFileSync(COOKIES_PATH, "utf-8"));

  const browser = await chromium.launch({
    headless: false,
    slowMo: 100,
  });
  const context = await browser.newContext({
    viewport: { width: 1280, height: 900 },
  });
  await context.addCookies(cookies);
  const page = await context.newPage();

  // Navigate directly to board URLs
  const boards = [
    { name: "Mushroom Identification Guide", slug: "mushroom-identification-guide" },
    { name: "Poisonous Mushrooms to Avoid", slug: "poisonous-mushrooms-to-avoid" },
    { name: "Edible Wild Mushrooms", slug: "edible-wild-mushrooms" },
    { name: "Mushroom Facts", slug: "mushroom-facts" },
  ];

  for (const board of boards) {
    console.log(`\nProcessing board: ${board.name}`);

    const boardUrl = `https://ca.pinterest.com/OrangutanyMushrooms/${board.slug}/`;
    await page.goto(boardUrl, { waitUntil: "networkidle" });
    await sleep(3000);

    // Take a screenshot for debugging
    console.log(`  Page URL: ${page.url()}`);

    // Look for "Organize" or the three-dot menu to enter edit mode
    // Try multiple selectors for the organize/edit button
    let organizeFound = false;
    for (const sel of [
      'button:has-text("Organize")',
      '[data-test-id="board-tools-organize-button"]',
      '[aria-label="Organize"]',
      'button:has-text("Edit")',
      // Three-dot menu approach
      '[data-test-id="board-header-more-options"]',
      '[aria-label="More options"]',
    ]) {
      const btn = page.locator(sel).first();
      if (await btn.isVisible({ timeout: 2000 }).catch(() => false)) {
        console.log(`  Found button: ${sel}`);
        await btn.click();
        await sleep(1500);
        organizeFound = true;
        break;
      }
    }

    if (!organizeFound) {
      console.log(`  Could not find organize button for "${board.name}"`);
      console.log(`  Page title: ${await page.title()}`);
      // Log visible buttons for debugging
      const buttons = await page.locator("button").allTextContents();
      console.log(`  Visible buttons: ${buttons.filter(b => b.trim()).join(", ")}`);
      continue;
    }

    // If we opened a menu, look for "Organize pins" option
    const organizeOption = page.locator('div:has-text("Organize"), span:has-text("Organize"), [role="menuitem"]:has-text("Organize")').first();
    if (await organizeOption.isVisible({ timeout: 1500 }).catch(() => false)) {
      await organizeOption.click();
      await sleep(1500);
    }

    // Now select pins — in organize mode, clicking on pins selects them
    // First scroll to load all pins
    let prevHeight = 0;
    for (let s = 0; s < 10; s++) {
      await page.evaluate(() => window.scrollTo(0, document.body.scrollHeight));
      await sleep(1500);
      const newHeight = await page.evaluate(() => document.body.scrollHeight);
      if (newHeight === prevHeight) break;
      prevHeight = newHeight;
    }
    // Scroll back to top
    await page.evaluate(() => window.scrollTo(0, 0));
    await sleep(1000);

    // Try "Select all" if available
    const selectAllBtn = page.locator('button:has-text("Select all"), a:has-text("Select all")').first();
    if (await selectAllBtn.isVisible({ timeout: 2000 }).catch(() => false)) {
      console.log("  Found 'Select all' button");
      await selectAllBtn.click();
      await sleep(1500);
    } else {
      // Click individual pins to select them
      console.log("  Clicking individual pins to select...");
      const pinImages = page.locator('[data-test-id="pin"] img, [data-test-id="pinWrapper"] img, div[data-grid-item], [data-test-id="pin-card"]');
      const count = await pinImages.count();
      console.log(`  Found ${count} pin elements`);
      for (let i = 0; i < count; i++) {
        try {
          await pinImages.nth(i).click({ timeout: 1000 });
          await sleep(150);
        } catch {
          // skip stale elements
        }
      }
    }

    await sleep(1000);

    // Click delete
    let deleted = false;
    for (const sel of [
      'button:has-text("Delete")',
      '[data-test-id="board-organize-delete-button"]',
      '[aria-label="Delete"]',
      'button[aria-label*="delete" i]',
    ]) {
      const btn = page.locator(sel).first();
      if (await btn.isVisible({ timeout: 1500 }).catch(() => false)) {
        await btn.click();
        await sleep(2000);

        // Confirm dialog
        for (const confirmSel of [
          'button:has-text("Delete")',
          'button:has-text("Confirm")',
          '[data-test-id="confirm-delete-button"]',
          'div[role="dialog"] button:has-text("Delete")',
        ]) {
          const confirm = page.locator(confirmSel).first();
          if (await confirm.isVisible({ timeout: 1500 }).catch(() => false)) {
            await confirm.click();
            await sleep(3000);
            break;
          }
        }
        deleted = true;
        console.log(`  Deleted pins from "${board.name}"`);
        break;
      }
    }

    if (!deleted) {
      console.log(`  Could not find delete button for "${board.name}"`);
      const buttons = await page.locator("button").allTextContents();
      console.log(`  Visible buttons: ${buttons.filter(b => b.trim()).join(", ")}`);
    }
  }

  // Clear uploaded.json
  writeFileSync(UPLOADED_PATH, JSON.stringify([], null, 2));
  console.log("\nCleared uploaded.json");

  // Save refreshed cookies
  const newCookies = await context.cookies();
  writeFileSync(COOKIES_PATH, JSON.stringify(newCookies, null, 2));

  await browser.close();
  console.log("Done deleting all pins from all boards!");
}

// CLI
const args = process.argv.slice(2);
const command = args[0];

if (command === "login") {
  login().catch(console.error);
} else if (command === "delete-all") {
  deleteAllPins().catch(console.error);
} else if (command === "upload") {
  let batchSize = 15;
  let startIndex = 0;

  const batchIdx = args.indexOf("--batch");
  if (batchIdx !== -1) batchSize = parseInt(args[batchIdx + 1]) || 15;

  const startIdx = args.indexOf("--start");
  if (startIdx !== -1) startIndex = parseInt(args[startIdx + 1]) || 0;

  upload(batchSize, startIndex).catch(console.error);
} else {
  console.log("Pinterest Pin Uploader");
  console.log("");
  console.log("Usage:");
  console.log("  npx tsx scripts/pinterest-upload.ts login              # Login and save cookies");
  console.log("  npx tsx scripts/pinterest-upload.ts delete-all         # Delete all pins from all boards");
  console.log("  npx tsx scripts/pinterest-upload.ts upload             # Upload next 15 pins");
  console.log("  npx tsx scripts/pinterest-upload.ts upload --batch 20  # Upload 20 pins");
  console.log("  npx tsx scripts/pinterest-upload.ts upload --start 50  # Start from pin #50");
}
