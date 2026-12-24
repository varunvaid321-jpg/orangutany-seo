#!/usr/bin/env node
// Fails when a news article shows a tick (it can be read as "safe to eat"), or has look-alike photos without the shared label. Rule 7 in docs/NEWS_ARTICLE_RULES.md. Reads the source, no build.
import { readdirSync, readFileSync } from "node:fs";
import { join, relative } from "node:path";
import { pathToFileURL } from "node:url";

// Live since before the rule and left as it is until Varun decides. Do not add to this list.
const LEFT_AS_IS = ["app/news/pasadena-death-cap-warning/page.tsx"];
const OLD_LABELS = [...LEFT_AS_IS, "app/news/toronto-winter-fungi/page.tsx"];
const LABEL = "components/news/news-species-photo.tsx";

const TICK = [
  /[\u2705\u2611\u2713\u2714\u{1F5F8}\u{1F5F9}\u{1F44D}]/u,
  /&(check|checkmark);|&#(10003|10004|9989|9745);|&#x(2713|2714|2705|2611);|\\u\{?(2713|2714|2705|2611)/i,
  /<(Circle|Square|Badge|Shield)?Check(Circle|Square|Big|Check|2)*\b/,
];

export const hasTick = (text) => TICK.some((r) => r.test(text));

// An article that talks about look-alikes and has photos must show them through the shared component
const LOOKALIKE = /look-?\s?alike|mistaken for|mistake\w* .{0,40} for|confused with/i;
const PHOTO = /<(NewsImg|NewsSpeciesPhoto|img|Image|figure)\b/i;
export const needsLabel = (text) => LOOKALIKE.test(text) && PHOTO.test(text) && !/<NewsSpeciesPhoto\b[^>]*\bspecies=/.test(text);

function files(dir) {
  return readdirSync(dir, { withFileTypes: true }).flatMap((e) => (e.isDirectory() ? files(join(dir, e.name)) : /\.(tsx?|jsx?|mdx?)$/.test(e.name) ? [join(dir, e.name)] : []));
}

export function check(root) {
  const all = ["app/news", "components/news"].flatMap((d) => files(join(root, d))).map((f) => relative(root, f));
  const read = (f) => readFileSync(join(root, f), "utf8");
  return {
    all,
    bad: all.filter((f) => !LEFT_AS_IS.includes(f) && hasTick(read(f))),
    unlabelled: all.filter((f) => /^app\/news\/.+\/page\.tsx$/.test(f) && !OLD_LABELS.includes(f) && needsLabel(read(f))),
    // The label itself must be there and must be the one of the comparison pages
    broken: !all.includes(LABEL) || !/<SafetyMark\b/.test(read(LABEL)),
  };
}

if (import.meta.url === pathToFileURL(process.argv[1]).href) {
  const { all, bad, unlabelled, broken } = check(new URL("..", import.meta.url).pathname);
  for (const f of bad) console.log(`TICK in ${f}: use components/news/news-species-photo.tsx`);
  for (const f of unlabelled) console.log(`LOOK-ALIKE PHOTO WITHOUT LABEL in ${f}: use components/news/news-species-photo.tsx with species=`);
  if (broken) console.log(`MISSING LABEL: ${LABEL} must exist and use SafetyMark`);
  const failed = bad.length || unlabelled.length || broken;
  console.log(`NEWS LABEL CHECK ${failed ? "FAILED" : "PASSED"} (${all.length} files)`);
  process.exit(failed ? 1 : 0);
}
