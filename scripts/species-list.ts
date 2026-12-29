/**
 * The list of mushrooms that have a page, and the check that keeps out a second page for one of them.
 *
 *   npm run species:list                      print the list
 *   npm run species:find -- "Lepista nuda"    is there a page under this name, or an older or other name for it?
 *   npm run species:update                    needs the network: write docs/SPECIES-LIST.md again, after looking up names for new pages
 *   npx tsx scripts/species-list.ts --check   part of `npm run check`: fails on a stale list or a duplicate
 *
 * Page names come from data/species. Older scientific names come from GBIF and iNaturalist, other English names
 * from iNaturalist. They are kept in data/species/species-names.json, so the check needs no network.
 */
import { existsSync, readFileSync, writeFileSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { allSpecies } from "../data/species";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const LIST = path.join(ROOT, "docs/SPECIES-LIST.md");
const NAMES = path.join(ROOT, "data/species/species-names.json");
const CLASHES = path.join(ROOT, "data/species/known-name-clashes.json");

/** An id is null when that database has no single match for the name. */
export interface Names { inatId: number | null; gbifKey: number | null; scientific: string[]; common: string[] }
export interface Page { slug: string; commonName: string; scientificName: string }
/** Two pages that may share one name, and why. */
export interface Allowed { pages: [string, string]; name: string; why: string }
export interface Clash { pages: [string, string]; name: string; kind: "scientific" | "common" | "record" | "possible" }

/** Lower case, without accents, punctuation, author ranks or a leading "The". */
export const plain = (n: string) =>
  n.normalize("NFD").replace(/\p{M}/gu, "").toLowerCase().replace(/['’`.]/g, "").replace(/[^a-z0-9]+/g, " ")
    .trim().replace(/^the /, "").replace(/ (var|f|subsp|ssp) /g, " ");

/** A species keeps the last word of its name when it moves to another genus, give or take its ending: rivulosa, rivulosus. */
export const lastWord = (n: string) => (plain(n).split(" ")[1] ?? "").replace(/(us|um|a|is|e)$/, "");

/** "Wine Cap / King Stropharia" is two names. */
export const commonNames = (p: Page) => p.commonName.split("/").map((x) => x.trim()).filter(Boolean);

/**
 * Two pages for one mushroom: the same record in GBIF or iNaturalist, a shared common name, or one page's own
 * scientific name among the older names of the other.
 * "possible": sources may disagree on whether the two are one mushroom. They share an older name that has the last
 * word of one page's own name: GBIF puts Clitocybe rivulosa under the Ivory Funnel, iNaturalist under Collybia
 * rivulosa. Any other shared older name is fine: early botanists often gave one name, such as Agaricus aureus, to
 * several mushrooms.
 */
export function findClashes(pages: Page[], names: Record<string, Names>): Clash[] {
  const out: Clash[] = [];
  const seen = new Set<string>();
  const add = (a: string, b: string, name: string, kind: Clash["kind"]) => {
    const pair = [a, b].sort() as [string, string];
    const id = `${pair.join()} ${plain(name)}`;
    if (a !== b && !seen.has(id)) { seen.add(id); out.push({ pages: pair, name, kind }); }
  };
  const compare = (kind: Clash["kind"], own: (p: Page) => string[], all: (p: Page) => string[]) => {
    const owners = new Map<string, string[]>();
    for (const p of pages) for (const n of new Set(all(p).map(plain))) owners.set(n, [...(owners.get(n) ?? []), p.slug]);
    for (const p of pages) for (const n of own(p)) for (const other of owners.get(plain(n)) ?? []) add(p.slug, other, n, kind);
  };
  const current = (p: Page) => [p.scientificName, p.slug.replace("-", " ")];
  compare("scientific", current, (p) => [...current(p), ...(names[p.slug]?.scientific ?? [])]);
  compare("common", commonNames, commonNames);
  const record = (p: Page) => [`GBIF ${names[p.slug]?.gbifKey ?? `none ${p.slug}`}`, `iNaturalist ${names[p.slug]?.inatId ?? `none ${p.slug}`}`];
  compare("record", record, record);
  const older = (p: Page) => names[p.slug]?.scientific ?? [];
  const ownWord = new Set(pages.flatMap((p) => current(p).map((n) => `${p.slug} ${lastWord(n)}`)));
  const sharers = new Map<string, string[]>();
  for (const p of pages) for (const n of new Set(older(p).map(plain))) sharers.set(n, [...(sharers.get(n) ?? []), p.slug]);
  for (const p of pages) for (const n of older(p)) if (ownWord.has(`${p.slug} ${lastWord(n)}`))
    for (const other of sharers.get(plain(n)) ?? []) add(p.slug, other, n, "possible");
  return out;
}

export function check(pages: Page[], names: Record<string, Names>, allowed: Allowed[], list: string): string[] {
  const problems: string[] = [];
  const slugs = pages.map((p) => p.slug);
  for (const s of new Set(slugs.filter((x, i) => slugs.indexOf(x) !== i))) problems.push(`${s} is in data/species/index.ts twice`);
  for (const p of pages) if (!names[p.slug]) problems.push(`${p.slug}: its older names haven't been looked up. Run: npm run species:update`);
  for (const c of findClashes(pages, names)) {
    const ok = allowed.some((a) => a.why && plain(a.name) === plain(c.name) && [...a.pages].sort().join() === c.pages.join());
    if (!ok && c.kind === "possible") problems.push(`${c.pages.join(" and ")} may be one mushroom: sources put the older name "${c.name}" under both. Stop here until it is settled. If they are different, add the pair to data/species/known-name-clashes.json with the reason`);
    else if (!ok) problems.push(`${c.pages.join(" and ")} share the ${c.kind === "record" ? "record" : `${c.kind} name`} "${c.name}". If the mushroom already has a page, improve that one instead`);
  }
  if (!problems.length && list !== render(pages, names)) problems.push("docs/SPECIES-LIST.md is out of date. Run: npm run species:update");
  return problems;
}

export function render(pages: Page[], names: Record<string, Names>): string {
  const cell = (x: string[]) => x.join(", ").replaceAll("|", "\\|");
  const rows = [...pages].sort((a, b) => a.slug.localeCompare(b.slug, "en")).map((p) => {
    const n = names[p.slug] ?? { scientific: [], common: [] };
    const older = n.scientific.filter((x) => plain(x) !== plain(p.scientificName));
    const other = n.common.filter((x) => !commonNames(p).some((c) => plain(c) === plain(x)));
    return `| /mushrooms/${p.slug} | ${cell(commonNames(p))} | ${p.scientificName} | ${cell(older)} | ${cell(other)} |`;
  });
  return `# Mushrooms that have a page

Written by \`npm run species:update\`. Don't edit it by hand: \`npm run check\` fails when it is out of date.
To look for one mushroom: \`npm run species:find -- "name"\`.

Names in the last two columns come from GBIF and iNaturalist. They can be incomplete, or used for more than one mushroom.
They are for finding duplicates, not for text on a page.

${pages.length} pages.

| Page | Common name | Scientific name | Other scientific names | Other English names |
| --- | --- | --- | --- | --- |
${rows.join("\n")}
`;
}

/** Pages under this name, pages that may be the same mushroom under another genus name, pages with a similar name, and pages whose text has it. */
export function find(query: string, pages: Page[], names: Record<string, Names>): { found: string[]; possible: string[]; similar: string[]; mentioned: string[] } {
  const q = plain(query);
  const found: string[] = [], possible: string[] = [], similar: string[] = [], mentioned: string[] = [];
  if (!q) return { found, possible, similar, mentioned };
  const last = lastWord(q);
  const short = q.replace(/^(\w)\w+ (?=\w+$)/, "$1 "); // page texts also write "G. autumnalis"
  for (const p of pages) {
    const sci = [p.scientificName, p.slug.replace("-", " "), ...(names[p.slug]?.scientific ?? [])];
    const all = [...commonNames(p), ...sci, ...(names[p.slug]?.common ?? [])];
    const line = `/mushrooms/${p.slug}  ${p.commonName} (${p.scientificName})`;
    if (all.some((n) => plain(n) === q)) found.push(line);
    else if (last && sci.some((n) => lastWord(n) === last)) possible.push(line);
    else if (all.some((n) => ` ${plain(n)} `.includes(` ${q} `))) similar.push(line);
    else if ([q, short].some((x) => ` ${plain(JSON.stringify(p))} `.includes(` ${x} `))) mentioned.push(line);
  }
  return { found, possible, similar, mentioned };
}

/** Each name once, in order. */
const once = (x: string[]) =>
  [...new Map(x.map((n) => [plain(n), n.trim()])).values()].filter((n) => plain(n)).sort((a, b) => a.localeCompare(b, "en"));

interface Taxon { id: number; name: string; matched_term?: string; names?: { name: string; locale: string }[] }

/** Exact matches only, and only when a single record fits: otherwise a page would get another mushroom's names. */
export function pick(results: Taxon[], scientificName: string): Omit<Names, "gbifKey"> | null {
  const sci = (t: Taxon) => [t.name, ...(t.names ?? []).filter((n) => n.locale === "sci").map((n) => n.name.replace(/\s*\[.*\]/, ""))];
  const same = (n?: string) => plain(n ?? "") === plain(scientificName);
  const older = results.filter((t) => same(t.matched_term) || sci(t).some(same));
  const hit = results.find((t) => same(t.name)) ?? (older.length === 1 ? older[0] : undefined);
  if (!hit) return null;
  return { inatId: hit.id, scientific: once(sci(hit)), common: once((hit.names ?? []).filter((n) => n.locale === "en").map((n) => n.name)) };
}

async function getJson<T>(url: string): Promise<T> {
  const res = await fetch(url, { signal: AbortSignal.timeout(20000) });
  if (!res.ok) throw new Error(`${new URL(url).hostname} answered ${res.status}`);
  return (await res.json()) as T;
}

interface GbifMatch { usageKey?: number; acceptedUsageKey?: number; species?: string; matchType: string; rank?: string }
interface GbifName { canonicalName?: string; rank: string }

/** The accepted name and its species-level synonyms. Varieties and forms are left out: they never get their own page. */
export function gbifNames(match: GbifMatch, synonyms: GbifName[]): Pick<Names, "gbifKey" | "scientific"> | null {
  const gbifKey = match.acceptedUsageKey ?? match.usageKey;
  if (match.matchType !== "EXACT" || match.rank !== "SPECIES" || !gbifKey) return null;
  return { gbifKey, scientific: once([match.species ?? "", ...synonyms.filter((s) => s.rank === "SPECIES").map((s) => s.canonicalName ?? "")]) };
}

async function lookUp(p: Page): Promise<Names | null> {
  const name = encodeURIComponent(p.scientificName);
  const inat = pick((await getJson<{ results: Taxon[] }>(`https://api.inaturalist.org/v1/taxa?q=${name}&rank=species,complex,variety&all_names=true&per_page=30`)).results, p.scientificName);
  const match = await getJson<GbifMatch>(`https://api.gbif.org/v1/species/match?name=${name}&kingdom=Fungi&strict=true`);
  const key = match.acceptedUsageKey ?? match.usageKey;
  const synonyms: GbifName[] = [];
  for (let end = !key; !end; ) {
    const page = await getJson<{ results: GbifName[]; endOfRecords: boolean }>(`https://api.gbif.org/v1/species/${key}/synonyms?limit=300&offset=${synonyms.length}`);
    synonyms.push(...page.results);
    end = page.endOfRecords || !page.results.length;
  }
  const gbif = gbifNames(match, synonyms);
  if (!inat && !gbif) return null;
  return {
    inatId: inat?.inatId ?? null, gbifKey: gbif?.gbifKey ?? null,
    scientific: once([...(gbif?.scientific ?? []), ...(inat?.scientific ?? [])]), common: inat?.common ?? [],
  };
}

const readJson = <T,>(file: string, empty: T): T => (existsSync(file) ? JSON.parse(readFileSync(file, "utf8")) : empty);

async function update(pages: Page[], names: Record<string, Names>) {
  const failed: string[] = [];
  for (const slug of Object.keys(names)) if (!pages.some((p) => p.slug === slug)) delete names[slug];
  for (const p of pages.filter((x) => names[x.slug]?.gbifKey === undefined)) {
    try {
      const got = await lookUp(p);
      if (got) names[p.slug] = got;
      else failed.push(`${p.slug}: GBIF and iNaturalist have no single match for ${p.scientificName}. Check the spelling, or look it up and add its names to data/species/species-names.json by hand, with null for both ids`);
    } catch (e) { failed.push(`${p.slug}: ${(e as Error).message}`); }
    await new Promise((r) => setTimeout(r, 1000)); // iNaturalist asks for about one request a second
  }
  const sorted = Object.fromEntries(Object.entries(names).sort(([a], [b]) => a.localeCompare(b, "en")));
  writeFileSync(NAMES, `${JSON.stringify(sorted, null, 1)}\n`);
  writeFileSync(LIST, render(pages, names));
  return failed;
}

async function main() {
  const [mode, ...rest] = process.argv.slice(2);
  const names = readJson<Record<string, Names>>(NAMES, {});
  const allowed = readJson<Allowed[]>(CLASHES, []);
  if (mode === "--print") return void process.stdout.write(render(allSpecies, names));
  if (mode === "--find") {
    const q = rest.join(" ");
    if (!plain(q)) { console.error('Give a name: npm run species:find -- "Lepista nuda"'); process.exit(2); }
    const { found, possible, similar, mentioned } = find(q, allSpecies, names);
    console.log(found.length ? `We have a page for "${q}":\n  ${found.join("\n  ")}` : possible.length ? `No page is called "${q}", but there may be one for the same mushroom.` : `No page for "${q}".`);
    if (possible.length && !found.length) console.log(`POSSIBLE DUPLICATE, don't start a page yet. These have the same last word in their name or an older one. Sources can disagree on whether they are one mushroom, so look it up in GBIF and iNaturalist first:\n  ${possible.join("\n  ")}`);
    if (similar.length) console.log(`Similar names, not compared:\n  ${similar.join("\n  ")}`);
    if (mentioned.length) console.log(`Named in the text of these pages, as a look-alike or an older name:\n  ${mentioned.join("\n  ")}`);
    if (found.length || possible.length) process.exitCode = 1; // a script that starts a page stops here
    return;
  }
  if (mode !== "--check" && mode !== "--update") { console.error("Use --print, --find NAME, --update or --check"); process.exit(2); }
  const problems = mode === "--update" ? await update(allSpecies, names) : [];
  problems.push(...check(allSpecies, names, allowed, readFileSync(LIST, "utf8")).filter((p) => !problems.some((x) => x.split(":")[0] === p.split(":")[0])));
  if (problems.length) { console.error(problems.join("\n")); process.exit(1); }
  console.log(`Species list is current: ${allSpecies.length} pages, no duplicates (${allowed.length} known shared names)`);
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) main();
