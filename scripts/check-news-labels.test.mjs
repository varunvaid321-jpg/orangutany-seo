// node --test scripts/check-news-labels.test.mjs
import test from "node:test";
import assert from "node:assert/strict";
import { mkdtempSync, mkdirSync, writeFileSync, rmSync } from "node:fs";
import { join } from "node:path";
import { tmpdir } from "node:os";
import { check, hasTick, needsLabel } from "./check-news-labels.mjs";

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

test("look-alike photos need the shared label with a species", () => {
  for (const t of ["its deadly look-alike <NewsImg src=", "often mistaken for a Field Mushroom <figure>", "lookalike <NewsSpeciesPhoto src='a' alt='b'>"]) assert.ok(needsLabel(t), t);
  for (const t of ["its look-alike <NewsSpeciesPhoto src={a} species=\"amanita-phalloides\" alt=''>", "a look-alike, no photos", "a news photo <NewsImg src="]) assert.ok(!needsLabel(t), t);
});

test("a missing label component, or one without the mark, fails", () => {
  const root = mkdtempSync(join(tmpdir(), "news-")), f = join(root, "components/news/news-species-photo.tsx");
  for (const d of ["app/news/new-one", "components/news"]) mkdirSync(join(root, d), { recursive: true });
  writeFileSync(join(root, "app/news/new-one/page.tsx"), "deadly look-alike <figure>");
  assert.ok(check(root).broken); assert.deepEqual(check(root).unlabelled, ["app/news/new-one/page.tsx"]);
  writeFileSync(f, "<figure />"); assert.ok(check(root).broken);
  writeFileSync(f, "<SafetyMark edibility={e} />"); assert.ok(!check(root).broken);
  rmSync(root, { recursive: true });
});
