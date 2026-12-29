import { Fragment } from "react";
import { leadSentence, fitDescription } from "@/lib/meta-text";
import { notFound } from "next/navigation";
import { ScanLink } from "@/components/species/scan-link";
import { TryAndUpgrade } from "@/components/conversion/try-and-upgrade";
import { Metadata } from "next";
import Link from "next/link";
import { allComparisons, getComparisonBySlug } from "@/lib/comparisons";
import { EdibilityBadge } from "@/components/species/edibility-badge";
import { SafetyMark, markFor, ComparisonDisclaimer } from "@/components/species/safety-mark";
import { getCardImage } from "@/lib/card-image";
import { COMPARISON_UNDERSIDES, type UndersidePhoto } from "@/lib/comparison-undersides";
import { FUNERAL_BELL_READY } from "@/lib/season-pages";
import type { SpeciesRecord } from "@/lib/types";

export function generateStaticParams() {
  return allComparisons().map((p) => ({ slug: p.slug }));
}

/** Short common name — uses part before "/" for multi-name species */
function shortName(commonName: string): string {
  return commonName.includes("/") ? commonName.split("/")[0].trim() : commonName;
}

const DANGEROUS = new Set(["toxic", "deadly"]);

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const pair = getComparisonBySlug(slug);
  if (!pair) return {};
  const an = shortName(pair.a.commonName);
  const bn = shortName(pair.b.commonName);
  const danger = DANGEROUS.has(pair.a.edibility) || DANGEROUS.has(pair.b.edibility);
  const title = `${an} vs ${bn}: How to Tell Them Apart`;
  return {
    title,
    description: fitDescription(
      [`${an} vs ${bn}:`, leadSentence(pair.opening ?? "", 110) || leadSentence(pair.aboutB ?? "", 110) || leadSentence(pair.aboutA ?? "", 110) || "the key differences."],
      [danger ? "One of them is poisonous: compare photos side by side." : "Side-by-side photos and key differences."],
    ),
    alternates: { canonical: `/compare/${pair.slug}` },
  };
}

function SpeciesCard({ s }: { s: SpeciesRecord }) {
  const img = getCardImage(s);
  return (
    <Link
      href={`/mushrooms/${s.slug}`}
      className="group overflow-hidden rounded-xl border border-border bg-card transition hover:border-primary/50"
    >
      <div className="relative">
        {img && (
          <img
            src={img.src}
            alt={img.alt}
            className="aspect-[3/2] w-full object-contain bg-black/40 object-center transition group-hover:scale-105"
            loading="eager"
          />
        )}
        <SafetyMark {...markFor(s)} />
      </div>
      <div className="p-4">
        <h2 className="font-[family-name:var(--font-heading)] text-lg font-semibold text-foreground">
          {s.commonName}
        </h2>
        <p className="text-sm italic text-muted-foreground">{s.scientificName}</p>
        {/* With deadly look-alikes, the strip above already gives the whole warning. */}
        {!s.deadlyLookalikes && (
          <div className="mt-2">
            <EdibilityBadge edibility={s.edibility} psychoactive={s.psychoactive} lookalikeWarning={s.lookalikeWarning} />
          </div>
        )}
      </div>
    </Link>
  );
}

function UndersideFigure({ name, p }: { name: string; p: UndersidePhoto }) {
  return (
    <figure className="overflow-hidden rounded-xl border border-border bg-card">
      {/* Unmodified source photo, shown whole (object-contain) so no detail is cropped away */}
      <img src={p.src} width={p.width} height={p.height} alt={p.alt} loading="lazy" className="aspect-[4/3] w-full bg-black/40 object-contain" />
      <figcaption className="p-4">
        <p className="text-base font-semibold text-foreground">{name}: {p.caption}</p>
        <p className="mt-2 text-xs leading-relaxed text-muted-foreground">
          Photo: {p.author},{" "}
          <a href={p.source} className="underline hover:text-primary" rel="noopener">{p.source.includes("inaturalist.org") ? "iNaturalist" : "Wikimedia Commons"}</a>,{" "}
          <a href={p.licenseUrl} className="underline hover:text-primary" rel="license noopener">{p.license}</a>. {p.changes ? p.changes : p.resized ? "Resized, otherwise not modified." : "Not modified."}
        </p>
      </figcaption>
    </figure>
  );
}

const TRAIT_ROWS: { key: keyof SpeciesRecord["identification"]; label: string }[] = [
  { key: "cap", label: "Cap" },
  { key: "gills", label: "Gills" },
  { key: "stem", label: "Stem" },
  { key: "sporePrint", label: "Spore print" },
  { key: "bruising", label: "Bruising" },
  { key: "odor", label: "Odor" },
];

export default async function ComparePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const pair = getComparisonBySlug(slug);
  if (!pair) notFound();

  const { a, b } = pair;
  const an = shortName(a.commonName);
  const bn = shortName(b.commonName);
  const dangerousMixup =
    (DANGEROUS.has(a.edibility) && !DANGEROUS.has(b.edibility)) ||
    (DANGEROUS.has(b.edibility) && !DANGEROUS.has(a.edibility)) ||
    (DANGEROUS.has(a.edibility) && DANGEROUS.has(b.edibility));

  const traitRows = TRAIT_ROWS.filter((r) => a.identification[r.key] || b.identification[r.key]);

  return (
    <article className="mx-auto max-w-5xl px-6 py-8">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Article",
            headline: `${an} vs ${bn}: How to Tell Them Apart`,
            description: `Side-by-side identification comparison of ${a.scientificName} and ${b.scientificName}.`,
            author: { "@type": "Organization", name: "Orangutany" },
            publisher: { "@type": "Organization", name: "Orangutany", url: "https://orangutany.com" },
          }),
        }}
      />

      <nav className="mb-4 text-xs text-muted-foreground">
        <Link href="/" className="hover:text-primary">Home</Link>
        {" / "}
        <Link href="/compare" className="hover:text-primary">Comparisons</Link>
      </nav>

      <h1 className="font-[family-name:var(--font-heading)] text-2xl font-bold text-foreground sm:text-3xl">
        {an} vs {bn}
      </h1>
      <p className="mt-1 text-sm text-muted-foreground">
        <span className="italic">{a.scientificName}</span> compared with{" "}
        <span className="italic">{b.scientificName}</span> — how to tell them apart in the field.
      </p>
      {pair.opening && <p className="mt-4 text-base leading-relaxed text-foreground/90">{pair.opening}</p>}
      {COMPARISON_UNDERSIDES[pair.slug] && (
        <a
          href="#photo-pair"
          className="mt-3 inline-flex min-h-11 items-center gap-2 rounded-full border border-primary/50 bg-primary/10 px-4 py-2 text-sm font-semibold text-primary hover:bg-primary/20"
        >
          See the difference in photos <span aria-hidden="true">↓</span>
        </a>
      )}

      {dangerousMixup && (
        <div className="mt-4 rounded-xl border border-red-500/40 bg-red-500/10 p-4">
          <p className="text-sm font-semibold text-red-400">
            This is a dangerous confusion.
          </p>
          <p className="mt-1 text-sm text-foreground/80">
            At least one of these species is {DANGEROUS.has(a.edibility) && DANGEROUS.has(b.edibility) ? "toxic" : a.edibility === "deadly" || b.edibility === "deadly" ? "potentially deadly" : "toxic"}.
            Never eat a wild mushroom based on a photo comparison alone — verify with local experts.
          </p>
        </div>
      )}

      <ComparisonDisclaimer className="mt-6" />
      <div className="grid gap-4 sm:grid-cols-2">
        <SpeciesCard s={a} />
        <SpeciesCard s={b} />
      </div>

      {COMPARISON_UNDERSIDES[pair.slug] && (
        <section id="photo-pair" className="mt-8 scroll-mt-20">
          <h2 className="mb-1 font-[family-name:var(--font-heading)] text-lg font-semibold text-foreground">
            {COMPARISON_UNDERSIDES[pair.slug].heading ?? "Look underneath"}
          </h2>
          <p className="mb-3 text-sm text-muted-foreground">{COMPARISON_UNDERSIDES[pair.slug].intro}</p>
          {/* The in-page jump lands here, past the page's warning cards, so the section carries its own warning
              (Doof DOOF-LATEST-HANDOFF-0703). */}
          <p role="note" className="mb-3 rounded-lg border border-red-500/40 bg-red-500/10 px-3 py-2 text-sm font-semibold text-red-400">
            Don&apos;t use photos to decide what to eat.
          </p>
          <div className="grid gap-4 sm:grid-cols-2">
            <UndersideFigure name={an} p={COMPARISON_UNDERSIDES[pair.slug].a} />
            <UndersideFigure name={bn} p={COMPARISON_UNDERSIDES[pair.slug].b} />
          </div>
        </section>
      )}

      {/* Right under the photos: the only other scan offer on the page is near the very end */}
      <div className="mt-8">
        <ScanLink campaign={`compare-${pair.slug}`} />
      </div>

      {!pair.opening && (pair.aboutB || pair.aboutA) && (
        <section className="mt-8">
          <h2 className="mb-3 font-[family-name:var(--font-heading)] text-lg font-semibold text-foreground">
            How to Tell Them Apart
          </h2>
          <div className="space-y-3">
            {pair.aboutB && (
              <p className="rounded-lg border border-border bg-card p-4 text-sm leading-relaxed text-foreground/85">
                {pair.aboutB}
              </p>
            )}
            {pair.aboutA && pair.aboutA !== pair.aboutB && (
              <p className="rounded-lg border border-border bg-card p-4 text-sm leading-relaxed text-foreground/85">
                {pair.aboutA}
              </p>
            )}
          </div>
        </section>
      )}

      {traitRows.length > 0 && (
        <section className="mt-8">
          <h2 className="mb-3 font-[family-name:var(--font-heading)] text-lg font-semibold text-foreground">
            Side-by-Side Identification
          </h2>
          <div className="overflow-x-auto rounded-xl border border-border">
            <table className="w-full text-left text-sm">
              <thead>
                <tr className="border-b border-border bg-card">
                  <th id="cmp-a" className="p-3 font-semibold text-foreground">{an}</th>
                  <th id="cmp-b" className="p-3 font-semibold text-foreground">{bn}</th>
                </tr>
              </thead>
              <tbody>
                {[
                  ...traitRows.map((r) => ({ key: r.key, label: r.label, a: a.identification[r.key], b: b.identification[r.key] })),
                  { key: "habitat", label: "Habitat", a: a.habitat, b: b.habitat },
                  { key: "season", label: "Season", a: a.season, b: b.season },
                ].map((r) => (
                  <Fragment key={r.key}>
                    {/* COMPARE-CELLS-001: one trait header per row at every width (full-width band), so each value has exactly one species and one trait */}
                    <tr className="bg-card/60">
                      <th id={`cmp-t-${r.key}`} colSpan={2} className="px-3 pt-3 pb-1 font-semibold uppercase tracking-wider text-primary text-xs">{r.label}</th>
                    </tr>
                    <tr className="border-b border-border last:border-0">
                      <td headers={`cmp-a cmp-t-${r.key}`} className="w-1/2 p-3 align-top text-foreground/80 sm:w-auto">{r.a || "—"}</td>
                      <td headers={`cmp-b cmp-t-${r.key}`} className="w-1/2 p-3 align-top text-foreground/80 sm:w-auto">{r.b || "—"}</td>
                    </tr>
                  </Fragment>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      )}

      <section className="mt-8 rounded-xl border border-border bg-card p-5 text-center">
        <p className="text-sm text-foreground/80">
          Found one of these in the wild? Don&apos;t rely on memory —{" "}
          <a
            href={`https://orangutany.com/?utm_source=guide&utm_medium=compare_cta&utm_campaign=${pair.slug}`}
            className="font-semibold text-primary hover:underline"
          >
            identify it from a photo with Orangutany
          </a>{" "}
          and check it against both species before you touch it.
        </p>
      </section>

      <section className="mt-8">
        <h2 className="mb-3 font-[family-name:var(--font-heading)] text-lg font-semibold text-foreground">
          Full Species Guides
        </h2>
        <div className="flex flex-wrap gap-3">
          <Link href={`/mushrooms/${a.slug}`} className="rounded-full border border-border bg-card px-4 py-2 text-sm text-foreground/80 transition hover:border-primary/50 hover:text-primary">
            {an} guide →
          </Link>
          <Link href={`/mushrooms/${b.slug}`} className="rounded-full border border-border bg-card px-4 py-2 text-sm text-foreground/80 transition hover:border-primary/50 hover:text-primary">
            {bn} guide →
          </Link>
          {FUNERAL_BELL_READY && [a.slug, b.slug].includes("galerina-marginata") && (
            <Link href="/articles/funeral-bell-look-alikes" className="rounded-full border border-border bg-card px-4 py-2 text-sm text-foreground/80 transition hover:border-primary/50 hover:text-primary">
              All Funeral Bell look-alikes →
            </Link>
          )}
        </div>
      </section>
      <TryAndUpgrade campaign={`compare-${slug}`} />
    </article>
  );
}
