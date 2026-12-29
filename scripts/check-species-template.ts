/**
 * Rejects a species page that does not follow SPECIES-TEMPLATE.md.
 *
 *   npx tsx scripts/check-species-template.ts                  every template page, and no new page may skip the template
 *   npx tsx scripts/check-species-template.ts <slug>           one page
 *   npx tsx scripts/check-species-template.ts --sheet <file>   a fact sheet on its own, before the page exists
 *   npx tsx scripts/check-species-template.ts --pair <file>    a comparison fact sheet
 *   npx tsx scripts/check-species-template.ts --measure <photo...>   size and sharpness of photos you are choosing between
 *   npx tsx scripts/check-species-template.ts --maps           the maps of every page, older ones too (never fails)
 *   npx tsx scripts/check-species-template.ts --report         how far the older pages are from the template (never fails)
 *
 * It checks what a script can see. It cannot tell whether a fact is true or a photo shows the right mushroom:
 * the fact sheet review and dev QA do that.
 */
import { createHash } from "node:crypto";
import { existsSync, readFileSync, statSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import sharp from "sharp";
import { allSpecies } from "../data/species";
import oldSlugs from "../data/species/pre-template-slugs.json";
import mapManifest from "../data/maps/map-manifest.json";
import { sentences } from "../lib/meta-text";
import { searchDescription } from "../lib/species-description";
import type { SpeciesRecord } from "../lib/types";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");

/** Every section a page must have, with its usual length. Being outside the usual length is reported but never fails: no padding to reach a count. */
export const WORDS: Record<string, [number, number]> = {
  summary: [40, 70],
  "identification.cap": [15, 55],
  "identification.gills": [15, 55],
  "identification.stem": [15, 55],
  "identification.flesh": [10, 45],
  "identification.sporePrint": [2, 30],
  "identification.odor": [2, 25],
  edibilityNote: [40, 110],
  habitat: [15, 55],
  season: [8, 40],
  range: [12, 55],
  description: [80, 180],
  names: [20, 65],
};
export const LOOKALIKE_WORDS: [number, number] = [35, 85];
export const PHOTO = {
  main: { long: 1920, short: 1200 },
  other: { long: 1600, short: 1000 },
  sharpness: 300,
  maxKB: 2000,
  views: ["full", "cap", "underside", "stem", "habitat"] as const,
};
const LICENCES = /^(CC0|CC BY|CC BY-SA|Public domain)\b(?!.*\b(NC|ND)\b)/i;
const NOT_A_SOURCE = /(wikipedia|wikiwand|grokipedia|reddit|quora|pinterest|facebook|instagram|tiktok|youtube|amazon|etsy|orangutany)\./i;
/** Longest run of words a page may share with another species page. */
export const SHARED_RUN = 9;

const BANNED: [RegExp, string][] = [
  [/\b(safe to eat|safely eaten|safe for beginners|beginner[- ]friendly|foolproof|unmistakable|impossible to confuse|can(?:'|no)t be (?:confused|mistaken))\b/i, "promises safety or certainty"],
  [/\b(key (?:tell|test)|single most reliable|the (?:only|critical) test|dead giveaway|one sure)\b/i, "makes one feature decide"],
  [/\bif [^.]{3,80}, (?:it(?:'s| is)|you have|you've got|that(?:'s| is)) (?:not |definitely |a |an )/i, "one-step rule (\"if X, it is Y\")"],
  [/\b(?:not|isn't|aren't|never) (?:poisonous|toxic|deadly|dangerous)\b/i, "denies a danger"],
  [/\b(taste (?:a|it|test)|nibble|spit (?:it )?out)\b/i, "suggests tasting"],
  [/\b(saut[eé]|fry|grill|roast|simmer|parboil|recipe|delicious|best eaten|pairs (?:well|beautifully))/i, "cooking advice or praise for the flavour"],
  [/\b(cures?\b|heals?\b|boosts? (?:the )?immun|anti-?cancer|superfood|detox)/i, "health claim"],
  [/\b(did you know|in conclusion|whether you(?:'re| are)|fascinating|nature's|look no further|a must[- ]|hidden gem|world of (?:fungi|mushrooms)|mushroom lovers?|foragers alike)\b/i, "filler phrase"],
  [/\b(one of the most|prized|beloved|stunning|striking|breathtaking)\b/i, "hype"],
  [/\b(lorem|todo|tbd|tbc|not found|unknown source)\b/i, "leftover placeholder"],
  [/—/, "em dash"],
];

/** What the summary and the search description must say for each label. An edible or inedible species still names its dangerous look-alikes. */
const OWN_DANGER: Partial<Record<SpeciesRecord["edibility"], RegExp>> = {
  deadly: /\b(deadly|fatal|kills?|killed|deaths?)\b/i,
  toxic: /\b(toxic|poison\w*)\b/i,
  psychoactive: /\b(psychoactive|not safe)\b/i,
  unknown: /\b(unknown|not known)\b/i,
};

/** How a text says that a look-alike is dangerous. */
const DANGER_WORD: Partial<Record<string, RegExp>> = { deadly: /\b(deadly|fatal|kills?|death)\b/i, toxic: /\b(poison\w*|toxic|deadly)\b/i };

export const words = (t?: string) => (t ?? "").split(/\s+/).filter(Boolean).length;
const hostOf = (url: string) => new URL(url).hostname.replace(/^www\./, "");

/** Every reader-facing text on the page, by section. */
export function texts(s: SpeciesRecord): Record<string, string> {
  const id = s.identification;
  const out: Record<string, string | undefined> = {
    summary: s.summary,
    "identification.cap": id.cap, "identification.gills": id.gills, "identification.stem": id.stem,
    "identification.flesh": id.flesh, "identification.sporePrint": id.sporePrint, "identification.odor": id.odor,
    edibilityNote: s.edibilityNote, habitat: s.habitat, season: s.season, range: s.range,
    description: s.description, names: s.names,
  };
  s.stories.forEach((x, i) => { out[`stories.${i}`] = `${x.title}. ${x.text}`; });
  s.lookAlikes.forEach((l, i) => { out[`lookAlikes.${i}`] = l.distinction; out[`lookAlikes.${i}.opening`] = l.opening; });
  return Object.fromEntries(Object.entries(out).filter((e): e is [string, string] => !!e[1]));
}

/** Words with this species' own names and all numbers masked, so a sentence copied with the name swapped still matches. */
function normalised(s: SpeciesRecord, text: string): string[] {
  let t = ` ${text.toLowerCase()} `;
  const names = [s.commonName, s.scientificName, ...s.commonName.split("/"), s.taxonomy.genus,
    ...s.lookAlikes.flatMap((l) => [l.name.replace(/\s*\(.*/, ""), l.name.match(/\(([^)]+)\)/)?.[1] ?? ""])];
  for (const n of names.map((x) => x.trim().toLowerCase()).filter((x) => x.length > 3).sort((a, b) => b.length - a.length)) {
    t = t.split(n).join(" xname ");
  }
  return t.replace(/\d+([.,]\d+)?/g, "xnum").match(/[\p{L}']+/gu) ?? [];
}

function runs(s: SpeciesRecord, n: number): Map<string, string> {
  const out = new Map<string, string>();
  // Older pages also have facts and stories, and copying those counts too.
  const extra = [...s.funFacts, ...(s.template === 2 ? [] : s.stories.map((x) => x.text))].map((x, i): [string, string] => [`older section ${i + 1}`, x]);
  for (const [key, text] of [...Object.entries(texts(s)), ...extra]) {
    const w = normalised(s, text);
    for (let i = 0; i + n <= w.length; i++) out.set(w.slice(i, i + n).join(" "), key);
  }
  return out;
}

export interface Sheet {
  problems: string[];
  facts: Map<string, { text: string; sources: string[] }>;
  sources: Map<string, string>;
  photos: string[][];
  complete: boolean;
}

const FACT_IDS = ["id.common", "id.scientific", "id.synonyms", "id.classification", "id.gbif", "id.inat", "id.duplicates", "why.search",
  "ident.cap", "ident.underside", "ident.stem", "ident.flesh", "ident.print", "ident.smell", "where.habitat", "where.season", "where.range",
  "safe.label", "safe.effects", "know.1", "know.2", "only.here", "name.meaning"];
const LOOKALIKE_IDS = ["name", "danger", "shared", "diff1", "diff2", "misleads", "page"];
/** Rows where a mistake can hurt someone: two sources from two different publishers. */
const TWO_SOURCES = /^(safe\.(label|effects)|la\d\.(danger|diff1|diff2))$/;
const NO_SOURCE_NEEDED = /^(id\.duplicates|why\.search|la\d\.page)$/;

/** "Not applicable: a truffle has no cap". Never on a line where a mistake can hurt someone. */
const NOT_APPLICABLE = /^(not applicable|n\/?a\b)/i;
const WITH_REASON = /^not applicable: \S+ \S+/i;
/** The label a sheet's safe.label line starts with, followed by a full stop, a colon or nothing. */
const sheetLabel = (s: Sheet) => s.facts.get("safe.label")?.text.match(/^(edible-with-caution|edible|inedible|psychoactive|toxic|deadly|unknown)(?=[.:]|$)/i)?.[1].toLowerCase();
/** Milk, or a colour change when damaged: a cut photo shows it, or a photo of the bruised surface when the stain is on the outside. Whether the inside alone needs a cut photo is for the reviewer. */
const NEEDS_CUT = /\b(milk|milky|latex|sap|stain\w*|bruis\w*|discolou?r\w*|(?:turn|change)\w*\b[^.]{0,60}\b(?:cut|touched|handled|damaged|pressed|rubbed|scratched|air))\b/i;
/** Milk, or a change inside: only a cut mushroom shows it. */
const INSIDE = /\b(milk|milky|latex|sap|juice|flesh|inside|cut|sliced|broken|air)\b/i;
const colors = (text: string) => (text.toLowerCase().match(/\b(black|blue|brown|red|pink|yellow|green|orange|purple|violet|gr[ae]y|rust)/g) ?? []).map((c) => c.replace("grey", "gray"));
/** A caption that says which outer part was bruised, and into which color: "Pores bruised black". */
const showsBruise = (text: string) => /\b(caps?|gills?|pores?|stems?|spines?|teeth|ridges|skin|surface|edges?|base)\b/i.test(text) && /\b(bruised|stained|touched|handled|rubbed|pressed|scratched|damaged)\b/i.test(text) && colors(text).length > 0 && !/\b(no|not|never|without|none|isn't|doesn't|didn't)\b/i.test(text);
/** Milk or staining tells the two apart, and no photo shows it: there is no cut photo, and none of the captions names the same bruise on the outside. */
const unseen = (difference: string, captions: string[]) => NEEDS_CUT.test(difference) && (INSIDE.test(difference) || !captions.some((c) => showsBruise(c) && (!colors(difference).length || colors(c).some((x) => colors(difference).includes(x)))));
const OR_BRUISED = "When the stain shows on the outside, a photo of the bruised surface will do, if its caption says what was bruised and which color it turned";
const withoutNames = (text: string, names: string[]) => names.filter(Boolean).reduce((t, n) => t.replaceAll(n, "").replaceAll(n.toLowerCase(), ""), text);
/** The parts a species can lack, with their line on the sheet and the photo that goes with them. */
const PARTS: { key: string; line: string; view?: string; glance?: "underside" | "sporePrint" }[] = [
  { key: "identification.cap", line: "ident.cap", view: "cap" },
  { key: "identification.gills", line: "ident.underside", view: "underside", glance: "underside" },
  { key: "identification.stem", line: "ident.stem", view: "stem" },
  { key: "identification.flesh", line: "ident.flesh" },
  { key: "identification.sporePrint", line: "ident.print", glance: "sporePrint" },
  { key: "identification.odor", line: "ident.smell" },
];
const absent = (sheet: Sheet | null) => PARTS.filter((p) => WITH_REASON.test(sheet?.facts.get(p.line)?.text ?? ""));

const cells = (line: string) => line.trim().replace(/^\||\|$/g, "").split("|").map((c) => c.trim());

export function parseSheet(md: string): Sheet {
  const problems: string[] = [];
  const facts: Sheet["facts"] = new Map();
  const sources: Sheet["sources"] = new Map();
  const photos: string[][] = [];
  let section = "";
  for (const line of md.split("\n")) {
    const heading = line.match(/^##+ (.+)/);
    if (heading) section = heading[1].trim().toLowerCase();
    if (!line.trim().startsWith("|") || /^\|[\s:|-]+\|$/.test(line.trim())) continue;
    const c = cells(line);
    if (/^S\d+$/.test(c[0]) && section === "sources") {
      const url = c.find((x) => /^https:\/\//.test(x));
      if (!url) problems.push(`source ${c[0]} has no https link`);
      else sources.set(c[0], url);
      if (c.length < 5 || c.some((x) => !x)) problems.push(`source ${c[0]} has an empty cell`);
      if (url && NOT_A_SOURCE.test(new URL(url).hostname + ".")) problems.push(`source ${c[0]} (${hostOf(url)}) does not count as a source`);
    } else if (section === "facts" && /^(id|why|ident|where|safe|know|only|story|name|la\d)\.\w+$/.test(c[0])) {
      facts.set(c[0], { text: c[1] ?? "", sources: (c[2] ?? "").match(/S\d+/g) ?? [] });
    } else if (section === "photos" && /^(full|cap|underside|stem|cut|habitat)$/.test(c[0])) photos.push(c);
  }
  const complete = /^Status:\s*complete\s*$/im.test(md);
  if (!complete) problems.push("the sheet's status is not \"complete\"");
  const las = [...new Set([...facts.keys()].filter((k) => /^la\d/.test(k)).map((k) => k.slice(0, 3)))];
  if (las.length < 2) problems.push("the sheet needs at least two look-alikes");
  for (const id of [...FACT_IDS, ...las.flatMap((l) => LOOKALIKE_IDS.map((x) => `${l}.${x}`))]) {
    const f = facts.get(id);
    if (!f || !f.text) { problems.push(`${id} is empty`); continue; }
    if (/not found|^\?|tbd|todo/i.test(f.text)) { problems.push(`${id} is not filled in`); continue; }
    if (NOT_APPLICABLE.test(f.text)) {
      if (TWO_SOURCES.test(id) || /^la\d\.(name|shared|misleads)$/.test(id)) problems.push(`${id} can't be "not applicable": say what the sources report. Without a rating, the label is unknown`);
      else if (!WITH_REASON.test(f.text)) problems.push(`${id} needs a reason: "Not applicable: a truffle has no cap"`);
      continue;
    }
    if (NO_SOURCE_NEEDED.test(id) || (id === "only.here" && /^Photo:/.test(f.text))) continue;
    if (f.sources.length === 0) problems.push(`${id} has no source`);
    for (const sid of f.sources) if (!sources.has(sid)) problems.push(`${id} names ${sid}, which is not in the source list`);
    const hosts = new Set(f.sources.filter((x) => sources.has(x)).map((x) => hostOf(sources.get(x)!)));
    if (TWO_SOURCES.test(id) && hosts.size < 2) problems.push(`${id} needs two sources from different publishers`);
  }
  const sheet: Sheet = { problems, facts, sources, photos, complete };
  if (facts.get("safe.label")?.text && !sheetLabel(sheet)) problems.push("safe.label must start with one label and a full stop: edible, edible-with-caution, inedible, psychoactive, toxic, deadly or unknown");
  const gone = absent(sheet).map((p) => p.view);
  for (const v of PHOTO.views) if (!gone.includes(v) && !photos.some((p) => p[0] === v)) problems.push(`the sheet has no ${v} photo`);
  const names = [facts.get("id.common")?.text ?? "", ...las.map((l) => facts.get(`${l}.name`)?.text ?? "")].flatMap((n) => n.split(/\s*[(),]\s*/));
  const bruised = photos.flatMap((p) => p[7]?.match(/\bBruised: [^.]+/i) ?? []);
  const cut = las.flatMap((l) => [`${l}.diff1`, `${l}.diff2`]).find((id) => unseen(withoutNames(facts.get(id)?.text ?? "", names), bruised));
  if (cut && !photos.some((p) => p[0] === "cut")) problems.push(`the sheet has no cut photo, and ${cut} tells the two apart by milk or staining. ${OR_BRUISED}`);
  for (const p of photos) {
    if (p.length < 9 || p.some((x) => !x)) problems.push(`the ${p[0]} photo row has an empty cell`);
    if (!/^yes$/i.test(p[8] ?? "")) problems.push(`the ${p[0]} photo is not marked as whole in frame: no mushroom may be cut off by the edge`);
    const [long, short] = (p[5] ?? "").split(/\s*x\s*/i).map(Number).sort((a, b) => b - a);
    const min = p[0] === "full" ? PHOTO.main : PHOTO.other;
    if (!(long >= min.long && short >= min.short)) problems.push(`the ${p[0]} photo is ${p[5]}, smaller than ${min.long} x ${min.short}`);
    if (!LICENCES.test(p[4] ?? "")) problems.push(`the ${p[0]} photo's licence (${p[4]}) does not allow our use`);
  }
  return sheet;
}

/**
 * How crisp the sharpest part of a photo is, at 1600 px. A blurred background doesn't count against it.
 * The picture is cut into 36 tiles. The score is the edge contrast of the third-sharpest tile.
 */
export async function sharpness(file: string): Promise<number> {
  const { data, info } = await sharp(file).rotate().resize({ width: 1600, height: 1600, fit: "inside" }).greyscale().raw().toBuffer({ resolveWithObject: true });
  const { width: w, height: h, channels: ch } = info;
  const tiles: number[] = [];
  for (let ty = 0; ty < 6; ty++) for (let tx = 0; tx < 6; tx++) {
    let sum = 0, sq = 0, n = 0;
    for (let y = Math.max(1, Math.floor((ty * h) / 6)); y < Math.min(h - 1, ((ty + 1) * h) / 6); y++)
      for (let x = Math.max(1, Math.floor((tx * w) / 6)); x < Math.min(w - 1, ((tx + 1) * w) / 6); x++) {
        const i = (y * w + x) * ch;
        const e = 4 * data[i] - data[i - ch] - data[i + ch] - data[i - w * ch] - data[i + w * ch];
        sum += e; sq += e * e; n++;
      }
    tiles.push(sq / n - (sum / n) ** 2);
  }
  return Math.round(tiles.sort((a, b) => b - a)[2]);
}

export async function checkPhotos(s: SpeciesRecord, root = ROOT, others: SpeciesRecord[] = allSpecies, sheet: Sheet | null = null): Promise<string[]> {
  const out: string[] = [];
  if (s.images[0]?.view !== "full") out.push("the first photo must be the full view");
  const gone = absent(sheet).map((p) => p.view);
  for (const v of PHOTO.views) if (!gone.includes(v) && !s.images.some((i) => i.view === v)) out.push(`no ${v} photo`);
  const names = [s.commonName, ...s.lookAlikes.map((l) => l.name.replace(/\s*\(.*/, ""))];
  // "Both have ..." is what they share, not what tells them apart.
  const differences = s.lookAlikes.flatMap((l) => sentences(`${l.distinction} ${l.opening ?? ""}`)).filter((x) => !/\b(both|neither|either)\b/i.test(x));
  if (differences.some((x) => unseen(withoutNames(x, names), s.images.map((i) => i.note ?? ""))) && !s.images.some((i) => i.view === "cut")) out.push(`no cut photo, and milk or staining tells this species from a look-alike. ${OR_BRUISED}`);
  const seen = new Set<string>();
  for (const [n, img] of s.images.entries()) {
    const at = `photo ${img.filename}`;
    if (!img.view) out.push(`${at} has no view`);
    else if (seen.has(img.view)) out.push(`${at} repeats the ${img.view} view`);
    seen.add(img.view ?? "");
    if (!img.author.trim() || /unknown|anonymous/i.test(img.author)) out.push(`${at} has no named author`);
    if (!LICENCES.test(img.license)) out.push(`${at} has a licence we can't use (${img.license})`);
    if (!/^https:\/\//.test(img.licenseUrl) || !/^https:\/\//.test(img.sourceUrl)) out.push(`${at} needs a licence link and a source link`);
    if (words(img.alt) < 6) out.push(`${at} needs a fuller image description`);
    if (!img.note || words(img.note) > 20) out.push(`${at} needs a caption of 20 words or fewer`);
    const file = path.join(root, "public/images/species", s.slug, img.filename);
    if (!existsSync(file)) { out.push(`${at} is missing`); continue; }
    const m = await sharp(file).metadata();
    const long = Math.max(m.width ?? 0, m.height ?? 0), short = Math.min(m.width ?? 0, m.height ?? 0);
    const min = n === 0 ? PHOTO.main : PHOTO.other;
    if (long < min.long || short < min.short) out.push(`${at} is ${m.width} x ${m.height}, smaller than ${min.long} x ${min.short}`);
    const kb = Math.round(statSync(file).size / 1024);
    if (kb > PHOTO.maxKB) out.push(`${at} is ${kb} KB, over ${PHOTO.maxKB}`);
    const sh = await sharpness(file);
    if (sh < PHOTO.sharpness) out.push(`${at} is not sharp enough (${sh}, needs ${PHOTO.sharpness})`);
  }
  // The look-alike's half of each pair has to be as good as ours.
  for (const l of s.lookAlikes) {
    if (!l.slug || !l.pair) continue;
    const at = `pair photo ${l.slug}/${l.pair.file}`;
    const inRoot = path.join(root, "public/images/species", l.slug, l.pair.file);
    const file = existsSync(inRoot) ? inRoot : path.join(ROOT, "public/images/species", l.slug, l.pair.file);
    if (!others.find((o) => o.slug === l.slug)?.images.some((i) => i.filename === l.pair!.file) || !existsSync(file)) { out.push(`${at} is not on that species' page`); continue; }
    const m = await sharp(file).metadata();
    const long = Math.max(m.width ?? 0, m.height ?? 0), short = Math.min(m.width ?? 0, m.height ?? 0);
    if (long < PHOTO.other.long || short < PHOTO.other.short) out.push(`${at} is ${m.width} x ${m.height}, smaller than ${PHOTO.other.long} x ${PHOTO.other.short}`);
    const sh = await sharpness(file);
    if (sh < PHOTO.sharpness) out.push(`${at} is not sharp enough (${sh}, needs ${PHOTO.sharpness})`);
  }
  return out;
}

/** The smaller sheet for an "X vs Y" page. */
const PAIR_IDS = ["pair.slug", "pair.search", "pair.pages", "pair.danger", "pair.sentence", "pair.opening", "pair.shared", "diff1.a", "diff1.b", "diff2.a", "diff2.b",
  "pair.misleads", "photo.part", "photo.feature", "photo.has", "photo.lacks"];
const PAIR_NO_SOURCE = /^(pair\.(slug|search|pages|sentence)|photo\.\w+)$/;

export function parsePairSheet(md: string): string[] {
  const problems: string[] = [];
  const facts = new Map<string, { text: string; sources: string[] }>();
  const hosts = new Map<string, string>();
  const photos: string[][] = [];
  let section = "";
  for (const line of md.split("\n")) {
    const heading = line.match(/^##+ (.+)/);
    if (heading) section = heading[1].trim().toLowerCase();
    if (!line.trim().startsWith("|") || /^\|[\s:|-]+\|$/.test(line.trim())) continue;
    const c = cells(line);
    if (section === "facts" && /^(pair|diff\d|photo)\.\w+$/.test(c[0])) facts.set(c[0], { text: c[1] ?? "", sources: (c[2] ?? "").match(/S\d+/g) ?? [] });
    if (section === "photos" && /^[ab]$/.test(c[0])) photos.push(c);
    if (section === "sources" && /^S\d+$/.test(c[0])) {
      const url = c.find((x) => /^https:\/\//.test(x));
      if (!url) problems.push(`source ${c[0]} has no https link`);
      else if (NOT_A_SOURCE.test(new URL(url).hostname + ".")) problems.push(`source ${c[0]} (${hostOf(url)}) does not count as a source`);
      else hosts.set(c[0], hostOf(url));
    }
  }
  if (!/^Status:\s*complete\s*$/im.test(md)) problems.push("the sheet's status is not \"complete\"");
  for (const id of PAIR_IDS) {
    const f = facts.get(id);
    if (!f?.text) { problems.push(`${id} is empty`); continue; }
    if (/not found|^\?|tbd|todo/i.test(f.text)) problems.push(`${id} is not filled in`);
    if (PAIR_NO_SOURCE.test(id)) continue;
    const from = new Set(f.sources.map((x) => hosts.get(x)).filter(Boolean));
    if (f.sources.some((x) => !hosts.has(x))) problems.push(`${id} names a source that is not in the source list`);
    if (from.size < 2) problems.push(`${id} needs two sources from different publishers`);
  }
  const sentence = facts.get("pair.sentence")?.text ?? "";
  for (const [id, f] of facts) if (NOT_APPLICABLE.test(f.text) && /^(pair\.danger|diff\d\.\w)$/.test(id)) problems.push(`${id} can't be "not applicable"`);
  const danger = facts.get("pair.danger")?.text ?? "";
  if (sentence && ((/\bdeadly\b/i.test(danger) && !DANGER_WORD.deadly!.test(sentence)) || (/\btoxic\b/i.test(danger) && !DANGER_WORD.toxic!.test(sentence)))) problems.push("pair.sentence must say which mushroom is poisonous or deadly, before the differences");
  if (sentence && (words(sentence) < 14 || /\.\s+\S/.test(sentence))) problems.push("pair.sentence must be one sentence of at least 14 words, with two differences");
  for (const side of ["a", "b"]) if (photos.filter((p) => p[0] === side).length !== 1) problems.push(`the sheet needs exactly one photo for side ${side}`);
  if (new Set(photos.map((p) => p[1])).size > 1) problems.push("the two photos show different parts of the mushroom");
  for (const p of photos) {
    if (p.length < 11 || p.some((x) => !x)) problems.push(`photo ${p[0]} has an empty cell`);
    if (!/^yes$/i.test(p[10] ?? "")) problems.push(`photo ${p[0]} is not marked as whole in frame: no mushroom may be cut off by the edge`);
    const [long, short] = (p[6] ?? "").split(/\s*x\s*/i).map(Number).sort((x, y) => y - x);
    if (!(long >= PHOTO.other.long && short >= PHOTO.other.short)) problems.push(`photo ${p[0]} is ${p[6]}, smaller than ${PHOTO.other.long} x ${PHOTO.other.short}`);
    if (!(Number(p[7]) >= PHOTO.sharpness)) problems.push(`photo ${p[0]} is not sharp enough (${p[7]}, needs ${PHOTO.sharpness})`);
    if (!LICENCES.test(p[5] ?? "")) problems.push(`photo ${p[0]}'s licence (${p[5]}) does not allow our use`);
  }
  return problems;
}

export function checkText(s: SpeciesRecord, sheet: Sheet | null, sheetText: string, others: SpeciesRecord[]): string[] {
  const out: string[] = [];
  const t = texts(s);
  if (s.template !== 2) out.push("template is not set to 2");

  // A part the species doesn't have is left out, but only when the sheet says why.
  const gone = absent(sheet);
  for (const key of Object.keys(WORDS)) {
    const none = gone.find((p) => p.key === key);
    if (none && words(t[key])) out.push(`${key}: the fact sheet says this species has none, so leave it out`);
    if (!none && !words(t[key])) out.push(`${key} is missing`);
  }
  for (const [k, v] of Object.entries(s.glance ?? { glance: "" })) if (gone.some((p) => p.glance === k) ? v : !v || words(v) > 14) out.push(`glance.${k} must have 1 to 14 words, or be empty for a part the species doesn't have`);
  if (Object.keys(s.glance ?? {}).length !== 6) out.push("the at-a-glance table needs all six rows");
  if (s.funFacts.length || s.seoQueries.length) out.push("funFacts and seoQueries must be empty: the template has no such sections");
  if (s.stories.length > 3) out.push(`${s.stories.length} stories, needs none to three`);
  for (const x of s.stories) {
    const at = `story "${x.title}"`;
    if (!x.source || !/^https:\/\/[^/]+\/.*[^/]/.test(x.sourceUrl ?? "")) out.push(`${at} needs a link to the exact page that tells it`);
    else if (NOT_A_SOURCE.test(new URL(x.sourceUrl!).hostname + ".")) out.push(`${at} links to ${hostOf(x.sourceUrl!)}, which does not count as a source`);
    else if (sheet && !sheetText.includes(x.sourceUrl!)) out.push(`${at} is not on the fact sheet`);
  }
  if (!s.onlyHere) out.push("onlyHere is empty: name the fact, record or photo that only this page has, or don't build the page");
  else if (sheet && sheet.facts.get("only.here")?.text !== s.onlyHere) out.push("onlyHere is not the same as only.here on the fact sheet");

  // Look-alikes: they also become the comparison pages and the "how to tell apart" line in the app.
  const la = s.lookAlikes;
  if (la.length < 2 || la.length > 4) out.push(`${la.length} look-alikes, needs 2 to 4`);
  if (!la.some((l) => l.slug)) out.push("no look-alike links to one of our pages, so there is no comparison page");
  const rank = { deadly: 0, toxic: 1, other: 2 };
  la.forEach((l, i) => {
    const at = `look-alike ${l.name}`;
    if (!/^.+ \([A-Z][a-z]+ [a-z-]+.*\)$/.test(l.name)) out.push(`${at}: write it as "Common Name (Genus species)"`);
    if (!l.danger) out.push(`${at} has no danger rating`);
    if (i && l.danger && la[i - 1].danger && rank[l.danger] < rank[la[i - 1].danger!]) out.push(`${at} is more dangerous than the one above it: dangerous ones go first`);
    // The app shows only the text up to the first full stop, so that sentence must hold two differences by itself.
    const first = l.distinction.split(".")[0];
    if (words(first) < 14) out.push(`${at}: the first sentence is what scan results show. It needs both species and at least two differences`);
    const word = l.danger && DANGER_WORD[l.danger];
    if (word && !word.test(first.split(/\s+/).slice(0, 12).join(" "))) out.push(`${at}: the first sentence must start with the danger, "The ${l.danger === "deadly" ? "deadly" : "poisonous"} ${l.name.replace(/\s*\(.*/, "")} ...", then the differences`);
    if (!/\b(both|neither|either)\b/i.test(l.distinction.slice(first.length))) out.push(`${at}: say what the two share, or what can mislead ("Both ...")`);
    if (l.slug) {
      if (!l.opening) out.push(`${at} has no opening for the comparison page`);
      else if (l.opening === l.distinction) out.push(`${at}: the comparison opening must be written for the pair, not copied from the note`);
      if (!l.pair) out.push(`${at} has no matched photo pair`);
      else {
        if (!s.images.some((i) => i.view === l.pair!.view)) out.push(`${at}: the pair uses our ${l.pair.view} photo, which does not exist`);
        if (words(l.pair.shows) < 8 || words(l.pair.shows) > 30) out.push(`${at}: say in 8 to 30 words what the photo pair shows`);
      }
      const other = others.find((o) => o.slug === l.slug);
      if (!other) out.push(`${at} links to ${l.slug}, which does not exist`);
      else {
        if (!other.lookAlikes.some((x) => x.slug === s.slug)) out.push(`${at}: its own page does not list ${s.commonName} back`);
        if (["toxic", "deadly"].includes(other.edibility) && l.danger !== other.edibility) out.push(`${at} is ${other.edibility} on its own page but ${l.danger} here`);
      }
    }
  });

  if (s.edibility === "edible-with-caution" && !s.cautionLine) out.push("edible-with-caution needs a cautionLine: who or what the caution is about, in this species' own words");
  const label = sheet && sheetLabel(sheet);
  if (label && label !== s.edibility) out.push(`the page is labelled ${s.edibility}, but the fact sheet says ${label}`);
  // Every look-alike keeps the danger the approved sheet gives it, also when it has no page of its own.
  if (sheet) {
    const latin = (n: string) => n.match(/\(([A-Z][a-z]+ [a-z-]+)/)?.[1] ?? n;
    const listed = [...sheet.facts].filter(([id]) => /^la\d\.name$/.test(id)).map(([id, f]) => ({ name: f.text, danger: sheet.facts.get(id.replace("name", "danger"))?.text.match(/^(deadly|toxic|other)\b/i)?.[1].toLowerCase() }));
    for (const x of listed) {
      if (!x.danger) out.push(`fact sheet: the danger of ${x.name} must start with deadly, toxic or other`);
      const on = la.find((l) => x.name.includes(latin(l.name)));
      if (!on && x.danger !== "other") out.push(`${x.name} is ${x.danger} on the fact sheet, but it is not among the page's look-alikes`);
      if (on && x.danger && on.danger !== x.danger) out.push(`look-alike ${on.name} is ${x.danger} on the fact sheet but ${on.danger} on the page`);
    }
    for (const l of la) if (!listed.some((x) => x.name.includes(latin(l.name)))) out.push(`look-alike ${l.name} is not on the fact sheet`);
  }
  // The danger has to be where people read first: the opening summary and the search description.
  const search = searchDescription(s);
  if (search.length > 160) out.push(`the search description has ${search.length} characters, so its end can be cut off. Write searchText, 160 at most, with the warning and the dangerous look-alikes`);
  for (const [where, text] of [["summary", s.summary], ["the search description", search]]) {
    // "The poisonous Woolly Milk Cap" says nothing about this species.
    const own = [" look-alikes?", ...la.map((l) => ` ${l.name.replace(/\s*\(.*/, "")}`)].reduce((x, n) => x.replace(new RegExp(`(deadly|toxic|poisonous)${n}`, "gi"), ""), text);
    if (OWN_DANGER[s.edibility] && !OWN_DANGER[s.edibility]!.test(own)) out.push(`${where} does not give the warning for a species labelled ${s.edibility}`);
    if (s.cautionLine && !text.toLowerCase().includes(s.cautionLine.toLowerCase())) out.push(`${where} does not have the caution line, word for word: "${s.cautionLine}"`);
    for (const l of la) {
      const word = l.danger && DANGER_WORD[l.danger], n = l.name.replace(/\s*\(.*/, "");
      const at = sentences(text).filter((x) => x.includes(n));
      if (word && at.length && !at.some((x) => word.test(x))) out.push(`${where} names ${n} without saying that it is ${l.danger === "deadly" ? "deadly" : "poisonous"}, in the same sentence`);
    }
    const missing = la.filter((l) => l.danger === "deadly" || l.danger === "toxic").map((l) => l.name.replace(/\s*\(.*/, "")).filter((n) => !text.includes(n));
    if (missing.length) out.push(`${where} does not name the dangerous look-alike ${missing.join(", ")}`);
  }

  for (const [key, text] of Object.entries(t)) {
    for (const [re, why] of BANNED) { const m = text.match(re); if (m) out.push(`${key}: "${m[0]}" (${why})`); }
  }

  // Sources
  const src = new Map((s.sources ?? []).map((x) => [x.id, x]));
  if (src.size < 4) out.push(`${src.size} sources, needs at least 4`);
  for (const x of src.values()) {
    if (!/^https:\/\//.test(x.url)) out.push(`source ${x.id} has no https link`);
    else if (NOT_A_SOURCE.test(new URL(x.url).hostname + ".")) out.push(`source ${x.id} (${hostOf(x.url)}) does not count as a source`);
  }
  const used = new Set<string>();
  for (const key of Object.keys(t)) {
    const ids = s.cites?.[key] ?? [];
    ids.forEach((i) => used.add(i));
    if (ids.length === 0 && !key.startsWith("stories.")) out.push(`${key} has no source`);
    for (const i of ids) if (!src.has(i)) out.push(`${key} names ${i}, which is not in the source list`);
    const hosts = new Set(ids.filter((i) => /^https:\/\//.test(src.get(i)?.url ?? "")).map((i) => hostOf(src.get(i)!.url)));
    if (/^(edibilityNote|lookAlikes\.)/.test(key) && hosts.size < 2) out.push(`${key} needs sources from two different publishers`);
  }
  for (const id of src.keys()) if (!used.has(id)) out.push(`source ${id} is listed but not used`);

  // Nothing on the page that is not on the fact sheet
  if (!sheet) out.push(`no fact sheet at data/fact-sheets/${s.slug}.md`);
  else {
    out.push(...sheet.problems.map((p) => `fact sheet: ${p}`));
    for (const x of src.values()) if (sheet.sources.get(x.id) !== x.url) out.push(`source ${x.id} is not the same on the fact sheet`);
    // How a photo was identified is a safety line, so it is the sheet's own text, not a shorter version.
    for (const i of s.images) if (i.identified && !sheetText.includes(i.identified)) out.push(`photo ${i.filename}: how it was identified is not on the fact sheet, word for word`);
    const numbers = new Set(sheetText.match(/\d+(?:\.\d+)?/g) ?? []);
    for (const [key, text] of [...Object.entries(t), ...Object.entries(s.glance ?? {}).map(([k, v]) => [`glance.${k}`, v])]) {
      for (const n of text.match(/\d+(?:\.\d+)?/g) ?? []) if (!numbers.has(n)) out.push(`${key}: the number ${n} is not on the fact sheet`);
    }
  }

  // Copied or near-copied text
  const mine = runs(s, SHARED_RUN);
  for (const o of others) {
    if (o.slug === s.slug) continue;
    const theirs = runs(o, SHARED_RUN);
    for (const [run, key] of mine) if (theirs.has(run)) { out.push(`${key} shares "${run}" with ${o.slug}`); break; }
  }

  return out;
}

type MapEntry = { approved: boolean; renderingApproved: boolean; gbifKey: number; basemapVersion: string; projection: string; imageSha256?: string };

/**
 * Is the map drawn for this species, with sightings on it, and on land? Dots near a coast spill into the sea: up to
 * 37 percent on good maps. Maps drawn at the wrong scale have 45 percent or more.
 * A look at the picture can't tell whose dots they are, or whether they moved. So `curated-repair.py --map` stores a
 * fingerprint of the picture when it draws it from GBIF for the page's key, and any other picture is refused.
 */
export async function checkMap(s: SpeciesRecord, file = path.join(ROOT, "public/images/species", s.slug, "distribution-map.png"),
  entry = (mapManifest as Record<string, MapEntry>)[s.slug]): Promise<string[]> {
  const out: string[] = [];
  if (!entry) out.push("map: not in data/maps/map-manifest.json, so the page shows none");
  else {
    if (!entry.approved || !entry.renderingApproved) out.push("map: not approved, so the page shows none. Look at it, then approve it");
    if (entry.gbifKey !== s.gbifKey) out.push(`map: drawn for GBIF key ${entry.gbifKey}, but the page has ${s.gbifKey}`);
    if (entry.basemapVersion !== "world-equirectangular-v1" || entry.projection !== "equirectangular") out.push("map: other base map or projection than the page accepts");
  }
  if (!existsSync(file)) return [...out, "map: the picture is missing"];
  const sha = createHash("sha256").update(readFileSync(file)).digest("hex");
  const redraw = `Draw it with: python3 scripts/curated-repair.py --map ${s.slug}`;
  if (entry && !entry.imageSha256) out.push(`map: no fingerprint, so nothing shows that it was drawn from GBIF for this mushroom. ${redraw}`);
  else if (entry && entry.imageSha256 !== sha) out.push(`map: not the picture that was drawn from GBIF for key ${entry.gbifKey}. The dots were moved, or it is another mushroom's map. ${redraw}`);
  const twin = Object.entries(mapManifest as Record<string, MapEntry>).find(([slug, e]) => slug !== s.slug && e.imageSha256 === sha);
  if (twin) out.push(`map: the same picture as ${twin[0]}`);
  const read = (f: string) => sharp(f).removeAlpha().toColourspace("srgb").raw().toBuffer({ resolveWithObject: true });
  const [map, base] = await Promise.all([read(file), read(path.join(ROOT, "public/images/species/_basemap.png"))]);
  if (map.info.width !== base.info.width || map.info.height !== base.info.height) return [...out, `map: ${map.info.width} x ${map.info.height}, needs ${base.info.width} x ${base.info.height}. It is cut off or resized`];
  let dots = 0, sea = 0, changed = 0;
  for (let i = 0; i < map.data.length; i += 3) {
    const off = Math.max(...[0, 1, 2].map((c) => Math.abs(map.data[i + c] - base.data[i + c])));
    if (off <= 40) continue;
    changed++;
    if (map.data[i] > map.data[i + 2] + 40) { dots++; if (base.data[i] <= 30) sea++; }
  }
  if (changed - dots > 1000) out.push("map: drawn on another base map");
  if (dots < 40) out.push("map: blank, no sightings on it");
  else if (sea / dots > 0.41) out.push(`map: ${Math.round((100 * sea) / dots)} percent of the dots are in the sea, so it is drawn at the wrong scale`);
  return out;
}

export async function checkSpecies(s: SpeciesRecord): Promise<string[]> {
  const file = path.join(ROOT, "data/fact-sheets", `${s.slug}.md`);
  const md = existsSync(file) ? readFileSync(file, "utf8") : "";
  const sheet = md ? parseSheet(md) : null;
  return [...checkText(s, sheet, md, allSpecies), ...(await checkPhotos(s, ROOT, allSpecies, sheet)), ...(await checkMap(s))];
}

async function main() {
  const args = process.argv.slice(2);
  if (args[0] === "--sheet" || args[0] === "--pair") {
    if (!args[1] || !existsSync(args[1])) { console.error("Give the path of a fact sheet"); process.exit(2); }
    const md = readFileSync(args[1], "utf8");
    const problems = args[0] === "--pair" ? parsePairSheet(md) : parseSheet(md).problems;
    problems.forEach((p) => console.log(`  FAIL ${p}`));
    console.log(problems.length ? `Fact sheet rejected: ${problems.length} problems` : "Fact sheet complete");
    process.exit(problems.length ? 1 : 0);
  }
  if (args[0] === "--measure") {
    for (const f of args.slice(1)) {
      const m = await sharp(f).metadata();
      console.log(`${m.width} x ${m.height}, ${Math.round(statSync(f).size / 1024)} KB, sharpness ${await sharpness(f)}  ${f}`);
    }
    return;
  }
  if (args[0] === "--maps") {
    let bad = 0;
    for (const s of allSpecies) { const p = await checkMap(s); if (p.length) { bad++; console.log(`${s.slug}: ${p.join("; ")}`); } }
    console.log(`${bad} of ${allSpecies.length} maps have a problem`);
    return;
  }
  if (args[0] === "--report") {
    const queue = allSpecies.filter((s) => s.template !== 2);
    const total = queue.length;
    const counts = new Map<string, number>();
    await Promise.all([0, 1, 2, 3].map(async () => {
      for (let s = queue.pop(); s; s = queue.pop()) {
        const p = await checkPhotos(s);
        const add = (k: string, yes: boolean) => yes && counts.set(k, (counts.get(k) ?? 0) + 1);
        add("lacks at least one required view, or its photos are not marked with one", p.some((x) => /^no \w+ photo$/.test(x)));
        add("has a photo that is too small", p.some((x) => x.includes("smaller than")));
        add("has a photo that is not sharp enough", p.some((x) => x.includes("not sharp enough")));
        add("has a photo without a named author", p.some((x) => x.includes("no named author")));
        add("has a story without a link to its source", s.stories.some((x) => !x.sourceUrl));
        add("uses wording the template bans", Object.values(texts(s)).some((x) => BANNED.slice(0, 6).some(([re]) => re.test(x))));
        add("has no look-alike with its own page", !s.lookAlikes.some((l) => l.slug));
      }
    }));
    console.log(`${total} pages written before the template:`);
    for (const [k, n] of [...counts].sort((a, b) => b[1] - a[1])) console.log(`  ${n} ${k}`);
    return;
  }

  const slug = args[0];
  if (slug && !allSpecies.some((s) => s.slug === slug)) { console.error(`No species called ${slug} in data/species/index.ts`); process.exit(2); }
  let failed = 0;
  const notes: string[] = [];
  const due = allSpecies.filter((x) => (slug ? x.slug === slug : x.template === 2 || !oldSlugs.includes(x.slug)));
  if (due.length === 0) console.log("No new species pages to check");
  for (const s of due) {
    const problems = await checkSpecies(s);
    if (problems.length) failed++;
    const t = texts(s);
    const usual = [...Object.entries(WORDS), ...s.lookAlikes.map((_, i): [string, [number, number]] => [`lookAlikes.${i}`, LOOKALIKE_WORDS])];
    for (const [k, [min, max]] of usual) if (t[k] && (words(t[k]) < min || words(t[k]) > max)) notes.push(`${s.slug}: ${k} has ${words(t[k])} words, usually ${min} to ${max}. Fine if nothing is padded or missing`);
    console.log(`${problems.length ? "REJECTED" : "PASS"} ${s.slug}`);
    problems.forEach((p) => console.log(`  FAIL ${p}`));
  }
  notes.forEach((n) => console.log(`  NOTE ${n}`));
  process.exit(failed ? 1 : 0);
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) main();
