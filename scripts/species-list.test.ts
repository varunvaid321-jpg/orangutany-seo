import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { test } from "node:test";
import { allSpecies } from "../data/species";
import allowed from "../data/species/known-name-clashes.json";
import saved from "../data/species/species-names.json";
import { check, find, findClashes, gbifNames, pick, plain, render, type Allowed, type Names, type Page } from "./species-list";

const names = saved as Record<string, Names>;
const known = allowed as Allowed[];
const add = (p: Partial<Page>, scientific: string[] = [], gbifKey: number | null = 1) => {
  const page = { slug: "genus-species", commonName: "New Mushroom", scientificName: "Genus species", ...p };
  const pages: Page[] = [...allSpecies, page];
  const all = { ...names, [page.slug]: { inatId: 1, gbifKey, scientific, common: [] } };
  return check(pages, all, known, render(pages, all)).join("\n");
};

test("today's pages pass, and so does a mushroom we don't have", () => {
  assert.deepEqual(check(allSpecies, names, known, render(allSpecies, names)), []);
  assert.equal(add({}), "");
});
test("same scientific name under another address", () => assert.match(add({ scientificName: "lepista  NUDA" }), /clitocybe-nuda and genus-species share the scientific name/));
test("new page under an older name of a page we have", () => assert.match(add({ scientificName: "Collybia nuda" }), /clitocybe-nuda/));
test("new page whose older name is the name of a page we have", () => assert.match(add({}, ["Amanita phalloides"]), /amanita-phalloides/));
test("same common name, also as half of a double name, and without The", () => {
  assert.match(add({ commonName: "Death cap" }), /share the common name/);
  assert.match(add({ commonName: "Something / King Stropharia" }), /stropharia-rugosoannulata/);
  assert.match(add({ commonName: "Sickener" }), /russula-emetica/);
  assert.match(add({ commonName: "Teonanacatl" }), /psilocybe-mexicana/);
});
test("the same address twice", () => assert.match(check([...allSpecies, allSpecies[0]], names, known, "").join(), /twice/));
test("a new page without looked-up names, and a stale list", () => {
  assert.match(check([...allSpecies, { slug: "a-b", commonName: "X", scientificName: "A b" }], names, known, "").join(), /a-b: its older names haven't been looked up/);
  assert.match(check(allSpecies, names, known, "old").join(), /out of date/);
});
test("an allowed clash covers only its own two pages and name, and needs a reason", () => {
  assert.match(add({}, ["Tuber aestivum"]), /genus-species/);
  assert.equal(check(allSpecies, names, known.map((a) => ({ ...a, why: "" })), "").length, findClashes(allSpecies, names).length);
  for (const a of known) assert.ok(findClashes(allSpecies, names).some((c) => c.pages.join() === [...a.pages].sort().join() && plain(c.name) === plain(a.name)), `${a.name} is no longer shared: remove it`);
});
test("find: older name, other English name, moved genus, only in a text, nothing", () => {
  const f = (q: string) => find(q, allSpecies, names);
  assert.match(f("Tricholoma nudum").found.join(), /clitocybe-nuda/);
  assert.match(f("Penny Bun").found.join(), /boletus-edulis/);
  assert.match(f("Newgenus nebularis").possible.join(), /clitocybe-nebularis/);
  assert.match(f("Galerina autumnalis").found.join(), /galerina-marginata/);
  assert.match(f("Ganoderma tsugae").mentioned.join(), /ganoderma-lucidum/);
  assert.deepEqual(f("Xyz qwerty"), { found: [], possible: [], similar: [], mentioned: [] });
  assert.deepEqual(f(" - "), { found: [], possible: [], similar: [], mentioned: [] });
});
test("the same GBIF record is the same mushroom, whatever its name", () =>
  assert.match(add({}, [], names["galerina-marginata"].gbifKey), /galerina-marginata and genus-species share the record/));
test("one old name given to two mushrooms is not a duplicate", () => assert.equal(add({}, ["Agaricus aureus"]), ""));
test("Galerina autumnalis is refused as the Funeral Bell", () => assert.match(add({ scientificName: "Galerina autumnalis" }), /galerina-marginata/));
test("GBIF: accepted name and species-level synonyms only, and only for an exact match", () => {
  const syn = [{ canonicalName: "C d", rank: "SPECIES" }, { canonicalName: "C d e", rank: "VARIETY" }];
  const match = { usageKey: 5, acceptedUsageKey: 7, species: "A b", rank: "SPECIES", matchType: "EXACT" };
  assert.deepEqual(gbifNames(match, syn), { gbifKey: 7, scientific: ["A b", "C d"] });
  assert.equal(gbifNames({ ...match, matchType: "HIGHERRANK" }, syn), null);
});
test("look-up takes only a single exact match", () => {
  const taxon = (id: number, name: string, sci: string[] = []) => ({ id, name, names: sci.map((n) => ({ name: n, locale: "sci" })) });
  assert.equal(pick([taxon(1, "A bc", ["A b"]), taxon(2, "A b")], "A b")?.inatId, 2);
  assert.deepEqual(pick([taxon(3, "C b", ["A b [as 'x']"])], "A b")?.scientific, ["A b", "C b"]);
  assert.equal(pick([taxon(1, "A c", ["A b"]), taxon(2, "A d", ["A b"])], "A b"), null);
  assert.equal(pick([taxon(1, "A bc")], "A b"), null);
});
test("the list on disk names every page", () => {
  const md = readFileSync(new URL("../docs/SPECIES-LIST.md", import.meta.url), "utf8");
  for (const s of allSpecies) assert.ok(md.includes(`| /mushrooms/${s.slug} |`), s.slug);
});
test("names a database gives to the wrong mushroom stay out", () => {
  // iNaturalist lists the Jewelled Amanita under the Fly Agaric. Rhizopogon aestivus is a false truffle's name in some databases.
  assert.ok(!names["amanita-muscaria"].scientific.includes("Amanita gemmata"));
  assert.ok(!names["tuber-aestivum"].scientific.includes("Rhizopogon aestivus"));
});
test("sources that disagree: a possible duplicate stops, and is not called another mushroom", () => {
  // GBIF puts Clitocybe rivulosa under the Ivory Funnel. iNaturalist has it as Collybia rivulosa, a mushroom of its own.
  assert.match(add({ scientificName: "Collybia rivulosa" }, ["Collybia rivulosa", "Clitocybe rivulosa"]), /clitocybe-dealbata and genus-species may be one mushroom.*Stop here/);
  assert.match(find("Collybia rivulosa", allSpecies, names).possible.join(), /clitocybe-dealbata/);
  assert.match(find("Agaricus nudus", allSpecies, names).found.concat(find("Agaricus nudus", allSpecies, names).possible).join(), /clitocybe-nuda/);
});
test("Summer Truffle has Vittadini's record, not the one built on Wulfen's older name", () => {
  assert.equal(names["tuber-aestivum"].gbifKey, 5258469);
  for (const n of ["Lycoperdon aestivum", "Hymenangium aestivum"]) assert.ok(!names["tuber-aestivum"].scientific.includes(n));
});
