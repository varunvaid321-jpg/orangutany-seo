import { allSpecies, getSpeciesBySlug } from "@/data/species";
import type { SpeciesRecord } from "@/lib/types";

type LookAlike = SpeciesRecord["lookAlikes"][number];

/**
 * Poisonous or possibly poisonous look-alikes that our pages name but that have no page of their own.
 * A whole genus is listed when it has dangerous kinds that are hard to tell apart.
 * scripts/test-poison-box.ts fails when a new look-alike without a page has not been sorted.
 */
const poisonousWithoutPage = [
  "Conocybe",
  "Cortinarius",
  "Entoloma",
  "Inocybe",
  "Amanita bisporigera",
  "Amanita Egg",
  "Amanita ocreata",
  "Amanita smithiana",
  "Clitocybe rivulosa",
  "Discina gigas",
  "Green-capped Amanita",
  "Gymnopilus aeruginosus",
  "Hapalopilus rutilans",
  "Hypomyces chrysospermus",
  "Lactarius pubescens",
  "Lactarius turpis",
  "Leratiomyces ceres",
  "Leucoagaricus leucothites",
  "Leucocoprinus cretaceus",
  "Leucocoprinus leucothites",
  "Omphalotus nidiformis",
  "Panaeolina foenisecii",
  "Panaeolus foenisecii",
  "Pholiota squarrosa",
  "Pleurocybella porrigens",
  "Pluteus cyanopus",
  "Ramaria formosa",
  "Rubroboletus legaliae",
  "Russula nobilis",
  "Russula silvicola",
  "Scleroderma areolatum",
  "Stropharia aeruginosa",
  "Tapinella atrotomentosa",
  "Trichoderma cornu-damae",
  "Tricholoma auratum",
  "Tricholoma sulphureum",
  "Turbinellus floccosus",
];

const isPoisonous = (s?: SpeciesRecord) => s?.edibility === "deadly" || s?.edibility === "toxic";

/** Does the text hold this name as whole words? Capitals and punctuation do not matter. */
const holds = (text: string, name: string) => {
  const words = (x: string) => ` ${x.toLowerCase().replace(/[^a-z]+/g, " ").trim()} `;
  return words(text).includes(words(name));
};

/** Our page on a look-alike: by its link, or by the Latin name when the link is missing. */
export const pageOf = (l: Pick<LookAlike, "name" | "slug">) =>
  (l.slug && getSpeciesBySlug(l.slug)) || allSpecies.find((s) => holds(l.name, s.scientificName));

/** Is a look-alike without a page of its own on the list above? */
export const isListedAsPoisonous = (name: string) => poisonousWithoutPage.some((p) => holds(name, p));

/** Poisonous mushrooms that get mixed up with this one, deadly ones first. Looks both ways. */
export function poisonousLookAlikes(species: SpeciesRecord): { name: string; deadly: boolean }[] {
  const found = new Map<string, { name: string; deadly: boolean }>();
  const add = (s: SpeciesRecord) => found.set(s.slug, { name: s.commonName, deadly: s.edibility === "deadly" });
  for (const l of species.lookAlikes) {
    const page = pageOf(l);
    if (page) {
      if (isPoisonous(page)) add(page);
    } else if (isListedAsPoisonous(l.name)) {
      found.set(l.name, { name: l.name.replace(/\s*\(.*\)$/, ""), deadly: false });
    }
  }
  for (const other of allSpecies) {
    if (isPoisonous(other) && other.lookAlikes.some((l) => pageOf(l)?.slug === species.slug)) add(other);
  }
  return [...found.values()].sort((a, b) => Number(b.deadly) - Number(a.deadly));
}

/** Not labelled toxic, but can make people ill: Common Ink Cap (with alcohol), Magpie Inkcap and Clouded Funnel. */
export const canMakePeopleIll = (species: SpeciesRecord) =>
  ["coprinopsis-atramentaria", "coprinus-picaceus", "clitocybe-nebularis"].includes(species.slug);

/** Should a page show the emergency numbers because its mushroom gets mixed up with a poisonous one? */
export const hasPoisonousLookAlike = (species: SpeciesRecord) => poisonousLookAlikes(species).length > 0;
