import type { Metadata } from "next";
import Link from "next/link";
import { generaWith, genusSlug } from "@/lib/genera";
import { getCardImage } from "@/lib/card-image";
import { TryAndUpgrade } from "@/components/conversion/try-and-upgrade";

export const metadata: Metadata = {
  title: "Mushroom Genera: Browse Amanita, Psilocybe, Boletus and More",
  description: "Browse wild mushrooms by genus, with photos, edibility marks and look-alike comparisons for every species in our guide.",
  alternates: { canonical: "/mushrooms/genus" },
};

export default function GeneraIndex() {
  const gs = generaWith(3);
  return (
    <article className="mx-auto max-w-6xl px-6 py-8">
      <h1 className="font-[family-name:var(--font-heading)] text-3xl font-bold text-foreground">Browse mushrooms by genus</h1>
      <p className="mt-3 max-w-3xl text-base text-foreground/80">A genus groups closely related species. Learning the main genera is one of the fastest ways to narrow down an identification.</p>
      <ul className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {gs.map((g) => {
          const img = getCardImage(g.species[0]);
          return (
            <li key={g.genus} className="overflow-hidden rounded-xl border border-border bg-card">
              <Link href={`/mushrooms/genus/${genusSlug(g.genus)}`} className="block hover:opacity-90">
                {img && <img src={img.src} alt={img.alt} className="aspect-[3/2] w-full object-contain bg-black/40" loading="lazy" />}
                <div className="p-3"><p className="font-semibold italic text-foreground">{g.genus}</p><p className="text-sm text-muted-foreground">{g.species.length} species</p></div>
              </Link>
            </li>
          );
        })}
      </ul>
      <TryAndUpgrade campaign="genus-index" />
    </article>
  );
}
