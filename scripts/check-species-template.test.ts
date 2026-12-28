import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import path from "node:path";
import { tmpdir } from "node:os";
import { mkdtempSync } from "node:fs";
import sharp from "sharp";
import { test } from "node:test";
import { fileURLToPath } from "node:url";
import { allSpecies } from "../data/species";
import good from "../docs/templates/example/lactarius-deliciosus";
import type { SpeciesRecord } from "../lib/types";
import { checkMap, checkPhotos, checkText, parsePairSheet, parseSheet } from "./check-species-template";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const md = readFileSync(path.join(ROOT, "data/fact-sheets/lactarius-deliciosus.md"), "utf8");
// The example is not a live page, so its photos sit beside it.
const EXAMPLE = path.join(ROOT, "docs/templates/example");
const run = (change: (s: SpeciesRecord) => void, sheet = md) => {
  const s = structuredClone(good);
  change(s);
  return checkText(s, parseSheet(sheet), sheet, allSpecies);
};
const rejects = (name: string, change: (s: SpeciesRecord) => void, why: RegExp) =>
  test(name, () => assert.ok(run(change).some((p) => why.test(p)), `expected ${why}, got ${JSON.stringify(run(change))}`));

test("the example page passes", async () => {
  assert.deepEqual(run(() => {}), []);
  assert.deepEqual(await checkPhotos(good, EXAMPLE), []);
});

rejects("missing section", (s) => { s.names = undefined; }, /names is missing/);
test("a short section is fine: length is a guide, not a rule", () => {
  assert.deepEqual(run((s) => { s.identification.odor = "Fruity."; }), []);
});
rejects("story without the exact page", (s) => { s.stories = [{ title: "T", text: "Something happened.", location: "", source: "A paper", sourceUrl: "https://example.org/" }]; }, /exact page that tells it/);
rejects("story that is not on the fact sheet", (s) => { s.stories = [{ title: "T", text: "Something happened.", location: "", source: "A paper", sourceUrl: "https://example.org/a/b" }]; }, /is not on the fact sheet/);
rejects("four stories", (s) => { s.stories = Array(4).fill({ title: "T", text: "x", location: "" }); }, /none to three/);
rejects("nothing that only this page has", (s) => { s.onlyHere = ""; }, /onlyHere is empty/);
rejects("no opening for the comparison page", (s) => { s.lookAlikes[0].opening = undefined; }, /no opening for the comparison page/);
rejects("fun facts come back", (s) => { s.funFacts = ["x"]; }, /must be empty/);
rejects("number that is not on the fact sheet", (s) => { s.identification.cap += " Some reach 47 cm."; }, /number 47 is not on the fact sheet/);
rejects("claim without a source", (s) => { delete s.cites!.habitat; }, /habitat has no source/);
rejects("safety claim with one publisher", (s) => { s.cites!.edibilityNote = ["S1", "S7"]; }, /two different publishers/);
rejects("Wikipedia as a source", (s) => { s.sources![0].url = "https://en.wikipedia.org/wiki/X"; }, /does not count as a source/);
rejects("promise of safety", (s) => { s.edibilityNote += " It is safe to eat."; }, /promises safety/);
rejects("one-feature rule", (s) => { s.habitat += " If the milk is white, it's not this one."; }, /one-step rule/);
rejects("hype", (s) => { s.summary += " One of the most prized finds."; }, /hype/);
rejects("cooking advice", (s) => { s.edibilityNote += " Grill it with oil."; }, /cooking advice/);
rejects("dangerous look-alike listed last", (s) => { s.lookAlikes.reverse(); }, /dangerous ones go first/);
rejects("dangerous look-alike played down", (s) => { s.lookAlikes[0].danger = "other"; }, /is toxic on its own page but other here/);
rejects("look-alike without what the two share", (s) => { s.lookAlikes[0].distinction = s.lookAlikes[0].distinction.replace("Both have", "They have"); }, /what the two share/);
rejects("look-alike without matched photos", (s) => { s.lookAlikes[0].pair = undefined; }, /no matched photo pair/);
rejects("look-alike page that does not exist", (s) => { s.lookAlikes[0].slug = "nope"; }, /does not exist/);
rejects("sentence copied from another page", (s) => { s.habitat = allSpecies.find((o) => o.slug === "amanita-phalloides")!.habitat; }, /shares ".*" with amanita-phalloides/);
rejects("sentence copied with the name swapped", (s) => {
  const other = allSpecies.find((o) => o.slug === "amanita-phalloides")!;
  s.habitat = other.funFacts[1].replaceAll("Death Cap", "Saffron Milk Cap");
}, /habitat shares .* with amanita-phalloides/);

test("health is not a health claim, but heals is", () => {
  assert.ok(!run((s) => { s.season += " Health."; }).some((p) => /health claim/.test(p)));
  assert.ok(run((s) => { s.season += " It heals."; }).some((p) => /health claim/.test(p)));
});

test("no fact sheet means no page", () => assert.ok(checkText(good, null, "", allSpecies).some((p) => /no fact sheet/.test(p))));

test("blank fact sheet is rejected", () => {
  const blank = readFileSync(path.join(ROOT, "docs/templates/SPECIES-FACT-SHEET.md"), "utf8");
  const p = parseSheet(blank).problems;
  assert.ok(p.some((x) => /status/.test(x)));
  assert.ok(p.some((x) => /ident\.cap is empty/.test(x)));
});

test("fact sheet: 'not found', one-publisher safety line, small photo and closed licence are rejected", () => {
  const bad = md
    .replace(/\| ident\.smell \|[^|]*\|/, "| ident.smell | not found |")
    .replace(/(\| la1\.danger \|[^|]*\|)[^|]*\|/, "$1 S1, S7 |")
    .replace("2048 x 1536 | 950", "1200 x 900 | 950")
    .replace("Katrin Simon | CC BY 4.0", "Katrin Simon | CC BY-NC 4.0");
  const p = parseSheet(bad).problems.join("\n");
  assert.match(p, /ident\.smell is not filled in/);
  assert.match(p, /la1\.danger needs two sources/);
  assert.match(p, /full photo is 1200 x 900/);
  assert.match(p, /underside photo's licence \(CC BY-NC 4\.0\)/);
});

test("photos: missing view, unnamed author, closed licence, missing file", async () => {
  const s = structuredClone(good);
  s.images = s.images.filter((i) => i.view !== "habitat");
  s.images[1].author = "Unknown";
  s.images[2].license = "CC BY-NC 4.0";
  s.images[3].filename = "gone.jpg";
  const p = (await checkPhotos(s, EXAMPLE)).join("\n");
  assert.match(p, /no habitat photo/);
  assert.match(p, /no named author/);
  assert.match(p, /licence we can't use/);
  assert.match(p, /gone\.jpg is missing/);
});

test("photos: a small, soft photo from an older page is rejected", async () => {
  const s = structuredClone(allSpecies.find((o) => o.slug === "amanita-muscaria")!);
  assert.match((await checkPhotos(s)).join("\n"), /smaller than 1920 x 1200/);
});

test("pair photos: a small or missing photo of the look-alike is rejected", async () => {
  const s = structuredClone(good);
  s.lookAlikes[0].pair!.file = "05-young.jpg";
  assert.match((await checkPhotos(s, EXAMPLE)).join("\n"), /05-young\.jpg is not sharp enough/);
  s.lookAlikes[0].pair!.file = "nope.jpg";
  assert.match((await checkPhotos(s, EXAMPLE)).join("\n"), /nope\.jpg is not on that species' page/);
});

test("comparison sheet: the example passes, and different parts, one source or two sentences are rejected", () => {
  const pair = readFileSync(path.join(ROOT, "data/fact-sheets/compare/lactarius-deliciosus-vs-lactarius-torminosus.md"), "utf8");
  assert.deepEqual(parsePairSheet(pair), []);
  assert.match(parsePairSheet(pair.replace("| b | cap |", "| b | underside |")).join(), /different parts/);
  assert.match(parsePairSheet(pair.replace(/(\| diff1\.b \|[^|]*\|)[^|]*\|/, "$1 S3 |")).join(), /diff1\.b needs two sources/);
  assert.match(parsePairSheet(pair.replace(/(\| pair\.sentence \|)[^|]*\|/, "$1 White milk. Orange milk. |")).join(), /one sentence/);
  assert.ok(parsePairSheet(readFileSync(path.join(ROOT, "docs/templates/COMPARISON-FACT-SHEET.md"), "utf8")).length > 10);
});

test("fact sheet: a cut-off photo, or missing toxicity or look-alike lines, is rejected", () => {
  const md = readFileSync(path.join(ROOT, "data/fact-sheets/lactarius-deliciosus.md"), "utf8");
  assert.deepEqual(parseSheet(md).problems, []);
  assert.match(parseSheet(md.replace(/(\| stem \| stem-.*\| )yes \|/, "$1no |")).problems.join(), /stem photo is not marked as whole in frame/);
  assert.match(parseSheet(md.replace(/^\| safe\..*\n/gm, "")).problems.join(), /safe\.label is empty.*safe\.effects is empty/);
  assert.match(parseSheet(md.replace(/^\| la\d\..*\n/gm, "")).problems.join(), /at least two look-alikes/);
});

test("maps: good ones pass, and blank, sea, cut-off, missing and wrong-species maps are rejected", async () => {
  const get = (slug: string) => allSpecies.find((o) => o.slug === slug)!;
  // Rare, common, coastal, island and European mushrooms
  for (const slug of ["gymnopilus-viridans", "amanita-muscaria", "clathrus-ruber", "gliophorus-chromolimoneus", "tuber-magnatum"]) assert.deepEqual(await checkMap(get(slug)), [], slug);
  const s = get("amanita-muscaria");
  const dir = path.join(ROOT, "public/images/species");
  const tmp = mkdtempSync(path.join(tmpdir(), "map-"));
  const real = path.join(dir, s.slug, "distribution-map.png");
  assert.match((await checkMap(s, path.join(dir, "_basemap.png"))).join(), /blank/);
  // The same dots, moved to the southern half
  await sharp(path.join(dir, "_basemap.png")).composite([{ input: await sharp(real).extract({ left: 0, top: 0, width: 2048, height: 512 }).toBuffer(), left: 0, top: 512 }]).toFile(path.join(tmp, "low.png"));
  assert.match((await checkMap(s, path.join(tmp, "low.png"))).join(), /in the sea|another base map/);
  await sharp(real).extract({ left: 0, top: 0, width: 1024, height: 1024 }).toFile(path.join(tmp, "half.png"));
  assert.match((await checkMap(s, path.join(tmp, "half.png"))).join(), /cut off/);
  assert.match((await checkMap(s, path.join(tmp, "none.png"))).join(), /missing/);
  assert.match((await checkMap({ ...s, gbifKey: 1 })).join(), /drawn for GBIF key/);
  assert.match((await checkMap({ ...s, slug: "genus-species" })).join(), /not in data.*missing/);
});
