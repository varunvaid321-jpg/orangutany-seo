import { readFileSync, writeFileSync, existsSync } from "fs";
import path from "path";

const LOG_PATH = path.join(process.cwd(), "public", "marketing", "post-log.json");

export interface PostEntry {
  id: string;
  platform: string;
  species?: string;
  content_type: string;
  url?: string;
  posted_at: string;
  has_link: boolean;
}

export function getLog(): PostEntry[] {
  if (!existsSync(LOG_PATH)) return [];
  return JSON.parse(readFileSync(LOG_PATH, "utf-8"));
}

export function addLogEntry(entry: PostEntry): void {
  const log = getLog();
  log.push(entry);
  writeFileSync(LOG_PATH, JSON.stringify(log, null, 2));
}

export function todayCount(platform: string): number {
  const today = new Date().toISOString().slice(0, 10);
  return getLog().filter((e) => e.platform === platform && e.posted_at.startsWith(today)).length;
}

export function weekCount(platform: string): number {
  const weekAgo = new Date(Date.now() - 7 * 86400000).toISOString();
  return getLog().filter((e) => e.platform === platform && e.posted_at >= weekAgo).length;
}
