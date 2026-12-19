import { Page } from "playwright";

export function sleep(ms: number): Promise<void> {
  return new Promise((r) => setTimeout(r, ms));
}

export function randomDelay(minSec: number, maxSec: number): Promise<void> {
  const ms = Math.floor(Math.random() * (maxSec - minSec) * 1000 + minSec * 1000);
  console.log(`  Waiting ${Math.round(ms / 1000)}s...`);
  return sleep(ms);
}

/** Type text character by character with human-like delays */
export async function humanType(page: Page, selector: string, text: string): Promise<void> {
  await page.click(selector);
  await sleep(200);
  for (const char of text) {
    await page.keyboard.type(char, { delay: Math.random() * 80 + 30 });
  }
}

/** Scroll page naturally like a human reading */
export async function humanScroll(page: Page, times: number = 3): Promise<void> {
  for (let i = 0; i < times; i++) {
    const scrollAmount = Math.floor(Math.random() * 400 + 200);
    await page.evaluate((amt) => window.scrollBy(0, amt), scrollAmount);
    await sleep(Math.random() * 2000 + 1000);
  }
}
