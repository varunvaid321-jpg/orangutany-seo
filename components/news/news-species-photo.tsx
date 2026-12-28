import type { ReactNode } from "react";
import { getSpeciesBySlug } from "@/data/species";
import { SafetyMark, markFor } from "@/components/species/safety-mark";
import { NewsImg } from "./news-img";

/**
 * A look-alike photo in a news article: whole photo, label below it (never on it), then caption and credit.
 * The label is the one of the comparison pages and comes only from our species record, never typed in an article.
 * Leave `species` out when the photo is not about telling species apart, or the species has no reviewed record.
 * `aspect` is the box around the photo: set it for upright photos, so the mushroom is not shown small between empty bands.
 */
export function NewsSpeciesPhoto({ src, alt, species, aspect = "aspect-[4/3]", children }: { src: string; alt: string; species?: string; aspect?: string; children: ReactNode }) {
  const s = species ? getSpeciesBySlug(species) : undefined;
  if (species && !s) throw new Error(`NewsSpeciesPhoto: no species record "${species}"`);
  return (
    <figure className="min-w-0">
      <div className="overflow-hidden rounded-lg border border-border/40">
        <NewsImg src={src} alt={alt} className={`block ${aspect} h-auto w-full bg-black/40 object-contain`} />
        {s && <SafetyMark {...markFor(s)} />}
      </div>
      <figcaption className="mt-2 text-xs text-muted-foreground">{children}</figcaption>
    </figure>
  );
}
