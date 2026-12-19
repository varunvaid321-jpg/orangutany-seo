import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { generaWith, genusSlug, GENUS_NOTES } from "@/lib/genera";
import { SpeciesCard, EDIBILITY_ORDER } from "@/components/library/species-card";
import { TryAndUpgrade } from "@/components/conversion/try-and-upgrade";

export const dynamicParams = false;
export function generateStaticParams() {
  return generaWith(3).map((g) => ({ genus: genusSlug(g.genus) }));
}

function find(slug: string) {
  return generaWith(3).find((g) => genusSlug(g.genus) === slug);
}

export async function generateMetadata({ params }: { params: Promise<{ genus: string }> }): Promise<Metadata> {
  const g = find((await params).genus);
  if (!g) return {};
  const names = g.species.slice(0, 3).map((s) => s.commonName).join(", ");
  return {
    title: `${g.genus} Mushrooms: ${g.species.length} Species With Photos (${names})`,
    description: `Browse ${g.species.length} ${g.genus} species with photos, edibility marks, key features and look-alike comparisons, including ${names}.`,
    alternates: { canonical: `/mushrooms/genus/${genusSlug(g.genus)}` },
  };
}

export default async function GenusPage({ params }: { params: Promise<{ genus: string }> }) {
  const g = find((await params).genus);
  if (!g) notFound();
  const sp = [...g.species].sort((a, b) => EDIBILITY_ORDER[a.edibility] - EDIBILITY_ORDER[b.edibility] || a.commonName.localeCompare(b.commonName));
  const t = sp[0].taxonomy;
  const note = GENUS_NOTES[g.genus];
  const count = (e: string) => sp.filter((s) => s.edibility === e).length;
  const danger = count("deadly") + count("toxic");
  return (
    <article className="mx-auto max-w-6xl px-6 py-8">
      <header className="mb-6 max-w-3xl">
        <p className="text-sm text-muted-foreground">
          <Link href="/mushrooms/genus" className="text-primary hover:underline">Genera</Link> / {t.order} / {t.family} / <span className="text-foreground italic">{g.genus}</span>
        </p>
        <h1 className="mt-1 font-[family-name:var(--font-heading)] text-3xl font-bold text-foreground"><i>{g.genus}</i> mushrooms</h1>
        <p className="mt-3 text-base text-foreground/80">
          {note?.intro ?? `${g.genus} is a genus in the family ${t.family}.`} Our guide covers {sp.length} species
          {danger ? `, ${danger} of them toxic or deadly` : ""}, sorted with the most dangerous first.
        </p>
      </header>
      {note && (
        <section className="mb-8 rounded-xl border border-red-900/40 bg-red-950/20 p-4">
          <h2 className="font-[family-name:var(--font-heading)] text-lg font-semibold text-foreground">Features most {g.genus} species share</h2>
          <ul className="mt-2 list-disc space-y-1 pl-5 text-sm text-foreground/85">{note.features.map((f) => <li key={f}>{f}</li>)}</ul>
          <p className="mt-3 text-sm font-semibold text-foreground">{note.warning}</p>
        </section>
      )}
      <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">{sp.map((s) => <SpeciesCard key={s.slug} s={s} />)}</ul>
      <p className="mt-6 text-xs text-muted-foreground">Taxonomy from each species record, which is matched to the GBIF Backbone Taxonomy.</p>
      <TryAndUpgrade campaign={`genus-${genusSlug(g.genus)}`} />
    </article>
  );
}
