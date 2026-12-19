import type { SpeciesRecord } from "@/lib/types";

export const MONTHS = ["january","february","march","april","may","june","july","august","september","october","november","december"] as const;
export type MonthSlug = (typeof MONTHS)[number];
export const monthLabel = (m: MonthSlug) => m[0].toUpperCase() + m.slice(1);

const IDX: Record<string, number> = Object.fromEntries(MONTHS.map((m, i) => [m, i]));
const SEASON: Record<string, number[]> = { spring: [2, 3, 4], summer: [5, 6, 7], autumn: [8, 9, 10], fall: [8, 9, 10], winter: [11, 0, 1] };
const MON = "(january|february|march|april|may|june|july|august|september|october|november|december)";

function range(a: number, b: number) {
  const out: number[] = [];
  for (let i = a; ; i = (i + 1) % 12) { out.push(i); if (i === b) break; }
  return out;
}

/** Fill one-month holes (e.g. "as early as July" + "September-November"). */
function fillGaps(set: Set<number>) {
  for (let i = 0; i < 12; i++) if (!set.has(i) && set.has((i + 11) % 12) && set.has((i + 1) % 12) && set.size < 11) set.add(i);
  return set;
}

/**
 * Northern Hemisphere fruiting months from a species' season text.
 * Only the first sentence-group before any Southern Hemisphere mention is used,
 * so "March through May in Australia" does not leak into autumn species.
 */
export function monthsOf(s: SpeciesRecord): Set<number> {
  let t = s.season.toLowerCase();
  t = t.split(/[.;]\s+/).filter((c) => !/southern hemisphere|australia|new zealand|south america|south africa|chile|argentina/.test(c)).join(". ");
  const out = new Set<number>();
  if (/year[- ]round|all year|any time of (the )?year|throughout the year/.test(t)) return new Set(range(0, 11));
  const rx = new RegExp(`${MON}\\s*(?:to|through|until|into|-|–|—)\\s*(?:early |mid-?|late )?${MON}`, "g");
  let m: RegExpExecArray | null;
  while ((m = rx.exec(t))) range(IDX[m[1]], IDX[m[2]]).forEach((i) => out.add(i));
  for (const [name, i] of Object.entries(IDX)) if (new RegExp(`\\b${name}\\b`).test(t)) out.add(i);
  if (out.size) return fillGaps(out);
  const srx = /(spring|summer|autumn|fall|winter)\s*(?:to|through|until|into|-|–|—)\s*(?:early |mid-?|late )?(spring|summer|autumn|fall|winter)/g;
  while ((m = srx.exec(t))) range(SEASON[m[1]][0], SEASON[m[2]][2]).forEach((i) => out.add(i));
  if (!out.size) for (const [w, ms] of Object.entries(SEASON)) if (new RegExp(`\\b${w}\\b`).test(t)) ms.forEach((i) => out.add(i));
  return out;
}
