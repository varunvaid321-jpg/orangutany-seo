import type { SpeciesRecord } from "@/lib/types";

export type Shape = "gills" | "pores" | "bracket" | "teeth" | "coral" | "puffball" | "cup-morel" | "jelly" | "other";
export type Habitat = "wood" | "ground";
export type Season = "spring" | "summer" | "autumn" | "winter";

export const SHAPE_LABEL: Record<Shape, string> = {
  gills: "Cap with gills", pores: "Cap with pores (boletes)", bracket: "Bracket or shelf", teeth: "Teeth or spines",
  coral: "Coral or club", puffball: "Puffball or round", "cup-morel": "Cup, morel or sponge", jelly: "Jelly", other: "Other",
};

const has = (t: string | undefined, re: RegExp) => !!t && re.test(t);

/** Fruit-body shape, derived from taxonomy and the identification text in our record. */
export function shapeOf(s: SpeciesRecord): Shape {
  const { order, family, genus } = s.taxonomy;
  const gills = s.identification.gills ?? "";
  const stem = s.identification.stem ?? "";
  const txt = `${s.commonName} ${s.summary}`;
  if (/Tremellales|Auriculariales|Dacrymycetales/.test(order) || has(txt, /\bjelly fungus\b/i)) return "jelly";
  if (/Phallales/.test(order) || /Phallus|Mutinus|Clathrus/.test(genus)) return "other"; // stinkhorns
  if (/Lycoperdaceae|Sclerodermataceae|Tuberaceae/.test(family) || /Calvatia|Lycoperdon|Scleroderma|Pisolithus|Tuber/.test(genus)) return "puffball";
  if (/Pezizales/.test(order) || /Morchella|Verpa|Gyromitra|Chlorociboria/.test(genus)) return "cup-morel";
  if (/Craterellus|Daldinia/.test(genus)) return "other"; // trumpets, cramp balls
  if (/Hericium|Hydnum|Hydnellum|Sarcodon/.test(genus) || has(gills, /^(no gills|none)[^.]*\b(teeth|spines)/i)) return "teeth";
  if (/Ramaria|Clavulina|Clavaria|Artomyces|Sparassis|Cordyceps|Ophiocordyceps|Xylaria|Podostroma/.test(genus) || has(txt, /\bcoral\b/i)) return "coral";
  const noGills = has(gills, /^\s*(no (true )?gills|none|absent)/i);
  const noStem = has(stem, /^\s*(absent|none|no stem|no true stem)/i);
  if (noGills && has(gills, /pore/i)) return noStem ? "bracket" : (/Boletales/.test(order) ? "pores" : "bracket");
  if (noGills) return noStem ? "bracket" : "other";
  return "gills";
}

/** Wood and/or ground, from the habitat text. */
export function habitatsOf(s: SpeciesRecord): Habitat[] {
  const h = s.habitat.toLowerCase();
  const out: Habitat[] = [];
  if (/\b(dead|decaying|rotting|fallen) (wood|logs?|trees?|branches|hardwood|conifer)|\blogs?\b|\bstumps?\b|\btrunks?\b|\bon wood\b|\bwood chips?\b|\bmulch\b|\bon (living )?trees\b|\bon (dead|dying|living|standing|weakened)?\s*(and dying )?(hardwoods?|conifers?|birch|beech|oaks?|trees)\b/.test(h)) out.push("wood");
  if (/\bground\b|\bsoil\b|\bgrass|\blawns?\b|\bmeadows?\b|\bpastures?\b|\blitter\b|\bduff\b|\bmoss\b|\bsand|\bfields?\b|\b(under|beneath|near|with) (oaks?|beech|pines?|conifers?|hardwoods?|trees|birch|spruce|firs?|hemlock|eucalyptus|chestnut|hazel|poplars?|aspens?)|mycorrhizal|underground|forest floor/.test(h)) out.push("ground");
  return out;
}

const MONTH_SEASON: [RegExp, Season][] = [
  [/\b(march|april|may)\b/, "spring"], [/\b(june|july|august)\b/, "summer"],
  [/\b(september|october|november)\b/, "autumn"], [/\b(december|january|february)\b/, "winter"],
];

/** Seasons named in the season text (months and season words). */
export function seasonsOf(s: SpeciesRecord): Season[] {
  const t = s.season.toLowerCase();
  if (/year-round|all year|any time of year|throughout the year/.test(t)) return ["spring", "summer", "autumn", "winter"];
  const out = new Set<Season>();
  if (/\bspring\b/.test(t)) out.add("spring");
  if (/\bsummer\b/.test(t)) out.add("summer");
  if (/\b(autumn|fall)\b/.test(t)) out.add("autumn");
  if (/\bwinter\b/.test(t)) out.add("winter");
  for (const [re, se] of MONTH_SEASON) if (re.test(t)) out.add(se);
  return [...out];
}
