import { readFileSync, writeFileSync, existsSync } from "fs";
import { BrowserContext } from "playwright";
import path from "path";

const MARKETING_DIR = path.join(process.cwd(), "public", "marketing");

export function getCookiesPath(platform: string): string {
  return path.join(MARKETING_DIR, `.${platform}-cookies.json`);
}

export function hasCookies(platform: string): boolean {
  return existsSync(getCookiesPath(platform));
}

export async function loadCookies(context: BrowserContext, platform: string): Promise<void> {
  const p = getCookiesPath(platform);
  if (!existsSync(p)) throw new Error(`No cookies for ${platform}. Run login first.`);
  const cookies = JSON.parse(readFileSync(p, "utf-8"));
  await context.addCookies(cookies);
}

export async function saveCookies(context: BrowserContext, platform: string): Promise<void> {
  const cookies = await context.cookies();
  writeFileSync(getCookiesPath(platform), JSON.stringify(cookies, null, 2));
}
