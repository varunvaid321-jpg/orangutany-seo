import type { Metadata } from "next";
import Link from "next/link";
import { allSpecies } from "@/data/species";
import { getCardImage } from "@/lib/card-image";
import { SafetyMark } from "@/components/species/safety-mark";
import { ScanLink } from "@/components/species/scan-link";

export const metadata: Metadata = {
  title: "Amanita Mushrooms: Death Cap, Fly Agaric and Relatives (With Photos)",
  description:
    "Browse the Amanita genus: Death Cap, Destroying Angel, Fly Agaric, Caesar's Mushroom and more, with photos, edibility marks, key features and look-alike comparisons.",
  alternates: { canonical: "/mushrooms/genus/amanita" },
};

const ORDER = { deadly: 0, toxic: 1, "edible-with-caution": 2, inedible: 3, edible: 4 } as const;

export default function AmanitaPage() {
  const amanitas = allSpecies
    .filter((s) => s.taxonomy.genus === "Amanita")
    .sort((a, b) => ORDER[a.edibility] - ORDER[b.edibility] || a.commonName.localeCompare(b.commonName));

  return (
    <article className="mx-auto max-w-6xl px-6 py-8">
      <header className="mb-6 max-w-3xl">
        <p className="text-sm text-muted-foreground">
          Fungi / Basidiomycota / Agaricomycetes / Agaricales / Amanitaceae / <span className="text-foreground">Amanita</span>
        </p>
        <h1 className="mt-1 font-[family-name:var(--font-heading)] text-3xl font-bold text-foreground">Amanita</h1>
        <p className="mt-3 text-base text-foreground/80">
          The genus behind most fatal mushroom poisonings worldwide, including the Death Cap and Destroying Angels, and also
          the iconic Fly Agaric and the edible Caesar&apos;s Mushroom. Our guide covers {amanitas.length} species, sorted with the
          most dangerous first.
        </p>
      </header>

      <section className="mb-8 rounded-xl border border-red-900/40 bg-red-950/20 p-4">
        <h2 className="font-[family-name:var(--font-heading)] text-lg font-semibold text-foreground">Features most Amanitas share</h2>
        <ul className="mt-2 list-disc space-y-1 pl-5 text-sm text-foreground/85">
          <li>A cup-like sac (volva) or ring of scales at the base of the stem, often buried: dig the whole mushroom out to see it.</li>
          <li>A ring (skirt) on the stem in many species, though it can fall off.</li>
          <li>White or pale gills that do not touch the stem, and a white spore print.</li>
          <li>Patches or warts on the cap in many species, which rain can wash away.</li>
        </ul>
        <p className="mt-3 text-sm font-semibold text-foreground">
          No feature, photo or scan makes an Amanita safe to eat. Several deadly species look like edible ones.
        </p>
      </section>

      <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {amanitas.map((s) => {
          const img = getCardImage(s);
          const compare = s.lookAlikes.find((la) => la.slug && allSpecies.some((x) => x.slug === la.slug));
          return (
            <li key={s.slug} className="flex flex-col overflow-hidden rounded-xl border border-border bg-card">
              <Link href={`/mushrooms/${s.slug}`} className="relative block">
                {img && <img src={img.src} alt={img.alt} className="aspect-[3/2] w-full object-cover" loading="lazy" />}
                <SafetyMark edibility={s.edibility} />
              </Link>
              <div className="flex flex-1 flex-col gap-2 p-4">
                <Link href={`/mushrooms/${s.slug}`} className="font-[family-name:var(--font-heading)] text-lg font-semibold text-foreground hover:text-primary">
                  {s.commonName}
                </Link>
                <p className="text-sm italic text-muted-foreground">{s.scientificName}</p>
                <p className="text-sm text-foreground/80">{s.summary.split(/(?<=\.)\s/)[0]}</p>
                <div className="mt-auto flex flex-wrap gap-x-4 pt-2 text-sm">
                  <Link href={`/mushrooms/${s.slug}`} className="font-semibold text-primary hover:underline">Species page</Link>
                  {compare && (
                    <Link href={`/compare/${[s.slug, compare.slug!].sort().join("-vs-")}`} className="font-semibold text-primary hover:underline">
                      Compare look-alike
                    </Link>
                  )}
                </div>
              </div>
            </li>
          );
        })}
      </ul>

      <p className="mt-6 text-xs text-muted-foreground">
        Taxonomy checked against the GBIF Backbone Taxonomy on 19 December 2026: all {amanitas.length} species are accepted names in
        the genus Amanita, family Amanitaceae.
      </p>
      <div className="mt-6"><ScanLink campaign="genus-amanita" /></div>
    </article>
  );
}
