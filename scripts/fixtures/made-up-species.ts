/**
 * MADE-UP TEST DATA. "Testcap", "Fakecap" and "Mockcap" are not real mushrooms, and nothing here is a fact.
 * The tests use it to try the template check, and SPECIES-TEMPLATE.md points here for which field goes where.
 * It is never imported by a page. Copy its shape, never its text.
 */
import type { SpeciesImage, SpeciesRecord } from "../../lib/types";

const TAXONOMY = { kingdom: "Fungi", phylum: "Testomycota", class: "Testomycetes", order: "Testales", family: "Testaceae", genus: "Testus" };
const CC_BY = { license: "CC BY 4.0", licenseUrl: "https://creativecommons.org/licenses/by/4.0/" };
const photo = (view: NonNullable<SpeciesImage["view"]>): SpeciesImage => ({
  filename: `${view}.jpg`, view, alt: `Made-up test picture for the ${view} view of Testcap`, note: `Made-up caption for the ${view} view.`,
  source: "Test source", sourceUrl: `https://photos.example.org/${view}`, author: "Test Author", ...CC_BY,
});

export const VIEWS = ["full", "cap", "underside", "stem", "cut", "habitat"] as const;
const SOURCES = ["one", "two", "three", "four"].map((n, i) => ({ id: `S${i + 1}`, title: `Made-up source ${n}`, publisher: `Test publisher ${n}`, url: `https://${n}.example.org/testcap`, opened: "1 January 2026" }));

export const testcap: SpeciesRecord = {
  template: 2,
  slug: "testus-primus",
  commonName: "Testcap",
  scientificName: "Testus primus",
  taxonomy: TAXONOMY,
  summary: "Testcap is a made-up mushroom that exists only in this test. Its cap is square and grey, and it grows on invented logs. The poisonous Fakecap has the same square cap, but a striped stem.",
  glance: { size: "Cap 4 cm across", underside: "Square grey gills", sporePrint: "Checked pattern", growsWith: "Invented logs", season: "Test month", range: "Nowhere" },
  identification: {
    cap: "Square, grey and 4 cm across in every test run.",
    gills: "Grey gills in a grid, evenly spaced.",
    stem: "Plain grey stem with a flat base.",
    flesh: "Grey all the way through, made up for this test.",
    sporePrint: "A checked pattern, made up for this test.",
    odor: "Smells of fresh paper.",
  },
  lookAlikes: [
    {
      name: "Fakecap (Testus secundus)", slug: "testus-secundus", danger: "toxic",
      distinction: "The poisonous Fakecap has a striped stem and orange milk, while Testcap has a plain grey stem and leaks nothing. Both have a square cap.",
      opening: "Look at the stem and cut the gills. Fakecap is poisonous, with a striped stem and orange milk. Testcap has a plain stem. Both have a square cap, so the shape settles nothing.",
      pair: { view: "stem", file: "stem.jpg", shows: "Look at the stem: striped on the Fakecap, plain on Testcap." },
    },
    {
      name: "Mockcap (Testus tertius)", danger: "other",
      distinction: "Mockcap has a round cap and grows on invented stones, while Testcap has a square cap and grows on invented logs. Both are grey.",
    },
  ],
  edibility: "edible",
  edibilityNote: "This text is made up. Two invented sources list the invented mushroom, and none of it says anything about a real one.",
  habitat: "On invented logs beside an imaginary path.",
  season: "The test month, in a country that does not exist.",
  range: "Nowhere: this mushroom lives in a test file.",
  description: "Nothing here is true of any real mushroom. The paragraph stands in for the part that tells a reader what sets a species apart.",
  onlyHere: "The only mushroom with a square cap in this test file",
  names: "Testus primus is an invented name for the first test species.",
  sources: SOURCES,
  cites: Object.fromEntries(["summary", "identification.cap", "identification.gills", "identification.stem", "identification.flesh", "identification.sporePrint", "identification.odor",
    "lookAlikes.0", "lookAlikes.0.opening", "lookAlikes.1", "edibilityNote", "habitat", "season", "range", "description", "names"].map((k) => [k, ["S1", "S2", "S3", "S4"]])),
  gbifKey: 1,
  stories: [], funFacts: [], seoQueries: [],
  images: VIEWS.map(photo),
};

/** The look-alike's own page: it lists Testcap back. */
export const fakecap: SpeciesRecord = {
  ...testcap, slug: "testus-secundus", commonName: "Fakecap", scientificName: "Testus secundus", edibility: "toxic",
  summary: "", description: "", habitat: "", season: "", range: "", names: "", edibilityNote: "", identification: {}, funFacts: [],
  images: [...VIEWS.map(photo), { ...photo("stem"), filename: "soft.jpg" }], // a blurred one, to be refused
  lookAlikes: [{ name: "Testcap (Testus primus)", slug: "testus-primus", danger: "other", distinction: "" }],
};

const TWO = "S1, S2";
const FACTS: [string, string, string][] = [
  ["id.common", "Testcap", "S1"], ["id.scientific", "Testus primus", "S1"], ["id.synonyms", "No older names in this test", "S1"], ["id.classification", "Invented", "S1"],
  ["id.gbif", "1", "S1"], ["id.inat", "1", "S1"], ["id.duplicates", "Made up, so there is none", ""], ["why.search", "No search: test data", ""],
  ["ident.cap", "Square, 4 cm", "S1"], ["ident.underside", "Grey grid", "S1"], ["ident.stem", "Plain, flat base", "S1"], ["ident.flesh", "Grey", "S1"], ["ident.print", "Checked", "S1"], ["ident.smell", "Fresh paper", "S1"],
  ["where.habitat", "Invented logs", "S1"], ["where.season", "Test month", "S1"], ["where.range", "Nowhere", "S1"],
  ["safe.label", "edible. Made up for this test", TWO], ["safe.effects", "Made up for this test", TWO],
  ["la1.name", "Fakecap (Testus secundus)", TWO], ["la1.danger", "toxic. Made up for this test", TWO], ["la1.shared", "Square cap", TWO], ["la1.diff1", "Stem: plain. Fakecap: striped", TWO],
  ["la1.diff2", "Milk: none. Fakecap: orange", TWO], ["la1.misleads", "Same shape", TWO], ["la1.page", "testus-secundus", ""],
  ["la2.name", "Mockcap (Testus tertius)", TWO], ["la2.danger", "other. Made up for this test", TWO], ["la2.shared", "Grey", TWO], ["la2.diff1", "Cap: square. Mockcap: round", TWO],
  ["la2.diff2", "Grows on logs. Mockcap: stones", TWO], ["la2.misleads", "Same colour", TWO], ["la2.page", "No page yet", ""],
  ["know.1", "Made up", "S1"], ["know.2", "Made up", "S1"], ["only.here", testcap.onlyHere!, "S1"], ["name.meaning", "Invented", "S1"],
];
const table = (rows: string[][]) => rows.map((r) => `| ${r.join(" | ")} |`).join("\n");
const sourceRows = SOURCES.map((s) => [s.id, s.title, s.publisher, s.url, s.opened]);

export const testcapSheet = `# Fact sheet: Testcap (MADE-UP TEST DATA)

Status: complete

## Facts

${table(FACTS)}

## Photos

${table(VIEWS.map((v) => [v, `${v}.jpg`, `https://photos.example.org/${v}`, "Test Author", "CC BY 4.0", v === "full" ? "2048 x 1536" : "1700 x 1100", "900", "Made up", "yes"]))}

## Sources

${table(sourceRows)}
`;

export const testPairSheet = `# Comparison fact sheet: Testcap vs Fakecap (MADE-UP TEST DATA)

Status: complete

## Facts

${table([
  ["pair.slug", "testus-primus-vs-testus-secundus", ""], ["pair.search", "None: test data", ""], ["pair.pages", "Both exist in this test", ""],
  ["pair.danger", "Testcap: edible. Fakecap: toxic", TWO], ["pair.sentence", testcap.lookAlikes[0].distinction.split(". ")[0], ""], ["pair.opening", testcap.lookAlikes[0].opening!, TWO],
  ["pair.shared", "Square cap", TWO], ["diff1.a", "Plain stem", TWO], ["diff1.b", "Striped stem", TWO], ["diff2.a", "No milk", TWO], ["diff2.b", "Orange milk", TWO], ["pair.misleads", "Same shape", TWO],
  ["photo.part", "stem", ""], ["photo.feature", "Stripes", ""], ["photo.has", "Fakecap", ""], ["photo.lacks", "Testcap", ""],
])}

## Photos

${table(["a", "b"].map((side) => [side, "stem", "stem.jpg", "https://photos.example.org/stem", "Test Author", "CC BY 4.0", "1700 x 1100", "900", "Made up", "Made up", "yes"]))}

## Sources

${table(sourceRows)}
`;
