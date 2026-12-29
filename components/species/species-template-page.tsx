import Link from "next/link";
import type { ReactNode } from "react";
import { allSpecies, getSpeciesBySlug } from "@/data/species";
import { TryAndUpgrade } from "@/components/conversion/try-and-upgrade";
import { DistributionMap } from "@/components/species/distribution-map";
import { ComparisonDisclaimer, MarkedPhoto, SafetyMark, markFor } from "@/components/species/safety-mark";
import { ScanLink } from "@/components/species/scan-link";
import { getAuthor } from "@/lib/authors";
import { getCardImage } from "@/lib/card-image";
import { speciesBreadcrumbSchema } from "@/lib/schema";
import type { SpeciesImage, SpeciesRecord } from "@/lib/types";

/** Layout for species pages written to SPECIES-TEMPLATE.md. The section order here is the order in that file. */

const H2 = "mb-3 font-[family-name:var(--font-heading)] text-xl font-semibold text-foreground";
const BODY = "text-base leading-relaxed text-foreground/85";
const LINK = "text-primary underline hover:no-underline";

const EDIBILITY_HEADING: Record<SpeciesRecord["edibility"], (n: string) => string> = {
  edible: (n) => `Can you eat ${n}?`,
  "edible-with-caution": (n) => `Can you eat ${n}?`,
  inedible: (n) => `Can you eat ${n}?`,
  psychoactive: (n) => `Is ${n} safe to eat?`,
  unknown: (n) => `Can you eat ${n}?`,
  toxic: (n) => `How poisonous is ${n}?`,
  deadly: (n) => `Why ${n} is deadly`,
};

function Credit({ img }: { img: SpeciesImage }) {
  return (
    <span className="text-xs text-muted-foreground">
      Photo: {img.author},{" "}
      <a href={img.licenseUrl} target="_blank" rel="noopener noreferrer" className="underline">{img.license}</a>,{" "}
      <a href={img.sourceUrl} target="_blank" rel="noopener noreferrer" className="underline">{img.source}</a>
    </span>
  );
}

const Identified = ({ img }: { img: SpeciesImage }) => (img.identified ? <span className="block text-xs text-foreground/70">{img.identified}</span> : null);

/**
 * The whole photo, never cropped. A species with a warning label has it under every photo. An edible or inedible one
 * has no warning of its own, so its main photo carries a general one: the photo is never a reason to eat a mushroom.
 */
function Photo({ img, species, isMain = false }: { img: SpeciesImage; species: SpeciesRecord; isMain?: boolean }) {
  const worst = ["deadly", "toxic"].find((d) => species.lookAlikes.some((l) => l.danger === d));
  const warn = species.edibility !== "edible" && species.edibility !== "inedible";
  return (
    <figure className="m-0">
      <img
        src={`/images/species/${species.slug}/${img.filename}`}
        alt={img.alt}
        loading={isMain ? "eager" : "lazy"}
        className="aspect-[4/3] w-full rounded-xl border border-border bg-[#1a1a1a] object-contain"
      />
      {warn && <SafetyMark {...markFor(species)} className="mt-1 rounded-lg" />}
      {!warn && isMain && (
        <p className="m-0 mt-1 rounded-lg border border-amber-500/40 bg-amber-950/30 px-2.5 py-1.5 text-xs font-semibold text-foreground/90 [overflow-wrap:anywhere]">
          <span aria-hidden="true">⚠ </span>
          {worst === "deadly" ? "Has a deadly look-alike. " : worst === "toxic" ? "Has a poisonous look-alike. " : ""}
          Do not use a photo to decide whether to eat a wild mushroom.
        </p>
      )}
      <figcaption className="mt-1.5">
        {img.note && <span className="block text-sm text-foreground/80">{img.note}</span>}
        <Identified img={img} />
        <Credit img={img} />
      </figcaption>
    </figure>
  );
}

export function SpeciesTemplatePage({ species }: { species: SpeciesRecord }) {
  const name = species.commonName;
  const sources = species.sources ?? [];
  const photo = (v: SpeciesImage["view"]) => species.images.find((i) => i.view === v);
  const main = photo("full") ?? species.images[0];
  const poisonous = species.edibility === "toxic" || species.edibility === "deadly";
  const dangerous = species.lookAlikes.filter((l) => l.danger === "toxic" || l.danger === "deadly");

  /** Numbered links to the sources behind one section. */
  const cite = (key: string): ReactNode => {
    const ids = species.cites?.[key] ?? [];
    return ids.map((id) => {
      const n = sources.findIndex((s) => s.id === id) + 1;
      return n > 0 ? (
        <a key={id} href={`#source-${n}`} aria-label={`Source ${n}`} className="ml-1 text-xs text-primary hover:underline">[{n}]</a>
      ) : null;
    });
  };

  const parts: { title: string; text?: string; key: string; img?: SpeciesImage }[] = [
    { title: "Cap", text: species.identification.cap, key: "identification.cap", img: photo("cap") },
    { title: "Underside", text: species.identification.gills, key: "identification.gills", img: photo("underside") },
    { title: "Stem and base", text: species.identification.stem, key: "identification.stem", img: photo("stem") },
    { title: "Cut open", text: species.identification.flesh, key: "identification.flesh", img: photo("cut") },
    { title: "Spore print", text: species.identification.sporePrint, key: "identification.sporePrint" },
    { title: "Smell", text: species.identification.odor, key: "identification.odor" },
  ];

  const glance: [string, string | undefined][] = [
    ["Size", species.glance?.size],
    ["Underside", species.glance?.underside],
    ["Spore print", species.glance?.sporePrint],
    ["Grows with", species.glance?.growsWith],
    ["Season", species.glance?.season],
    ["Range", species.glance?.range],
  ];

  const shown = new Set([species.slug, ...species.lookAlikes.map((l) => l.slug)]);
  const others = allSpecies.filter((s) => !shown.has(s.slug));
  const related = [
    ...others.filter((s) => s.taxonomy.genus === species.taxonomy.genus),
    ...others.filter((s) => s.taxonomy.genus !== species.taxonomy.genus && s.taxonomy.family === species.taxonomy.family),
    ...others.filter((s) => s.taxonomy.family !== species.taxonomy.family && s.taxonomy.order === species.taxonomy.order),
  ].slice(0, 4);

  const taxon = {
    "@context": "https://schema.org",
    "@type": "Taxon",
    name: species.scientificName,
    alternateName: name,
    image: `https://guide.orangutany.com/images/species/${species.slug}/${main.filename}`,
    description: species.summary,
    parentTaxon: { "@type": "Taxon", name: species.taxonomy.genus, taxonRank: "genus" },
  };

  return (
    <article className="mx-auto max-w-3xl space-y-10 px-6 py-6">
      {/* 1. Name and label */}
      <header>
        <h1 className="font-[family-name:var(--font-heading)] text-3xl font-bold text-foreground">{name}</h1>
        <p className="text-lg italic text-muted-foreground">{species.scientificName}</p>
        <div className="mt-3 flex flex-wrap items-center gap-2">
          <SafetyMark {...markFor(species)} className="rounded-full" />
          <span className="text-xs text-muted-foreground">A label for the species. It cannot tell you what you have found.</span>
        </div>
        {dangerous.length > 0 && (
          <p className="mt-3 rounded-xl border border-amber-500/40 bg-amber-950/30 p-3 text-sm text-foreground/90">
            <strong>{dangerous.some((l) => l.danger === "deadly") ? "Has a deadly look-alike" : "Has a poisonous look-alike"}:</strong>{" "}
            {dangerous.map((l) => l.name.replace(/\s*\(.*\)\s*$/, "")).join(", ")}.{" "}
            <a href="#look-alikes" className={LINK}>Compare them</a>
          </p>
        )}

        {/* 2. Main photo */}
        <div className="mt-4"><Photo img={main} species={species} isMain /></div>

        {/* 3. In short */}
        <p className="mt-4 text-lg leading-relaxed text-foreground">{species.summary}{cite("summary")}</p>
        <p className="mt-2 text-xs text-muted-foreground">By {getAuthor(species.slug)}</p>
      </header>

      {/* 4. At a glance */}
      <section aria-labelledby="glance">
        <h2 id="glance" className={H2}>At a glance</h2>
        <dl className="divide-y divide-border rounded-xl border border-border bg-card text-sm">
          {glance.filter(([, value]) => value).map(([label, value]) => (
            <div key={label} className="flex flex-wrap gap-x-3 px-4 py-2.5">
              <dt className="w-28 max-w-full text-muted-foreground">{label}</dt>
              <dd className="m-0 min-w-0 flex-1 basis-28 text-foreground/90 [overflow-wrap:anywhere]">{value}</dd>
            </div>
          ))}
        </dl>
      </section>

      {/* 5. How to identify it */}
      <section aria-labelledby="identify">
        <h2 id="identify" className={H2}>How to identify {name}</h2>
        <div className="space-y-6">
          {parts.filter((p) => p.text).map((p) => (
            <div key={p.key}>
              <h3 className="mb-2 text-lg font-semibold text-foreground">{p.title}</h3>
              <div className={p.img ? "grid gap-3 sm:grid-cols-2 sm:gap-5" : ""}>
                {p.img && <Photo img={p.img} species={species} />}
                <p className={BODY}>{p.text}{cite(p.key)}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 6. Look-alikes, dangerous ones first */}
      <section id="look-alikes" className="scroll-mt-24">
        <h2 className={H2}>Mushrooms that look like {name}</h2>
        <ComparisonDisclaimer />
        <div className="space-y-4">
          {species.lookAlikes.map((la, i) => {
            const other = la.slug ? getSpeciesBySlug(la.slug) : undefined;
            // The same part of both mushrooms, so the difference can be seen.
            const ours = la.pair && photo(la.pair.view);
            const theirs = la.pair && other?.images.find((x) => x.filename === la.pair!.file);
            return (
              <div key={la.name} className="overflow-hidden rounded-xl border border-border bg-card">
                {other && ours && theirs && (
                  <>
                    <div className="grid grid-cols-2">
                      {[{ sp: species, img: ours }, { sp: other, img: theirs }].map(({ sp, img }) => (
                        <figure key={sp.slug} className="m-0">
                          <MarkedPhoto src={`/images/species/${sp.slug}/${img.filename}`} alt={img.alt} {...markFor(sp)} className="aspect-square" />
                          <figcaption className="px-3 py-1.5">
                            <span className="block text-sm font-semibold text-foreground">{sp.commonName}</span>
                            <Identified img={img} />
                            <Credit img={img} />
                          </figcaption>
                        </figure>
                      ))}
                    </div>
                    <p className="px-4 pt-2 text-sm text-foreground/85">{la.pair!.shows}</p>
                  </>
                )}
                <div className="p-4">
                  <h3 className="text-base font-semibold text-foreground">
                    {other ? <Link href={`/mushrooms/${other.slug}`} className={LINK}>{la.name}</Link> : la.name}
                  </h3>
                  {!other && la.danger && la.danger !== "other" && (
                    <p className="mt-1 text-sm font-semibold text-red-300">{la.danger === "deadly" ? "Deadly" : "Poisonous"}</p>
                  )}
                  <p className={`mt-1 ${BODY}`}>{la.distinction}{cite(`lookAlikes.${i}`)}</p>
                  {other && (
                    <Link
                      href={`/compare/${[species.slug, other.slug].sort().join("-vs-")}`}
                      className="mt-3 inline-flex min-h-[44px] items-center rounded-full border border-primary px-4 text-sm font-semibold text-primary hover:bg-primary/10"
                    >
                      {name} vs {other.commonName}
                    </Link>
                  )}
                </div>
              </div>
            );
          })}
        </div>
        <div className="mt-4"><ScanLink campaign={species.slug} /></div>
      </section>

      {/* 7. Eating and poisoning. Never a scan or upgrade offer in here. */}
      <section aria-labelledby="eating">
        <h2 id="eating" className={H2}>{EDIBILITY_HEADING[species.edibility](name)}</h2>
        <p className={BODY}>{species.edibilityNote}{cite("edibilityNote")}</p>
      </section>

      {/* 8. Where and when */}
      <section aria-labelledby="where">
        <h2 id="where" className={H2}>Where and when it grows</h2>
        <div className="space-y-3">
          <p className={BODY}>{species.habitat}{cite("habitat")}</p>
          <p className={BODY}>{species.season}{cite("season")}</p>
          <p className={BODY}>{species.range}{cite("range")}</p>
        </div>
        {photo("habitat") && <div className="mt-4"><Photo img={photo("habitat")!} species={species} /></div>}
        <div className="mt-6"><DistributionMap slug={species.slug} /></div>
      </section>

      {/* 9. Worth knowing */}
      <section aria-labelledby="worth-knowing">
        <h2 id="worth-knowing" className={H2}>Worth knowing</h2>
        <div className="space-y-3">
          {species.description.split("\n").filter((p) => p.trim()).map((p, i, all) => (
            <p key={i} className={BODY}>{p}{i === all.length - 1 && cite("description")}</p>
          ))}
          {/* Optional. Each one links to the page that tells it. */}
          {species.stories.map((s) => (
            <div key={s.title}>
              <h3 className="mb-1 text-lg font-semibold text-foreground">{s.title}</h3>
              <p className={BODY}>
                {s.text}{" "}
                <a href={s.sourceUrl} target="_blank" rel="noopener noreferrer" className="text-primary underline">{s.source}</a>
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* 10. Names and classification */}
      <section aria-labelledby="names">
        <h2 id="names" className={H2}>Names and classification</h2>
        <p className={BODY}>{species.names}{cite("names")}</p>
        <p className="mt-2 text-sm text-muted-foreground">
          {[species.taxonomy.phylum, species.taxonomy.class, species.taxonomy.order, species.taxonomy.family].join(" › ")} › <em>{species.taxonomy.genus}</em>
        </p>
      </section>

      {/* 11. Sources */}
      <section aria-labelledby="sources">
        <h2 id="sources" className={H2}>Sources</h2>
        <ol className="list-decimal space-y-1.5 pl-5 text-sm text-foreground/80">
          {sources.map((s, i) => (
            <li key={s.id} id={`source-${i + 1}`} className="scroll-mt-24">
              <a href={s.url} target="_blank" rel="noopener noreferrer" className={LINK}>{s.title}</a>, {s.publisher}. Opened {s.opened}.
            </li>
          ))}
        </ol>
      </section>

      {/* 12. Related pages, then the offer on pages that are not about a poisonous species */}
      {related.length > 0 && (
        <section aria-labelledby="related">
          <h2 id="related" className={H2}>Related mushrooms</h2>
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
            {related.map((r) => {
              const card = getCardImage(r);
              return (
                <Link key={r.slug} href={`/mushrooms/${r.slug}`} className="overflow-hidden rounded-lg border border-border bg-card hover:border-primary/50">
                  {card && <img src={card.src} alt={card.alt} loading="lazy" className="aspect-[4/3] w-full bg-black/40 object-contain" />}
                  <span className="block p-2 text-sm font-semibold text-foreground">{r.commonName}</span>
                </Link>
              );
            })}
          </div>
        </section>
      )}
      {!poisonous && <TryAndUpgrade campaign={species.slug} />}

      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(taxon) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(speciesBreadcrumbSchema(species)) }} />
    </article>
  );
}
