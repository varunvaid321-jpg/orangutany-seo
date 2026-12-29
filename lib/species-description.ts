import { fullWarning, shareWarning } from "@/components/species/edibility-badge";
import { fitDescription, leadSentence } from "@/lib/meta-text";
import type { SpeciesRecord } from "@/lib/types";

/** Short common name for titles/H2s — uses part before "/" for multi-name species */
export function titleName(commonName: string): string {
  return commonName.includes("/") ? commonName.split("/")[0].trim() : commonName;
}

const lookAlikeName = (l: { name: string }) => titleName(l.name.replace(/\s*\(.*\)\s*$/, ""));

function rating(species: SpeciesRecord): string {
  return species.lookalikeWarning ? "Has a deadly look-alike."
    : species.deadlyLookalikes ? fullWarning(species)!
    : species.edibility === "deadly" ? "Deadly."
    : species.edibility === "toxic" ? "Toxic — not safe to eat."
    : species.edibility === "psychoactive" ? "Psychoactive. Not safe to eat."
    : species.edibility === "edible-with-caution" ? "Edible with caution."
    : species.edibility === "edible" ? "Edible."
    : species.edibility === "unknown" ? "Edibility unknown."
    : "Not edible.";
}

/**
 * The description search engines show. Template pages put the warning and every dangerous look-alike first, because
 * the end can be cut off, and never call a species edible there. Older pages start with the species' lead sentence.
 */
export function searchDescription(species: SpeciesRecord): string {
  if (species.searchText) return species.searchText;
  const short = titleName(species.commonName);
  if (species.template === 2) {
    const named = (danger: string, word: string) => {
      const names = species.lookAlikes.filter((l) => l.danger === danger).map(lookAlikeName);
      return names.length ? `${word} look-alike${names.length > 1 ? "s" : ""}: ${names.join(", ")}.` : "";
    };
    const warning = [
      `${short}.`,
      species.edibility === "edible" ? "" : species.edibility === "toxic" && !species.deadlyLookalikes ? "Toxic: not safe to eat." : shareWarning(species) ?? rating(species),
      named("deadly", "Deadly"), named("toxic", "Poisonous"),
    ];
    return fitDescription(warning, [leadSentence(species.summary, 159 - warning.filter(Boolean).join(" ").length, 30)]);
  }
  const lead = leadSentence(species.summary, 110) || `How to identify ${short} (${species.scientificName}).`;
  const names = (species.lookAlikes ?? []).map(lookAlikeName);
  return fitDescription(
    [lead, rating(species)],
    [names.length >= 2 ? `Look-alikes: ${names[0]} and ${names[1]}.` : "", names.length ? `Look-alike: ${names[0]}.` : ""].filter(
      (x, i, arr) => x && !(i === 1 && arr[0]),
    ),
  );
}
