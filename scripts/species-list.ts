/**
 * The list of mushrooms that have a page, and the check that keeps out a second page for one of them.
 *
 *   npm run species:list                      print the list
 *   npm run species:find -- "Lepista nuda"    is there a page under this name, or an older or other name for it?
 *   npm run species:update                    needs the network: write docs/SPECIES-LIST.md again, after looking up names for new pages
 *   npx tsx scripts/species-list.ts --check   part of `npm run check`: fails on a stale list or a duplicate
 *
 * Page names come from data/species. Older scientific names and other English names come from iNaturalist and are
 * kept in data/species/species-names.json, so the check needs no network.
 */
import { existsSync, readFileSync, writeFileSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { allSpecies } from "../data/species";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const LIST = path.join(ROOT, "docs/SPECIES-LIST.md");
const NAMES = path.join(ROOT, "data/species/species-names.json");
const CLASHES = path.join(ROOT, "data/species/known-name-clashes.json");

export interface Names { inatId: number | null; scientific: string[]; common: string[] }
export interface Page { slug: string; commonName: string; scientificName: string }
/** Two pages that may share one name, and why. */
export interface Allowed { pages: [string, string]; name: string; why: string }
export interface Clash { pages: [string, string]; name: string; kind: "scientific" | "common" }

/** Lower case, without accents, punctuation, author ranks or a leading "The". */
export const plain = (n: string) =>
  n.normalize("NFD").replace(/\p{M}/gu, "").toLowerCase().replace(/['’`.]/g, "").replace(/[^a-z0-9]+/g, " ")
    .trim().replace(/^the /, "").replace(/ (var|f|subsp|ssp) /g, " ");

/** "Wine Cap / King Stropharia" is two names. */
export const commonNames = (p: Page) => p.commonName.split("/").map((x) => x.trim()).filter(Boolean);

/** Every name shared by two pages, or by a page and the older names of another. */
export function findClashes(pages: Page[], names: Record<string, Names>): Clash[] {
  const out: Clash[] = [];
  for (const kind of ["scientific", "common"] as const) {
    const owners = new Map<string, Map<string, string>>();
    for (const p of pages) {
      const own = kind === "common" ? commonNames(p)
        : [p.scientificName, p.slug.replace("-", " "), ...(names[p.slug]?.scientific ?? [])];
      for (const n of own) {
        const key = plain(n);
        if (!owners.has(key)) owners.set(key, new Map());
        if (!owners.get(key)!.has(p.slug)) owners.get(key)!.set(p.slug, n);
      }
    }
    for (const who of owners.values()) {
      const all = [...who.keys()].sort();
      all.forEach((a, i) => all.slice(i + 1).forEach((b) => out.push({ pages: [a, b], name: who.get(a)!, kind })));
    }
  }
  return out;
}

export function check(pages: Page[], names: Record<string, Names>, allowed: Allowed[], list: string): string[] {
  const problems: string[] = [];
  const slugs = pages.map((p) => p.slug);
  for (const s of new Set(slugs.filter((x, i) => slugs.indexOf(x) !== i))) problems.push(`${s} is in data/species/index.ts twice`);
  for (const p of pages) if (!names[p.slug]) problems.push(`${p.slug}: its older names haven't been looked up. Run: npm run species:update`);
  for (const c of findClashes(pages, names)) {
    const ok = allowed.some((a) => a.why && plain(a.name) === plain(c.name) && [...a.pages].sort().join() === c.pages.join());
    if (!ok) problems.push(`${c.pages.join(" and ")} share the ${c.kind} name "${c.name}". If the mushroom already has a page, improve that one instead`);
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

Names in the last two columns come from iNaturalist and can be incomplete, or used for more than one mushroom.
They are for finding duplicates, not for text on a page.

${pages.length} pages.

| Page | Common name | Scientific name | Other scientific names | Other English names |
| --- | --- | --- | --- | --- |
${rows.join("\n")}
`;
}

/** Pages under this name, pages that share its last word (a species that moved to another genus keeps it), and pages whose text has it. */
export function find(query: string, pages: Page[], names: Record<string, Names>): { found: string[]; similar: string[]; mentioned: string[] } {
  const q = plain(query);
  const found: string[] = [], similar: string[] = [], mentioned: string[] = [];
  if (!q) return { found, similar, mentioned };
  const last = q.split(" ").at(-1)!;
  const short = q.replace(/^(\w)\w+ (?=\w+$)/, "$1 "); // page texts also write "G. autumnalis"
  for (const p of pages) {
    const sci = [p.scientificName, p.slug.replace("-", " "), ...(names[p.slug]?.scientific ?? [])];
    const all = [...commonNames(p), ...sci, ...(names[p.slug]?.common ?? [])];
    const line = `/mushrooms/${p.slug}  ${p.commonName} (${p.scientificName})`;
    if (all.some((n) => plain(n) === q)) found.push(line);
    else if (all.some((n) => ` ${plain(n)} `.includes(` ${q} `)) || sci.some((n) => plain(n).split(" ")[1] === last)) similar.push(line);
    else if ([q, short].some((x) => ` ${plain(JSON.stringify(p))} `.includes(` ${x} `))) mentioned.push(line);
  }
  return { found, similar, mentioned };
}

interface Taxon { id: number; name: string; matched_term?: string; names?: { name: string; locale: string }[] }

/** Exact matches only, and only when a single record fits: otherwise a page would get another mushroom's names. */
export function pick(results: Taxon[], scientificName: string): Names | null {
  const sci = (t: Taxon) => [t.name, ...(t.names ?? []).filter((n) => n.locale === "sci").map((n) => n.name.replace(/\s*\[.*\]/, ""))];
  const same = (n?: string) => plain(n ?? "") === plain(scientificName);
  const older = results.filter((t) => same(t.matched_term) || sci(t).some(same));
  const hit = results.find((t) => same(t.name)) ?? (older.length === 1 ? older[0] : undefined);
  if (!hit) return null;
  const once = (x: string[]) => [...new Map(x.map((n) => [plain(n), n.trim()])).values()].filter((n) => plain(n)).sort((a, b) => a.localeCompare(b, "en"));
  return { inatId: hit.id, scientific: once(sci(hit)), common: once((hit.names ?? []).filter((n) => n.locale === "en").map((n) => n.name)) };
}

async function lookUp(p: Page): Promise<Names | null> {
  const url = `https://api.inaturalist.org/v1/taxa?q=${encodeURIComponent(p.scientificName)}&rank=species,complex,variety&all_names=true&per_page=30`;
  const res = await fetch(url, { signal: AbortSignal.timeout(20000) });
  if (!res.ok) throw new Error(`iNaturalist answered ${res.status} for ${p.scientificName}`);
  return pick(((await res.json()) as { results: Taxon[] }).results, p.scientificName);
}

const readJson = <T,>(file: string, empty: T): T => (existsSync(file) ? JSON.parse(readFileSync(file, "utf8")) : empty);

async function update(pages: Page[], names: Record<string, Names>) {
  const failed: string[] = [];
  for (const slug of Object.keys(names)) if (!pages.some((p) => p.slug === slug)) delete names[slug];
  for (const p of pages.filter((x) => !names[x.slug])) {
    try {
      const got = await lookUp(p);
      if (got) names[p.slug] = got;
      else failed.push(`${p.slug}: iNaturalist has no single match for ${p.scientificName}. Check the spelling, or look it up and add its names to data/species/species-names.json by hand with "inatId": null`);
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
    const { found, similar, mentioned } = find(q, allSpecies, names);
    console.log(found.length ? `We have a page for "${q}":\n  ${found.join("\n  ")}` : `No page for "${q}".`);
    if (similar.length) console.log(`Similar names, check that they are other mushrooms:\n  ${similar.join("\n  ")}`);
    if (mentioned.length) console.log(`Named in the text of these pages, as a look-alike or an older name:\n  ${mentioned.join("\n  ")}`);
    return;
  }
  if (mode !== "--check" && mode !== "--update") { console.error("Use --print, --find NAME, --update or --check"); process.exit(2); }
  const problems = mode === "--update" ? await update(allSpecies, names) : [];
  problems.push(...check(allSpecies, names, allowed, readFileSync(LIST, "utf8")).filter((p) => !problems.some((x) => x.split(":")[0] === p.split(":")[0])));
  if (problems.length) { console.error(problems.join("\n")); process.exit(1); }
  console.log(`Species list is current: ${allSpecies.length} pages, no duplicates (${allowed.length} known shared names)`);
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) main();
