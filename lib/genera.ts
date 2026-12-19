import { allSpecies } from "@/data/species";
import type { SpeciesRecord } from "@/lib/types";

export const genusSlug = (g: string) => g.toLowerCase();

/** Genera with at least `min` species in the guide, largest first. */
export function generaWith(min = 3): { genus: string; species: SpeciesRecord[] }[] {
  const m = new Map<string, SpeciesRecord[]>();
  for (const s of allSpecies) m.set(s.taxonomy.genus, [...(m.get(s.taxonomy.genus) ?? []), s]);
  return [...m.entries()].filter(([, v]) => v.length >= min).map(([genus, species]) => ({ genus, species })).sort((a, b) => b.species.length - a.species.length);
}

/** Hand-checked notes for genera where shared features matter for safety. Only add verified, general field features. */
export const GENUS_NOTES: Record<string, { intro: string; features: string[]; warning: string }> = {
  Amanita: {
    intro: "The genus behind most fatal mushroom poisonings worldwide, including the Death Cap and Destroying Angels, and also the Fly Agaric and the edible Caesar's Mushroom.",
    features: [
      "A cup-like sac (volva) or ring of scales at the base of the stem, often buried: dig the whole mushroom out to see it.",
      "A ring (skirt) on the stem in many species, though it can fall off.",
      "White or pale gills that do not touch the stem, and a white spore print.",
      "Patches or warts on the cap in many species, which rain can wash away.",
    ],
    warning: "No feature, photo or scan makes an Amanita safe to eat. Several deadly species look like edible ones.",
  },
};
