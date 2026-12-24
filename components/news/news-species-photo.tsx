import type { ReactNode } from "react";
import { getSpeciesBySlug } from "@/data/species";
import { SafetyMark } from "@/components/species/safety-mark";
import { NewsImg } from "./news-img";

/**
 * A look-alike photo in a news article: whole photo, label below it (never on it), then caption and credit.
 * The label is the one of the comparison pages and comes only from our species record, never typed in an article.
 * Leave `species` out when the photo is not about telling species apart, or the species has no reviewed record.
 */
export function NewsSpeciesPhoto({ src, alt, species, children }: { src: string; alt: string; species?: string; children: ReactNode }) {
  const s = species ? getSpeciesBySlug(species) : undefined;
  if (species && !s) throw new Error(`NewsSpeciesPhoto: no species record "${species}"`);
  return (
    <figure className="min-w-0">
      <div className="overflow-hidden rounded-lg border border-border/40">
        <NewsImg src={src} alt={alt} className="block aspect-[4/3] h-auto w-full bg-black/40 object-contain" />
        {s && <SafetyMark edibility={s.lookalikeWarning ? "edible-with-caution" : s.edibility} label={s.lookalikeWarning ? "Deadly look-alike" : undefined} />}
      </div>
      <figcaption className="mt-2 text-xs text-muted-foreground">{children}</figcaption>
    </figure>
  );
}
