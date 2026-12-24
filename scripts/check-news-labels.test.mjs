// node --test scripts/check-news-labels.test.mjs
import test from "node:test";
import assert from "node:assert/strict";
import { mkdtempSync, mkdirSync, writeFileSync, rmSync } from "node:fs";
import { join } from "node:path";
import { tmpdir } from "node:os";
import { check, hasTick } from "./check-news-labels.mjs";

test("ticks are found however they are written", () => {
  for (const t of ["✓", "✔️", "✅", "☑", "&check;", "&#10003;", "&#x2713;", '"\\u2713"', '"\\u{2714}"', "<Check />", "<CheckCircle2 className", "<CircleCheckBig />", "<BadgeCheck/>"]) assert.ok(hasTick(t), t);
});

test("words and the warning sign are fine", () => {
  for (const t of ["⚠ Deadly: poisonous", "Edible species", "Check the gills", "<Checklist />", "<CheckedFacts />", "checked by", "<Link href"]) assert.ok(!hasTick(t), t);
});

test("a new article with a tick fails, the one live article is left as it is", () => {
  const root = mkdtempSync(join(tmpdir(), "news-"));
  for (const d of ["app/news/new-one", "app/news/pasadena-death-cap-warning", "components/news"]) mkdirSync(join(root, d), { recursive: true });
  writeFileSync(join(root, "app/news/new-one/page.tsx"), "<span>✓</span>");
  writeFileSync(join(root, "app/news/pasadena-death-cap-warning/page.tsx"), "<span>✓</span>");
  assert.deepEqual(check(root).bad, ["app/news/new-one/page.tsx"]);
  rmSync(root, { recursive: true });
});
