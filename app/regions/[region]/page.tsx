import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getSpeciesBySlug } from "@/data/species";
import { regions, regionMeta, regionName, peakText, regionHref } from "@/lib/regions";
import { SpeciesCard } from "@/components/library/species-card";
import { TryAndUpgrade } from "@/components/conversion/try-and-upgrade";

export const dynamicParams = false;
export function generateStaticParams() {
  return regions.filter((r) => r.slug !== "ontario").map((r) => ({ region: r.slug }));
}
const find = (slug: string) => regions.find((r) => r.slug === slug && slug !== "ontario");

export async function generateMetadata({ params }: { params: Promise<{ region: string }> }): Promise<Metadata> {
  const r = find((await params).region);
  if (!r) return {};
  const n = r.species.length, name = regionName(r);
  return {
    title: `Wild Mushrooms Documented in ${name}: ${n} Species With Photos`,
    description: `${n} wild mushrooms with the most public sighting records in ${name}, ${r.country}, since 2015, with photos, peak months, look-alikes and edibility marks.`,
    alternates: { canonical: `/regions/${r.slug}` },
  };
}

export default async function RegionPage({ params }: { params: Promise<{ region: string }> }) {
  const r = find((await params).region);
  if (!r) notFound();
  const name = regionName(r);
  const rows = r.species.map((x) => ({ ...x, s: getSpeciesBySlug(x.slug)! }));
  const danger = rows.filter((x) => x.s.edibility === "deadly" || x.s.edibility === "toxic");
  const others = regions.filter((o) => o.country === r.country && o.slug !== r.slug);
  return (
    <article className="mx-auto max-w-6xl px-6 py-8">
      <header className="mb-6 max-w-3xl">
        <p className="text-sm"><Link href="/regions" className="text-primary hover:underline">Regions</Link> / {r.country} / {name}</p>
        <h1 className="mt-1 font-[family-name:var(--font-heading)] text-3xl font-bold text-foreground">Wild mushrooms documented in {name}</h1>
        <p className="mt-3 text-base text-foreground/80">
          {rows.length} species from our guide with the most public sighting records in {name} since 2015, sorted by number of records.
          {danger.length ? ` ${danger.length} of them are toxic or deadly.` : ""}
        </p>
      </header>
      <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {rows.map((x) => (
          <SpeciesCard key={x.slug} s={x.s} detail={
            <dl className="grid grid-cols-[auto_1fr] gap-x-3 gap-y-1 text-sm">
              {x.peak && (<><dt className="text-muted-foreground">Peak</dt><dd className="text-foreground/85">{peakText(x.peak)}</dd></>)}
              <dt className="text-muted-foreground">Records</dt><dd className="text-foreground/85">{x.records.toLocaleString("en")} since 2015</dd>
            </dl>
          } />
        ))}
      </ul>
      <section className="mt-8 rounded-xl border border-border bg-card p-4 text-sm text-foreground/80">
        <h2 className="mb-2 font-[family-name:var(--font-heading)] text-base font-semibold text-foreground">About this data</h2>
        <ul className="list-disc space-y-1 pl-5">
          <li>Source: {regionMeta.source}. Date range: {regionMeta.dateRange}. Retrieved {regionMeta.retrieved}.</li>
          <li>{regionMeta.method}</li>
          <li>Record counts reflect where people look and photograph as much as what grows, so this is not a ranking of how common each mushroom is.</li>
          <li>We show regions only, never exact locations. Check local rules before picking anything.</li>
        </ul>
      </section>
      {others.length > 0 && (
        <p className="mt-6 text-sm">More in {r.country}: {others.map((o, i) => (<span key={o.slug}>{i ? " · " : ""}<Link href={regionHref(o.slug)} className="text-primary hover:underline">{regionName(o)}</Link></span>))}</p>
      )}
      <TryAndUpgrade campaign={`region-${r.slug}`} />
    </article>
  );
}
