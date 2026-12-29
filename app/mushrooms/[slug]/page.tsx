import type { SpeciesRecord } from "@/lib/types";
import { leadSentence, fitDescription } from "@/lib/meta-text";
import { notFound } from "next/navigation";
import { TryAndUpgrade } from "@/components/conversion/try-and-upgrade";
import { existsSync } from "fs";
import path from "path";
import { Metadata } from "next";
import { allSpecies, getSpeciesBySlug } from "@/data/species";
import { ImageGallery } from "@/components/species/image-gallery";
import { EdibilityBadge, fullWarning, shareWarning } from "@/components/species/edibility-badge";
import { DistributionMapSection } from "@/components/species/distribution-map";
import { FieldViews } from "@/components/species/field-views";
import { ScanLink } from "@/components/species/scan-link";
import { MarkedPhoto, ComparisonDisclaimer, markFor } from "@/components/species/safety-mark";
import { getAuthor } from "@/lib/authors";
import Link from "next/link";
import { getCardImage } from "@/lib/card-image";
import { SpeciesTemplatePage } from "@/components/species/species-template-page";
import { speciesFaqSchema, speciesBreadcrumbSchema } from "@/lib/schema";

export function generateStaticParams() {
  return allSpecies.map((s) => ({ slug: s.slug }));
}

/** Short common name for titles/H2s — uses part before "/" for multi-name species */
function titleName(commonName: string): string {
  return commonName.includes("/") ? commonName.split("/")[0].trim() : commonName;
}

function edibilityWord(edibility: string): string {
  switch (edibility) {
    case "edible": return "Edibility";
    case "edible-with-caution":
    case "psychoactive": return "Safety";
    case "toxic": return "Toxicity";
    case "deadly": return "Toxicity";
    case "inedible": return "Uses";
    default: return "Edibility";
  }
}

/** Text for link previews and structured data, which don't show the label: the warning comes first. */
function sharedSummary(species: SpeciesRecord): string {
  return [shareWarning(species), species.summary].filter(Boolean).join(" ");
}

/** Page-specific description: the species' own lead sentence, its rating and its main look-alikes. */
function speciesDescription(species: SpeciesRecord, short: string, edibilityIntro: string): string {
  if (species.searchText) return species.searchText;
  const lead = leadSentence(species.summary, 110) || `How to identify ${short} (${species.scientificName}).`;
  const names = (species.lookAlikes ?? []).map((l) => titleName(l.name.replace(/\s*\(.*\)\s*$/, "")));
  return fitDescription(
    [lead, edibilityIntro],
    [names.length >= 2 ? `Look-alikes: ${names[0]} and ${names[1]}.` : "", names.length ? `Look-alike: ${names[0]}.` : ""].filter(
      (x, i, arr) => x && !(i === 1 && arr[0]),
    ),
  );
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const species = getSpeciesBySlug(slug);
  if (!species) return {};
  const short = titleName(species.commonName);
  const suffix = `Identification, ${species.lookalikeWarning ? "Safety" : edibilityWord(species.edibility)} & Look-alikes`;
  const title = `${short} (${species.scientificName}) – ${suffix}`;
  const edibilityIntro = species.lookalikeWarning ? "Has a deadly look-alike."
    : species.deadlyLookalikes ? fullWarning(species)!
    : species.template === 2 && species.edibility === "edible" ? "Compare it with its look-alikes."
    : species.edibility === "deadly" ? "Deadly."
    : species.edibility === "toxic" ? "Toxic — not safe to eat."
    : species.edibility === "psychoactive" ? "Psychoactive. Not safe to eat."
    : species.edibility === "edible-with-caution" ? "Edible with caution."
    : species.edibility === "edible" ? "Edible."
    : "Not edible.";
  return {
    title,
    description: speciesDescription(species, short, edibilityIntro),
    alternates: { canonical: `/mushrooms/${species.slug}` },
    openGraph: {
      title,
      description: sharedSummary(species),
      images: species.images.length > 0
        ? [{ url: `/images/species/${species.slug}/${species.images[0].filename}` }]
        : [],
    },
  };
}

export default async function SpeciesPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const species = getSpeciesBySlug(slug);
  if (!species) notFound();
  if (species.template === 2) return <SpeciesTemplatePage species={species} />;

  const imgBase = `/images/species/${species.slug}`;

  return (
    <article className="mx-auto max-w-5xl px-6 py-6">
      {/* Header: names first, then safety status and actions */}
      <div className="mb-4">
        <h1 className="font-[family-name:var(--font-heading)] text-2xl font-bold text-foreground sm:text-3xl">
          {species.commonName}
        </h1>
        <p className="text-base italic text-muted-foreground">{species.scientificName}</p>
        <div className="mt-3 flex flex-wrap items-center gap-3">
          {species.lookalikeWarning ? (
            <span className="inline-flex items-center gap-1.5 rounded-full bg-amber-500 px-3 py-1 text-sm font-semibold text-black">! Deadly look-alike</span>
          ) : (
          <EdibilityBadge edibility={species.edibility} psychoactive={species.psychoactive} deadlyLookalikes={species.deadlyLookalikes} />
          )}
          {!species.lookalikeWarning && !species.deadlyLookalikes && species.edibility !== "edible" && species.edibility !== "psychoactive" && (
            <span className="text-xs text-muted-foreground">
              {species.edibility === "deadly" && "fatal if ingested"}
              {species.edibility === "toxic" && "causes poisoning"}
              {species.edibility === "edible-with-caution" && (species.cautionLine ?? "must be cooked properly")}
              {species.edibility === "inedible" && "not a food mushroom"}
            </span>
          )}
        </div>
        <p className="mt-1 text-xs text-muted-foreground">
          By {getAuthor(species.slug)} &middot;{" "}
          <a href="https://orangutany.com" className="text-primary hover:underline">Orangutany</a>
        </p>
        {species.lookalikeWarning && (
          <p className="mt-3 rounded-xl border border-amber-500/40 bg-amber-950/30 p-3 text-sm leading-relaxed text-foreground/90">
            {species.lookalikeWarning}
          </p>
        )}
        <div className="mt-3 flex flex-wrap items-center gap-3">
          {species.lookAlikes.length > 0 && (
            <a href="#look-alikes" className="inline-flex min-h-[44px] items-center rounded-full border border-border bg-card px-4 text-sm font-semibold text-foreground hover:border-primary">
              Compare {species.lookAlikes.length} look-alike{species.lookAlikes.length > 1 ? "s" : ""}
            </a>
          )}
          <ScanLink campaign={species.slug} compact />
        </div>
      </div>

      {/* Two-column layout on desktop */}
      <div className="grid gap-6 lg:grid-cols-[1fr_300px]">
        {/* Main content */}
        <div className="space-y-8">
          {/* Gallery */}
          <ImageGallery images={species.images} slug={species.slug} />

          {/* Verified field views with notes and credits */}
          <FieldViews images={species.images} slug={species.slug} />

          {/* The Story: fun intro */}
          <section>
            <p className="text-base leading-relaxed text-foreground/90">{species.summary}</p>
            {species.description.split("\n").filter((p) => p.trim()).map((p, i) => (
              <p key={i} className="mt-3 text-sm leading-relaxed text-foreground/80">{p}</p>
            ))}
          </section>

          {/* Fun Facts */}
          {species.funFacts.length > 0 && (
            <section>
              <h2 className="mb-3 font-[family-name:var(--font-heading)] text-lg font-semibold text-foreground">
                {titleName(species.commonName)} Facts
              </h2>
              <ul className="space-y-2">
                {species.funFacts.map((fact, i) => (
                  <li key={i} className="flex gap-3 rounded-lg border border-border bg-card p-3 text-sm text-foreground/85 [overflow-wrap:anywhere]">
                    <span className="mt-0.5 flex-shrink-0 text-primary">&#9679;</span>
                    {fact}
                  </li>
                ))}
              </ul>
            </section>
          )}

          {/* Real-World Stories */}
          {species.stories.length > 0 && (
            <section>
              <h2 className="mb-3 font-[family-name:var(--font-heading)] text-lg font-semibold text-foreground">
                Stories From the Field
              </h2>
              <div className="space-y-3">
                {species.stories.map((story, i) => (
                  <div key={i} className="rounded-lg border border-border bg-card p-4">
                    <h3 className="text-sm font-semibold text-foreground">{story.title}</h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-foreground/80">{story.text}</p>
                    <div className="mt-2 flex flex-wrap gap-3 text-xs text-muted-foreground [overflow-wrap:anywhere]">
                      <span>{story.location}</span>
                      {story.source && (
                        <>
                          <span>&middot;</span>
                          {story.sourceUrl ? (
                            <a href={story.sourceUrl} target="_blank" rel="noopener noreferrer" className="text-primary hover:underline">
                              {story.source}
                            </a>
                          ) : (
                            <span>{story.source}</span>
                          )}
                        </>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </section>
          )}

          {/* Where It's Been Found — hidden entirely if no approved map */}
          <DistributionMapSection slug={species.slug} />

          {/* Identification: with images */}
          <section>
            <h2 className="mb-3 font-[family-name:var(--font-heading)] text-lg font-semibold text-foreground">
              How to Identify {titleName(species.commonName)}
            </h2>
            <div className="space-y-3">
              {species.identification.cap && (
                <div className="rounded-lg border border-border bg-card p-3">
                  <h3 className="mb-1 text-sm font-semibold uppercase tracking-wider text-primary">Cap</h3>
                  <p className="text-sm text-foreground/80">{species.identification.cap}</p>
                </div>
              )}
              {species.identification.gills && (
                <div className="rounded-lg border border-border bg-card p-3">
                  <h3 className="mb-1 text-sm font-semibold uppercase tracking-wider text-primary">Gills</h3>
                  <p className="text-sm text-foreground/80">{species.identification.gills}</p>
                </div>
              )}
              {species.identification.stem && (
                <div className="rounded-lg border border-border bg-card p-3">
                  <h3 className="mb-1 text-sm font-semibold uppercase tracking-wider text-primary">Stem</h3>
                  <p className="text-sm text-foreground/80">{species.identification.stem}</p>
                </div>
              )}
              {species.identification.sporePrint && (
                <div className="rounded-lg border border-border bg-card p-3">
                  <h3 className="mb-1 text-sm font-semibold uppercase tracking-wider text-primary">Spore Print</h3>
                  <p className="text-sm text-foreground/80">{species.identification.sporePrint}</p>
                </div>
              )}
              {species.identification.odor && (
                <div className="rounded-lg border border-border bg-card p-3">
                  <h3 className="mb-1 text-sm font-semibold uppercase tracking-wider text-primary">Odor</h3>
                  <p className="text-sm text-foreground/80">{species.identification.odor}</p>
                </div>
              )}
            </div>
          </section>

          {/* Look-alikes */}
          {species.lookAlikes.length > 0 && (
            <section id="look-alikes" className="scroll-mt-24">
              <h2 className="mb-3 font-[family-name:var(--font-heading)] text-lg font-semibold text-foreground">
                Mushrooms That Look Like {titleName(species.commonName)}
              </h2>
              <ComparisonDisclaimer />
              <div className="space-y-3">
                {species.lookAlikes.map((la) => {
                  const linkedSpecies = la.slug ? getSpeciesBySlug(la.slug) : undefined;
                  const laImage = linkedSpecies && linkedSpecies.images.length > 0
                    ? `/images/species/${la.slug}/${linkedSpecies.images[0].filename}`
                    : la.image && existsSync(path.join(process.cwd(), "public", imgBase, la.image)) ? `${imgBase}/${la.image}` : undefined;
                  // The photo is the linked species' own, so name that species when the entry covers a wider group.
                  const laAlt = linkedSpecies && !la.name.includes(linkedSpecies.scientificName) && !la.name.includes(linkedSpecies.commonName)
                    ? `${linkedSpecies.commonName} (${linkedSpecies.scientificName})`
                    : (laImage && la.imageAlt) || la.name;
                  const laCredit = linkedSpecies ? linkedSpecies.images[0] : la.imageCredit;
                  return (
                  <div key={la.name} className="overflow-hidden rounded-lg border border-border bg-card">
                    {/* The text moves under the photos when large text leaves it less than 12rem beside them */}
                    <div className="flex flex-col sm:flex-row sm:flex-wrap gap-0">
                      <div className="grid grid-cols-[repeat(auto-fit,minmax(min(100%,8rem),1fr))] sm:w-72 sm:max-w-full flex-shrink-0">
                        <figure className="m-0">
                          <MarkedPhoto
                            src={species.images[0] ? `${imgBase}/${species.images[0].filename}` : undefined}
                            alt={species.commonName}
                            {...markFor(species)}
                            className="aspect-square"
                          />
                          <figcaption className="px-2 py-1 text-[11px] text-muted-foreground">{titleName(species.commonName)}</figcaption>
                        </figure>
                        <figure className="m-0">
                          <MarkedPhoto src={laImage} alt={laAlt} {...markFor(linkedSpecies)} className="aspect-square" />
                          <figcaption className="px-2 py-1 text-[11px] text-muted-foreground [overflow-wrap:anywhere]">
                            Look-alike
                            {laImage && laCredit && (
                              <span className="block">
                                Photo:{" "}
                                <a href={laCredit.sourceUrl} target="_blank" rel="noopener noreferrer" className="text-primary hover:underline">
                                  {laCredit.author}, {laCredit.source}
                                </a>{" "}
                                &middot;{" "}
                                {laCredit.licenseUrl ? (
                                  <a href={laCredit.licenseUrl} target="_blank" rel="noopener noreferrer" className="text-primary hover:underline">
                                    {laCredit.license}
                                  </a>
                                ) : (
                                  laCredit.license
                                )}
                              </span>
                            )}
                          </figcaption>
                        </figure>
                      </div>
                      <div className="flex flex-col justify-center p-3 sm:min-w-0 sm:flex-1 sm:basis-48">
                        {la.slug && linkedSpecies ? (
                          <Link href={`/mushrooms/${la.slug}`} className="text-sm font-semibold text-primary hover:underline">
                            {la.name}
                          </Link>
                        ) : (
                          <h3 className="text-sm font-semibold text-foreground">{la.name}</h3>
                        )}
                        <p className="mt-1 text-xs leading-relaxed text-foreground/80">{la.distinction}</p>
                        {la.slug && linkedSpecies && (
                          <Link
                            href={`/compare/${[species.slug, la.slug].sort().join("-vs-")}`}
                            className="mt-2 inline-flex items-center gap-1 text-xs font-semibold text-primary hover:underline"
                          >
                            Side-by-side comparison &rarr;
                          </Link>
                        )}
                        {la.externalUrl && (
                          <a
                            href={la.externalUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="mt-2 inline-flex items-center gap-1 text-xs text-primary hover:underline [overflow-wrap:anywhere]"
                          >
                            Read more on {la.externalSource} &rarr;
                          </a>
                        )}
                      </div>
                    </div>
                  </div>
                  );
                })}
              </div>
            </section>
          )}

          {/* Edibility warning */}
          <section className="rounded-xl border border-orange-800/30 bg-orange-950/20 p-4">
            <h2 className="mb-1 font-[family-name:var(--font-heading)] text-base font-semibold text-orange-300">
              {species.edibility === "deadly" ? `Why ${titleName(species.commonName)} Is Deadly`
                : species.edibility === "toxic" || species.edibility === "psychoactive" ? `Is ${titleName(species.commonName)} Safe to Eat?`
                : species.edibility === "inedible" ? `${titleName(species.commonName)} Edibility`
                : species.lookalikeWarning ? `Is It Safe to Eat a Wild ${titleName(species.commonName)}?`
                : `Is ${titleName(species.commonName)} Edible?`}
            </h2>
            <p className="text-sm text-foreground/80">{species.edibilityNote}</p>
            <p className="mt-2 text-xs text-muted-foreground">
              Always verify with local experts before consuming wild mushrooms.
            </p>
          </section>

          {/* Scan entry point: possible matches only, never an eating decision */}
          <TryAndUpgrade campaign={species.slug} />

          {/* Related Species */}
          {(() => {
            const others = allSpecies.filter((s) => s.slug !== species.slug);
            const related: typeof others = [];
            const used = new Set<string>();

            // 1. Same genus (max 2)
            const sameGenus = others.filter((s) => s.taxonomy.genus === species.taxonomy.genus);
            for (const s of sameGenus) {
              if (related.length >= 2) break;
              related.push(s);
              used.add(s.slug);
            }

            // 2. Look-alike species in our DB (max 1)
            for (const la of species.lookAlikes) {
              if (related.length >= 3) break;
              if (la.slug && !used.has(la.slug)) {
                const match = others.find((s) => s.slug === la.slug);
                if (match) { related.push(match); used.add(match.slug); }
              }
            }

            // 3. Same edibility category
            const sameEdibility = others.filter((s) => s.edibility === species.edibility && !used.has(s.slug));
            for (const s of sameEdibility) {
              if (related.length >= 4) break;
              related.push(s);
              used.add(s.slug);
            }

            // 4. Hash-based fallback for remaining slots
            if (related.length < 4) {
              const hash = species.slug.split("").reduce((a, c) => a + c.charCodeAt(0), 0);
              const remaining = others.filter((s) => !used.has(s.slug))
                .sort((a, b) => {
                  const ha = a.slug.split("").reduce((acc, c) => acc + c.charCodeAt(0), 0);
                  const hb = b.slug.split("").reduce((acc, c) => acc + c.charCodeAt(0), 0);
                  return ((ha * hash) % 997) - ((hb * hash) % 997);
                });
              for (const s of remaining) {
                if (related.length >= 4) break;
                related.push(s);
              }
            }
            // Text-only extras: next same-genus, then same-edibility species not
            // already shown as cards. Densifies the internal link graph without
            // changing the card layout.
            const moreLinks: typeof others = [];
            for (const s of [...sameGenus, ...sameEdibility, ...others]) {
              if (moreLinks.length >= 6) break;
              if (!used.has(s.slug)) {
                moreLinks.push(s);
                used.add(s.slug);
              }
            }

            return related.length > 0 ? (
              <section>
                <h2 className="mb-3 font-[family-name:var(--font-heading)] text-lg font-semibold text-foreground">
                  Similar Mushroom Species
                </h2>
                <div className="grid grid-cols-2 gap-3">
                  {related.map((r) => (
                    <Link
                      key={r.slug}
                      href={`/mushrooms/${r.slug}`}
                      className="group overflow-hidden rounded-lg border border-border bg-card transition hover:border-primary/50"
                    >
                      {getCardImage(r) ? (
                        <img
                          src={getCardImage(r)!.src}
                          alt={getCardImage(r)!.alt}
                          className="aspect-[3/2] w-full object-contain bg-black/40 object-center transition group-hover:scale-105"
                          loading="lazy"
                        />
                      ) : (
                        <div className="flex aspect-[3/2] items-center justify-center bg-[#1a1a1a]">
                          <span className="text-xs text-muted-foreground">No image</span>
                        </div>
                      )}
                      <div className="p-2">
                        <p className="text-sm font-semibold text-foreground">{r.commonName}</p>
                        <p className="text-xs italic text-muted-foreground">{r.scientificName}</p>
                      </div>
                    </Link>
                  ))}
                </div>
                {moreLinks.length > 0 && (
                  <div className="mt-3 flex flex-wrap gap-2">
                    {moreLinks.map((m) => (
                      <Link
                        key={m.slug}
                        href={`/mushrooms/${m.slug}`}
                        className="rounded-full border border-border bg-card px-3 py-1 text-xs text-foreground/70 transition hover:border-primary/50 hover:text-primary"
                      >
                        {m.commonName}
                      </Link>
                    ))}
                  </div>
                )}
              </section>
            ) : null;
          })()}

          {/* SEO keyword footer: common search queries for this species */}
          {species.seoQueries && species.seoQueries.length > 0 && (
            <section className="border-t border-border pt-4">
              <h3 className="mb-2 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                People also search for
              </h3>
              <div className="flex flex-wrap gap-2">
                {species.seoQueries.map((q) => (
                  <span key={q} className="rounded-full bg-muted px-3 py-1 text-xs text-muted-foreground [overflow-wrap:anywhere]">
                    {q}
                  </span>
                ))}
              </div>
            </section>
          )}
        </div>

        {/* Sidebar */}
        <aside className="space-y-3 lg:sticky lg:top-4 lg:self-start">
          <div className="rounded-xl border border-border bg-card p-4">
            <h3 className="mb-2 text-xs font-semibold uppercase tracking-wider text-primary">Quick Facts</h3>
            <dl className="space-y-2 text-xs">
              <div>
                <dt className="text-muted-foreground">Habitat</dt>
                <dd className="text-foreground/90">{species.habitat}</dd>
              </div>
              <div className="border-t border-border pt-2">
                <dt className="text-muted-foreground">Season</dt>
                <dd className="text-foreground/90">{species.season}</dd>
              </div>
              <div className="border-t border-border pt-2">
                <dt className="text-muted-foreground">Range</dt>
                <dd className="text-foreground/90">{species.range}</dd>
              </div>
            </dl>

            <h3 className="mb-2 mt-4 text-xs font-semibold uppercase tracking-wider text-primary">Taxonomy</h3>
            <dl className="space-y-1 text-xs">
              {Object.entries(species.taxonomy).map(([key, val]) => (
                <div key={key} className="flex flex-wrap justify-between [overflow-wrap:anywhere]">
                  <dt className="capitalize text-muted-foreground">{key}</dt>
                  <dd className="text-foreground/90">{val}</dd>
                </div>
              ))}
            </dl>
          </div>

          {/* JSON-LD */}
          <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{
              __html: JSON.stringify({
                "@context": "https://schema.org",
                "@type": "Taxon",
                name: species.scientificName,
                alternateName: species.commonName,
                image: species.images.length > 0
                  ? `https://guide.orangutany.com/images/species/${species.slug}/${species.images[0].filename}`
                  : undefined,
                description: sharedSummary(species),
                parentTaxon: {
                  "@type": "Taxon",
                  name: species.taxonomy.genus,
                  taxonRank: "genus",
                },
              }),
            }}
          />
          {/* FAQ JSON-LD */}
          <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{ __html: JSON.stringify(speciesFaqSchema(species)) }}
          />
          {/* Breadcrumb JSON-LD */}
          <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{ __html: JSON.stringify(speciesBreadcrumbSchema(species)) }}
          />
        </aside>
      </div>
    </article>
  );
}
