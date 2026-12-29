import assert from "node:assert/strict";
import { mkdirSync, mkdtempSync, readFileSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import path from "node:path";
import { after, before, test } from "node:test";
import { fileURLToPath } from "node:url";
import sharp from "sharp";
import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { SpeciesTemplatePage } from "../components/species/species-template-page";
import { allSpecies } from "../data/species";
import mapManifest from "../data/maps/map-manifest.json";
import { searchDescription } from "../lib/species-description";
import type { SpeciesRecord } from "../lib/types";
import { fakecap, testcap as good, testcapSheet as md, testPairSheet, VIEWS } from "./fixtures/made-up-species";
import { checkMap, checkPhotos, checkText, parsePairSheet, parseSheet } from "./check-species-template";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const others = [...allSpecies, fakecap];

// Made-up photos: noise, sharp and large enough to pass.
const PHOTOS = mkdtempSync(path.join(tmpdir(), "template-"));
const noise = (file: string, width: number, height: number, blur = 0) => {
  mkdirSync(path.dirname(file), { recursive: true });
  const small = Buffer.from(Array.from({ length: 200 * 150 }, (_, i) => (i * 7919 + ((i * i) % 251) * 31) % 256));
  const img = sharp(small, { raw: { width: 200, height: 150, channels: 1 } }).resize(width, height, { kernel: "nearest", fit: "fill" });
  return (blur ? img.blur(blur) : img).jpeg({ quality: 80 }).toFile(file);
};
before(async () => {
  for (const slug of [good.slug, fakecap.slug]) for (const v of VIEWS) await noise(path.join(PHOTOS, "public/images/species", slug, `${v}.jpg`), v === "full" ? 2048 : 1700, v === "full" ? 1536 : 1100);
  await noise(path.join(PHOTOS, "public/images/species", fakecap.slug, "soft.jpg"), 1700, 1100, 20);
});
after(() => rmSync(PHOTOS, { recursive: true, force: true }));
const photos = (s: SpeciesRecord, sheet = md) => checkPhotos(s, PHOTOS, others, parseSheet(sheet));
const text = (s: SpeciesRecord, sheet = md) => checkText(s, parseSheet(sheet), sheet, others);
const run = (change: (s: SpeciesRecord) => void, sheet = md) => {
  const s = structuredClone(good);
  change(s);
  return text(s, sheet);
};
const rejects = (name: string, change: (s: SpeciesRecord) => void, why: RegExp) =>
  test(name, () => assert.ok(run(change).some((p) => why.test(p)), `expected ${why}, got ${JSON.stringify(run(change))}`));

test("the made-up page passes", async () => {
  assert.deepEqual(run(() => {}), []);
  assert.deepEqual(await photos(good), []);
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
rejects("safety claim with one publisher", (s) => { s.cites!.edibilityNote = ["S1"]; }, /two different publishers/);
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
  s.habitat = other.funFacts[1].replaceAll("Death Cap", "Testcap");
}, /habitat shares .* with amanita-phalloides/);

test("health is not a health claim, but heals is", () => {
  assert.ok(!run((s) => { s.season += " Health."; }).some((p) => /health claim/.test(p)));
  assert.ok(run((s) => { s.season += " It heals."; }).some((p) => /health claim/.test(p)));
});

test("no fact sheet means no page", () => assert.ok(checkText(good, null, "", others).some((p) => /no fact sheet/.test(p))));

test("blank fact sheet is rejected", () => {
  const blank = readFileSync(path.join(ROOT, "docs/templates/SPECIES-FACT-SHEET.md"), "utf8");
  const p = parseSheet(blank).problems;
  assert.ok(p.some((x) => /status/.test(x)));
  assert.ok(p.some((x) => /ident\.cap is empty/.test(x)));
});

test("fact sheet: 'not found', one-publisher safety line, small photo and closed licence are rejected", () => {
  const bad = md
    .replace(/\| ident\.smell \|[^|]*\|/, "| ident.smell | not found |")
    .replace(/(\| la1\.danger \|[^|]*\|)[^|]*\|/, "$1 S1 |")
    .replace("2048 x 1536", "1200 x 900")
    .replace(/(\| underside \|.*\| )CC BY 4\.0/, "$1CC BY-NC 4.0");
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
  const p = (await photos(s)).join("\n");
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
  s.lookAlikes[0].pair!.file = "soft.jpg";
  assert.match((await photos(s)).join("\n"), /soft\.jpg is not sharp enough/);
  s.lookAlikes[0].pair!.file = "nope.jpg";
  assert.match((await photos(s)).join("\n"), /nope\.jpg is not on that species' page/);
});

test("comparison sheet: the made-up one passes, and different parts, one source or two sentences are rejected", () => {
  const pair = testPairSheet;
  assert.deepEqual(parsePairSheet(pair), []);
  assert.match(parsePairSheet(pair.replace("| b | stem |", "| b | underside |")).join(), /different parts/);
  assert.match(parsePairSheet(pair.replace(/(\| diff1\.b \|[^|]*\|)[^|]*\|/, "$1 S1 |")).join(), /diff1\.b needs two sources/);
  assert.match(parsePairSheet(pair.replace(/(\| pair\.sentence \|)[^|]*\|/, "$1 White milk. Orange milk. |")).join(), /one sentence/);
  assert.ok(parsePairSheet(readFileSync(path.join(ROOT, "docs/templates/COMPARISON-FACT-SHEET.md"), "utf8")).length > 10);
});

test("fact sheet: a cut-off photo, or missing toxicity or look-alike lines, is rejected", () => {
  assert.deepEqual(parseSheet(md).problems, []);
  assert.match(parseSheet(md.replace(/(\| stem \| stem\.jpg.*\| )yes \|/, "$1no |")).problems.join(), /stem photo is not marked as whole in frame/);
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

// The danger must reach a reader who sees only one part of the page.
rejects("poisonous look-alike not named in the opening summary", (s) => { s.summary = s.summary.replace("The poisonous Fakecap", "Another mushroom"); }, /summary does not name the dangerous look-alike Fakecap/);
for (const [label, line] of [["deadly", "a species labelled deadly"], ["toxic", "a species labelled toxic"], ["unknown", "a species labelled unknown"]] as const)
  rejects(`${label} species whose summary doesn't say so`, (s) => { s.edibility = label; }, new RegExp(`summary does not give the warning for ${line}`));
rejects("search description without the warning", (s) => { s.edibility = "deadly"; s.searchText = "A grey mushroom. Poisonous look-alike: Fakecap."; }, /search description does not give the warning/);
rejects("search description without the look-alike", (s) => { s.searchText = "A square grey mushroom."; }, /search description does not name the dangerous look-alike/);
rejects("search description that would be cut off", (s) => { s.lookAlikes = Array.from({ length: 4 }, (_, i) => ({ ...s.lookAlikes[0], name: `Very Long Poisonous Mushroom Name Number ${i} (Genus species)` })); }, /its end can be cut off/);

test("search description: the warning comes before anything else, and never says edible", () => {
  const text = (change: Partial<SpeciesRecord>) => searchDescription({ ...good, ...change });
  assert.match(text({}), /^Testcap\. Poisonous look-alike: Fakecap\. /);
  assert.doesNotMatch(text({}), /edible/i);
  assert.match(text({ edibility: "deadly" }), /^Testcap\. Deadly\./);
  assert.match(text({ edibility: "unknown" }), /^Testcap\. Edibility unknown\./);
  assert.match(text({ edibility: "edible-with-caution", cautionLine: "people get ill even after cooking" }), /^Testcap\. Edible with caution: people get ill even after cooking\./);
});

test("page: warning under every photo of the species, whole photos, and the unknown label", () => {
  const page = (change: Partial<SpeciesRecord>) => renderToStaticMarkup(createElement(SpeciesTemplatePage, { species: { ...good, ...change } }));
  const own = (html: string) => html.split("<figure").slice(1).map((x) => x.split("</figure>")[0]).filter((x) => x.includes("aspect-[4/3]"));
  for (const [change, label] of [
    [{ edibility: "edible-with-caution", cautionLine: "people get ill even after cooking" }, "Edible with caution: people get ill even after cooking."],
    [{ edibility: "deadly" }, "Deadly: poisonous"], [{ edibility: "unknown" }, "Edibility unknown"],
  ] as [Partial<SpeciesRecord>, string][]) {
    const photos = own(page(change));
    assert.equal(photos.length, 6);
    for (const p of photos) assert.ok(p.includes(label), `${label} missing under a photo`);
  }
  assert.ok(!own(page({})).some((p) => p.includes("Edible species")));
  assert.doesNotMatch(page({}), /object-cover/);
});

test("maps: dots moved 60 degrees east, and another mushroom's map under the right GBIF key, are rejected", async () => {
  const s = allSpecies.find((o) => o.slug === "amanita-phalloides")!;
  const dir = path.join(ROOT, "public/images/species");
  assert.deepEqual(await checkMap(s), []);
  // Only the dots move: every changed pixel lands 60 degrees (341 of 2048 pixels) further east on a clean base map.
  const raw = (f: string) => sharp(f).removeAlpha().toColourspace("srgb").raw().toBuffer({ resolveWithObject: true });
  const [map, base] = await Promise.all([raw(path.join(dir, s.slug, "distribution-map.png")), raw(path.join(dir, "_basemap.png"))]);
  const { width, height } = map.info;
  const out = Buffer.from(base.data);
  for (let y = 0; y < height; y++) for (let x = 0; x < width; x++) {
    const from = (y * width + x) * 3, to = (y * width + ((x + 341) % width)) * 3;
    if ([0, 1, 2].some((c) => map.data[from + c] !== base.data[from + c])) map.data.copy(out, to, from, from + 3);
  }
  const moved = path.join(mkdtempSync(path.join(tmpdir(), "map-")), "moved.png");
  await sharp(out, { raw: { width, height, channels: 3 } }).png().toFile(moved);
  assert.match((await checkMap(s, moved)).join(), /not the picture that was drawn/);
  assert.match((await checkMap(s, path.join(dir, "amanita-virosa/distribution-map.png"))).join(), /not the picture that was drawn/);
  // Its fingerprint copied along with it
  const entry = (slug: string) => (mapManifest as unknown as Record<string, Parameters<typeof checkMap>[2]>)[slug]!;
  const copied = { ...entry(s.slug), imageSha256: entry("amanita-virosa").imageSha256 };
  assert.match((await checkMap(s, path.join(dir, "amanita-virosa/distribution-map.png"), copied)).join(), /same picture as amanita-virosa/);
  assert.match((await checkMap(s, undefined, { ...entry(s.slug), imageSha256: undefined })).join(), /no fingerprint/);
});

// Dev QA's second round: five ways past the check.
const line = (id: string, text: string) => md.replace(new RegExp(`(\\| ${id.replace(".", "\\.")} \\|)[^|]*\\|`), `$1 ${text} |`);
test("gap 1: 'not applicable' is refused where a mistake can hurt, and needs a reason elsewhere", () => {
  for (const id of ["safe.label", "safe.effects", "la1.danger", "la2.danger", "la1.diff1"])
    for (const text of ["Not applicable: nobody eats it", "N/A"]) assert.match(parseSheet(line(id, text)).problems.join(), new RegExp(`${id} can't be "not applicable"`), id);
  assert.match(parseSheet(line("ident.cap", "Not applicable")).problems.join(), /ident\.cap needs a reason/);
  assert.match(parsePairSheet(testPairSheet.replace("Testcap: edible. Fakecap: toxic", "Not applicable: not eaten")).join(), /pair\.danger can't be/);
});
test("gap 2: the page's label must be the approved sheet's", () => {
  const sheet = line("safe.label", "deadly. Made up for this test");
  assert.match(run(() => {}, sheet).join(), /labelled edible, but the fact sheet says deadly/);
  assert.match(parseSheet(line("safe.label", "Edible species")).problems.join(), /must start with one label/);
  assert.match(parseSheet(line("safe.label", "edible, or toxic")).problems.join(), /must start with one label/);
});
rejects("gap 3: search description that names a poisonous look-alike without saying so", (s) => { s.searchText = "Testcap is a square grey mushroom. Compare it with Fakecap."; }, /search description names Fakecap without saying that it is poisonous/);
rejects("gap 3: the species' own warning doesn't count for the look-alike", (s) => { s.searchText = "Poisonous when made up. Compare it with Fakecap."; }, /search description names Fakecap without/);
rejects("gap 3: 'poisonous' is not enough for a deadly look-alike", (s) => { s.lookAlikes[0].danger = "deadly"; s.searchText = "Poisonous look-alike: Fakecap."; }, /search description names Fakecap without saying that it is deadly/);
test("gap 4: milk or staining as a difference needs a cut photo, on the sheet and on the page", async () => {
  const noCut = md.replace(/^\| cut \|.*\n/m, "");
  assert.match(parseSheet(noCut).problems.join(), /no cut photo, and la1\.diff2/);
  const plain = noCut.replace("Milk: none. Fakecap: orange", "Ring: none. Fakecap: wide");
  assert.deepEqual(parseSheet(plain).problems, []);
  for (const text of ["Pores: turn black where touched. Fakecap: no change", "Bruising: none. Fakecap: blue"])
    assert.match(parseSheet(plain.replace("Ring: none. Fakecap: wide", text)).problems.join(), /no cut photo/, text);
  const s = structuredClone(good);
  s.images = s.images.filter((i) => i.view !== "cut");
  assert.match((await photos(s)).join(), /no cut photo/);
  s.lookAlikes[0].distinction = s.lookAlikes[0].distinction.replace(" and orange milk", "");
  s.lookAlikes[0].opening = "Look at the stem. Fakecap is poisonous, with a striped stem. Testcap has a plain stem. Both can stain.";
  assert.deepEqual(await photos(s), []);
});
rejects("gap 5: edible with caution, without a caution line of its own", (s) => { s.edibility = "edible-with-caution"; s.summary += " It can make people ill, so use caution."; }, /needs a cautionLine/);
rejects("gap 5: general wording in the summary instead of the caution line", (s) => { s.edibility = "edible-with-caution"; s.cautionLine = "it has made people ill even after cooking"; s.summary += " Some people were ill, so use caution."; }, /summary does not have the caution line/);
rejects("gap 5: general wording in the search description", (s) => { s.edibility = "edible-with-caution"; s.cautionLine = "it has made people ill even after cooking"; s.searchText = "Use caution, people were ill. Poisonous look-alike: Fakecap."; }, /search description does not have the caution line/);
test("gap 5: with its own caution line everywhere, a page passes", () => {
  const p = run((s) => { s.edibility = "edible-with-caution"; s.cautionLine = "it has made people ill even after cooking"; s.summary += " It has made people ill even after cooking."; }, line("safe.label", "edible-with-caution. Made up"));
  assert.deepEqual(p, []);
});

rejects("look-alike whose first sentence leaves out the danger", (s) => { s.lookAlikes[0].distinction = s.lookAlikes[0].distinction.replace("The poisonous Fakecap", "Fakecap"); }, /first sentence must start with the danger/);
test("comparison sheet: the scan sentence states the danger", () =>
  assert.match(parsePairSheet(testPairSheet.replace("The poisonous Fakecap has", "The Fakecap has")).join(), /must say which mushroom is poisonous/));

test("a part the species doesn't have is left out of the page, only with a reason on the sheet", async () => {
  const sheet = line("ident.cap", "Not applicable: a truffle has no cap").replace(/^\| cap \|.*\n/m, "");
  const s = structuredClone(good);
  s.identification.cap = undefined;
  s.images = s.images.filter((i) => i.view !== "cap");
  assert.deepEqual(text(s, sheet), []);
  assert.deepEqual(await photos(s, sheet), []);
  assert.match(text(good, sheet).join(), /says this species has none, so leave it out/);
  assert.match(text(s).join(), /identification\.cap is missing/);
  const page = renderToStaticMarkup(createElement(SpeciesTemplatePage, { species: { ...s, glance: { ...s.glance!, underside: "" } } }));
  assert.doesNotMatch(page, />Cap</);
  assert.equal(page.split("Underside").length, 2); // the section heading, not the empty table row
});

test("page: a warning under the main photo of an edible species too", () => {
  const main = (change: Partial<SpeciesRecord>) => renderToStaticMarkup(createElement(SpeciesTemplatePage, { species: { ...good, ...change } })).split("<figure")[1].split("</figure>")[0];
  assert.match(main({}), /Has a poisonous look-alike\. *Do not use a photo to decide whether to eat a wild mushroom/);
  assert.match(main({ lookAlikes: [{ ...good.lookAlikes[0], danger: "deadly" }] }), /Has a deadly look-alike/);
  assert.match(main({ edibility: "inedible", lookAlikes: [good.lookAlikes[1]] }), /<\/span>Do not use a photo to decide/);
  assert.match(main({ edibility: "deadly" }), /Deadly: poisonous/);
});

// From the mycologist, 29 December 2026: a dangerous look-alike without a page of its own.
const deadlyMockcap = line("la2.danger", "deadly. Made up for this test");
test("look-alike without a page: the page can't play down the sheet's danger", () =>
  assert.match(run(() => {}, deadlyMockcap).join(), /look-alike Mockcap \(Testus tertius\) is deadly on the fact sheet but other on the page/));
test("look-alike without a page: a dangerous one can't be swapped for another mushroom", () => {
  const p = run((s) => { s.lookAlikes[1].name = "Othercap (Testus quartus)"; }, deadlyMockcap).join();
  assert.match(p, /Mockcap \(Testus tertius\) is deadly on the fact sheet, but it is not among the page's look-alikes/);
  assert.match(p, /look-alike Othercap \(Testus quartus\) is not on the fact sheet/);
});
rejects("a text that denies a danger", (s) => { s.lookAlikes[1].distinction += " It is not poisonous."; }, /"not poisonous" \(denies a danger\)/);
test("'not applicable' is refused on what makes a look-alike misleading", () =>
  assert.match(parseSheet(line("la1.misleads", "Not applicable: nothing misleads")).problems.join(), /la1\.misleads can't be "not applicable"/));

test("staining on the outside: a photo of the bruised surface counts instead of a cut photo", async () => {
  const noCut = md.replace(/^\| cut \|.*\n/m, "").replace("Milk: none. Fakecap: orange", "Pores: turn black where touched. Fakecap: no change");
  const sheet = (note: string, from = noCut) => parseSheet(from.replace(/^\| underside \|.*$/m, (row) => { const c = row.split("|"); c[8] = ` ${c[8].trim()}. Bruised: ${note} `; return c.join("|"); })).problems;
  assert.deepEqual(sheet("the pores, black where touched"), []);
  // It must say what was bruised and into which color, and that color must be the one that tells the two apart.
  for (const note of ["black", "the pores", "the pores, not black", "the pores, blue where touched"]) assert.match(sheet(note).join(), /no cut photo/, note);
  // Milk, and a change inside, still need a cut photo.
  for (const text of ["Milk: black. Fakecap: none", "Flesh: turns black when cut. Fakecap: no change", "Turns black in air. Fakecap: no change"])
    assert.match(sheet("the pores, black where touched", noCut.replace("Pores: turn black where touched. Fakecap: no change", text)).join(), /no cut photo/, text);

  const s = structuredClone(good);
  s.images = s.images.filter((i) => i.view !== "cut");
  s.lookAlikes[0].distinction = s.lookAlikes[0].distinction.replace(" and orange milk", "");
  s.lookAlikes[0].opening = "Touch the pores. Fakecap is poisonous, and its pores never change. The pores of Testcap turn black where touched.";
  const under = s.images.find((i) => i.view === "underside")!;
  const page = async (note: string) => { under.note = note; return (await photos(s)).join(); };
  assert.equal(await page("Pores bruised black where a finger pressed them."), "");
  for (const note of ["The pores from below.", "Pores bruised by a finger.", "Bruised black.", "Pores not bruised black."]) assert.match(await page(note), /no cut photo/, note);
  s.lookAlikes[0].opening += " Testcap has no milk.";
  assert.match(await page("Pores bruised black where a finger pressed them."), /no cut photo/);
});

test("how a photo was identified: the sheet's own words, shown under the photo and in the matched pair", () => {
  const line = "Identified from photos by made-up users, not by microscope or DNA.";
  const sheet = `${md}\n**Caption:** ${line}\n`;
  const s = structuredClone(good);
  for (const i of s.images) i.identified = line;
  assert.deepEqual(text(s, sheet), []);
  assert.match(text(s).join(), /how it was identified is not on the fact sheet/);
  assert.equal(renderToStaticMarkup(createElement(SpeciesTemplatePage, { species: s })).split(line).length - 1, s.images.length);
  s.images[0].identified = "Identified by made-up users.";
  assert.match(text(s, sheet).join(), /photo full\.jpg: how it was identified is not on the fact sheet/);
});
