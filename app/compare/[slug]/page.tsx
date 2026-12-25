import { Fragment } from "react";
import { leadSentence, fitDescription } from "@/lib/meta-text";
import { notFound } from "next/navigation";
import { ScanLink } from "@/components/species/scan-link";
import { TryAndUpgrade } from "@/components/conversion/try-and-upgrade";
import { Metadata } from "next";
import Link from "next/link";
import { allComparisons, getComparisonBySlug } from "@/lib/comparisons";
import { SafetyMark, ComparisonDisclaimer } from "@/components/species/safety-mark";
import { ZoomPhoto } from "@/components/species/zoom-photo";
import { getCardImage } from "@/lib/card-image";
import { COMPARISON_UNDERSIDES, type UndersidePhoto } from "@/lib/comparison-undersides";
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
      [`${an} vs ${bn}:`, leadSentence(pair.aboutB ?? "", 110) || leadSentence(pair.aboutA ?? "", 110) || "the key differences."],
      [danger ? "One of them is poisonous: compare photos side by side." : "Side-by-side photos and key differences."],
    ),
    alternates: { canonical: `/compare/${pair.slug}` },
  };
}

function SpeciesCard({ s }: { s: SpeciesRecord }) {
  const img = getCardImage(s);
  // Tapping the photo makes it larger; the name is the link to the species page. Two separate controls, never nested.
  return (
    <div className="overflow-hidden rounded-xl border border-border bg-card">
      {img && <ZoomPhoto src={img.src} alt={img.alt} name={shortName(s.commonName)} eager className="sm:aspect-[3/2]" />}
      <SafetyMark edibility={s.lookalikeWarning ? "edible-with-caution" : s.edibility} label={s.lookalikeWarning ? "Deadly look-alike" : undefined} />
      <div className="p-2 sm:p-4">
        <h2 className="font-[family-name:var(--font-heading)] text-base font-semibold leading-snug text-foreground sm:text-lg">
          <Link href={`/mushrooms/${s.slug}`} className="flex min-h-11 items-center underline decoration-primary/50 underline-offset-4 hover:text-primary">
            {s.commonName}
          </Link>
        </h2>
        <p className="text-xs italic text-muted-foreground sm:text-sm">{s.scientificName}</p>
        {/* The safety label is right under the photo; only what it does not say goes here */}
        {s.psychoactive && (
          <p className="mt-2 inline-block rounded-full bg-purple-900/50 px-2 py-1 text-xs font-medium text-purple-300 sm:px-3 sm:text-sm">Psychoactive</p>
        )}
      </div>
    </div>
  );
}

/** Keeps short words such as "rust-brown" on one line; longer ones may still break so they never leave a narrow card. */
function keepShortHyphens(text: string) {
  return text.split(/(\S+-\S+)/).map((w, i) => (i % 2 && w.length <= 13 ? <span key={i} className="whitespace-nowrap">{w}</span> : w));
}

function UndersideFigure({ name, p }: { name: string; p: UndersidePhoto }) {
  return (
    <figure className="overflow-hidden rounded-xl border border-border bg-card">
      {/* Shown whole (object-contain); any crop was made in the file itself and is stated in the credit */}
      <ZoomPhoto src={p.src} width={p.width} height={p.height} alt={p.alt} name={name} />
      <figcaption className="p-3 text-sm font-semibold leading-snug text-foreground sm:p-4 sm:text-base">{keepShortHyphens(`${name}: ${p.caption}`)}</figcaption>
    </figure>
  );
}

type Credit = { src: string; author: string; source: string; license: string; licenseUrl?: string };

/** One line per photo: photographer, the exact photo page, licence. data-photo ties the line to its file for scripts/check-compare-photos.mjs. */
function PhotoCredit({ name, p, note }: { name: string; p: Credit; note?: string }) {
  return (
    <p data-photo={p.src}>
      {name} photo: {p.author},{" "}
      <a href={p.source} className="underline hover:text-primary" rel="noopener">{p.source.includes("gbif.org") ? "Norwegian Species Observation Service, via GBIF" : p.source.includes("inaturalist.org") ? "iNaturalist" : "Wikimedia Commons"}</a>,{" "}
      {p.licenseUrl ? <a href={p.licenseUrl} className="whitespace-nowrap underline hover:text-primary" rel="license noopener">{p.license}</a> : p.license}.{note && ` ${note}`}
    </p>
  );
}

function UndersideCredit({ name, p }: { name: string; p: UndersidePhoto }) {
  return <PhotoCredit name={name} p={p} note={p.changes ? p.changes : p.cropped ? "Cropped and resized; colours not changed." : p.resized ? "Resized, otherwise not modified." : "Not modified."} />;
}

/** Credit for the photo in SpeciesCard. */
function MainPhotoCredit({ s }: { s: SpeciesRecord }) {
  const src = getCardImage(s)?.src;
  const img = src && s.images.find((i) => src.endsWith(`/${i.filename}`));
  return img ? <PhotoCredit name={shortName(s.commonName)} p={{ ...img, src, source: img.sourceUrl }} /> : null;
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
            At least one of these species is {a.edibility === "deadly" || b.edibility === "deadly" ? "deadly" : "toxic"}.
            Never eat a wild mushroom based on a photo comparison alone — verify with local experts.
          </p>
        </div>
      )}

      <ComparisonDisclaimer className="mt-6" />
      <div className="grid grid-cols-2 gap-2 sm:gap-4">
        <SpeciesCard s={a} />
        <SpeciesCard s={b} />
      </div>
      <p className="mt-2 text-center text-sm text-muted-foreground">Tap a photo to enlarge it</p>
      <div className="mt-2 space-y-1 text-xs leading-relaxed text-muted-foreground">
        <MainPhotoCredit s={a} />
        <MainPhotoCredit s={b} />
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
          <div className="grid grid-cols-2 gap-2 sm:gap-4">
            <UndersideFigure name={an} p={COMPARISON_UNDERSIDES[pair.slug].a} />
            <UndersideFigure name={bn} p={COMPARISON_UNDERSIDES[pair.slug].b} />
          </div>
          <div className="mt-2 space-y-1 text-xs leading-relaxed text-muted-foreground">
            <UndersideCredit name={an} p={COMPARISON_UNDERSIDES[pair.slug].a} />
            <UndersideCredit name={bn} p={COMPARISON_UNDERSIDES[pair.slug].b} />
          </div>
        </section>
      )}

      {/* Right under the photos: the only other scan offer on the page is near the very end */}
      <div className="mt-8">
        <ScanLink campaign={`compare-${pair.slug}`} />
      </div>

      {(pair.aboutB || pair.aboutA) && (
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
        </div>
      </section>
      <TryAndUpgrade campaign={`compare-${slug}`} />
    </article>
  );
}
