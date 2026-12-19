/**
 * Generate marketing report JSON for the /marketingreport page
 * Run: npx tsx scripts/marketing/generate-report-data.ts
 * Called at build time to embed latest stats into static site.
 */

import { readFileSync, writeFileSync, existsSync } from "fs";
import path from "path";

const MARKETING_DIR = path.join(process.cwd(), "public", "marketing");
const OUT = path.join(MARKETING_DIR, "report-data.json");
const PINS_DIR = path.join(process.cwd(), "public", "pins");

function safeRead(p: string): any[] {
  if (!existsSync(p)) return [];
  try { return JSON.parse(readFileSync(p, "utf-8")); } catch { return []; }
}

const postLog = safeRead(path.join(MARKETING_DIR, "post-log.json"));
const engagement = safeRead(path.join(MARKETING_DIR, "engagement.json"));
const quoraQuestions = safeRead(path.join(MARKETING_DIR, "quora-questions.json"));
const uploaded = safeRead(path.join(PINS_DIR, "uploaded.json"));

const now = new Date().toISOString();
const today = now.slice(0, 10);
const weekAgo = new Date(Date.now() - 7 * 86400000).toISOString();

function platformStats(platform: string) {
  const posts = postLog.filter((e: any) => e.platform === platform);
  const eng = engagement.filter((e: any) => e.platform === platform);
  return {
    total_posts: posts.length,
    today: posts.filter((e: any) => e.posted_at?.startsWith(today)).length,
    this_week: posts.filter((e: any) => e.posted_at >= weekAgo).length,
    impressions: eng.reduce((n: number, e: any) => n + (e.impressions || 0), 0),
    clicks: eng.reduce((n: number, e: any) => n + (e.clicks || 0), 0),
    saves: eng.reduce((n: number, e: any) => n + (e.saves || 0), 0),
    upvotes: eng.reduce((n: number, e: any) => n + (e.upvotes || 0), 0),
    comments: eng.reduce((n: number, e: any) => n + (e.comments || 0), 0),
    top_posts: [...eng]
      .sort((a: any, b: any) => (b.impressions + b.upvotes * 10) - (a.impressions + a.upvotes * 10))
      .slice(0, 5)
      .map((e: any) => ({ title: e.title, url: e.url, upvotes: e.upvotes, impressions: e.impressions, comments: e.comments })),
    recent_posts: posts.slice(-10).reverse().map((e: any) => ({
      species: e.species,
      content_type: e.content_type,
      url: e.url,
      posted_at: e.posted_at,
      has_link: e.has_link,
    })),
  };
}

// Posts by day for chart
const byDay: Record<string, Record<string, number>> = {};
for (const entry of postLog) {
  const day = entry.posted_at?.slice(0, 10);
  if (!day) continue;
  if (!byDay[day]) byDay[day] = {};
  byDay[day][entry.platform] = (byDay[day][entry.platform] || 0) + 1;
}

// Auto-discover all platforms from post log
const allPlatforms = [...new Set(postLog.map((e: any) => e.platform))];
// Always include these even if no posts yet
for (const p of ["pinterest", "quora", "facebook", "tiktok", "instagram"]) {
  if (!allPlatforms.includes(p)) allPlatforms.push(p);
}

const platforms: Record<string, any> = {};
for (const p of allPlatforms) {
  platforms[p] = platformStats(p);
}

// Add platform-specific extras
if (platforms.pinterest) {
  platforms.pinterest.pins_uploaded = uploaded.length;
  platforms.pinterest.pins_total = 144;
  platforms.pinterest.upload_pct = Math.round((uploaded.length / 144) * 100);
}
if (platforms.quora) {
  platforms.quora.questions_found = quoraQuestions.length;
  platforms.quora.questions_answered = quoraQuestions.filter((q: any) => q.answered).length;
  platforms.quora.questions_remaining = quoraQuestions.filter((q: any) => !q.answered).length;
}

const report = {
  generated_at: now,
  summary: {
    total_posts: postLog.length,
    total_impressions: engagement.reduce((n: number, e: any) => n + (e.impressions || 0), 0),
    total_engagement: engagement.reduce((n: number, e: any) => n + (e.upvotes || 0) + (e.comments || 0) + (e.saves || 0) + (e.clicks || 0), 0),
    platforms_active: [...new Set(postLog.map((e: any) => e.platform))].length,
  },
  platforms,
  // Keep named fields for backward compat with dashboard page
  pinterest: platforms.pinterest,
  quora: platforms.quora,
  facebook: platforms.facebook || platformStats("facebook"),
  tiktok: platforms.tiktok || platformStats("tiktok"),
  instagram: platforms.instagram || platformStats("instagram"),
  activity_by_day: Object.entries(byDay)
    .sort(([a], [b]) => a.localeCompare(b))
    .map(([day, platforms]) => ({ day, ...platforms })),
};

writeFileSync(OUT, JSON.stringify(report, null, 2));
console.log(`Report data generated: ${OUT}`);
