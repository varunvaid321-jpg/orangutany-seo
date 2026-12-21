import Link from "next/link";
import type { SpeciesRecord } from "@/lib/types";
import { getCardImage } from "@/lib/card-image";
import { getSpeciesBySlug } from "@/data/species";
import { SafetyMark } from "@/components/species/safety-mark";
import { getComparisonBySlug } from "@/lib/comparisons";

/** Photo card used by library pages (genus, season, region). */
export function SpeciesCard({ s, detail }: { s: SpeciesRecord; detail?: React.ReactNode }) {
  const img = getCardImage(s);
  const la = s.lookAlikes.find((x) => x.slug && getSpeciesBySlug(x.slug) && getComparisonBySlug([s.slug, x.slug].sort().join("-vs-")));
  return (
    <li className="flex flex-col overflow-hidden rounded-xl border border-border bg-card">
      <Link href={`/mushrooms/${s.slug}`} className="relative block">
        {img && <img src={img.src} alt={img.alt} className="aspect-[3/2] w-full object-contain bg-black/40" loading="lazy" />}
        <SafetyMark edibility={s.lookalikeWarning ? "edible-with-caution" : s.edibility} label={s.lookalikeWarning ? "Deadly look-alike" : undefined} />
      </Link>
      <div className="flex flex-1 flex-col gap-1.5 p-4">
        <Link href={`/mushrooms/${s.slug}`} className="font-[family-name:var(--font-heading)] text-lg font-semibold text-foreground hover:text-primary">
          {s.commonName}
        </Link>
        <p className="text-sm italic text-muted-foreground">{s.scientificName}</p>
        {detail ?? <p className="text-sm text-foreground/80">{s.summary.split(/(?<=\.)\s/)[0]}</p>}
        <div className="mt-auto flex flex-wrap gap-x-4 pt-2 text-sm">
          <Link href={`/mushrooms/${s.slug}`} className="font-semibold text-primary hover:underline">Species page</Link>
          {la && (
            <Link href={`/compare/${[s.slug, la.slug!].sort().join("-vs-")}`} className="font-semibold text-primary hover:underline">
              Compare look-alike
            </Link>
          )}
        </div>
      </div>
    </li>
  );
}

export const EDIBILITY_ORDER: Record<SpeciesRecord["edibility"], number> = { deadly: 0, toxic: 1, "edible-with-caution": 2, inedible: 3, edible: 4 };
