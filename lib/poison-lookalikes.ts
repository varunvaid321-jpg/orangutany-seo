import { allSpecies, getSpeciesBySlug } from "@/data/species";
import type { SpeciesRecord } from "@/lib/types";

type LookAlike = SpeciesRecord["lookAlikes"][number];

/** Poisonous look-alikes that our pages name but that have no page of their own. Matched against the look-alike's name. */
const poisonousWithoutPage = [
  "Amanita ocreata",
  "Amanita smithiana",
  "Green-capped Amanita species",
  "Amanita Egg",
  "Clitocybe rivulosa",
  "Conocybe species",
  "Cortinarius species",
  "Entoloma species",
  "Inocybe",
  "Omphalotus nidiformis",
  "Pleurocybella porrigens",
  "Ramaria formosa",
  "Turbinellus floccosus",
];

const isPoisonous = (s?: SpeciesRecord) => s?.edibility === "deadly" || s?.edibility === "toxic";

/** Our page on a look-alike: by its link, or by the Latin name when the link is missing. */
const pageOf = (l: LookAlike) => (l.slug && getSpeciesBySlug(l.slug)) || allSpecies.find((s) => l.name.includes(s.scientificName));

/** Should a page show the emergency numbers because its mushroom gets mixed up with a poisonous one? Looks both ways. */
export function hasPoisonousLookAlike(species: SpeciesRecord): boolean {
  return (
    species.lookAlikes.some((l) => isPoisonous(pageOf(l)) || poisonousWithoutPage.some((name) => l.name.includes(name))) ||
    allSpecies.some((other) => isPoisonous(other) && other.lookAlikes.some((l) => pageOf(l)?.slug === species.slug))
  );
}
