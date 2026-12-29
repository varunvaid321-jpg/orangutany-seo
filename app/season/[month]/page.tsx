import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { allSpecies } from "@/data/species";
import { MONTHS, monthLabel, monthsOf, type MonthSlug } from "@/lib/months";
import { SpeciesCard } from "@/components/library/species-card";
import { TryAndUpgrade } from "@/components/conversion/try-and-upgrade";
import type { SpeciesRecord } from "@/lib/types";

export const dynamicParams = false;
export function generateStaticParams() { return MONTHS.map((month) => ({ month })); }

function inMonth(m: MonthSlug) {
  const i = MONTHS.indexOf(m);
  return allSpecies.filter((s) => monthsOf(s).has(i));
}

export async function generateMetadata({ params }: { params: Promise<{ month: string }> }): Promise<Metadata> {
  const m = (await params).month as MonthSlug;
  if (!MONTHS.includes(m)) return {};
  const n = inMonth(m).length;
  return {
    title: `Mushrooms in Season in ${monthLabel(m)}: ${n} Wild Species With Photos`,
    description: `What mushrooms grow in ${monthLabel(m)}? ${n} wild species from our guide that fruit in ${monthLabel(m)} in the Northern Hemisphere, with photos, look-alikes and edibility marks.`,
    alternates: { canonical: `/season/${m}` },
  };
}

function Group({ title, items, note }: { title: string; items: SpeciesRecord[]; note?: string }) {
  if (!items.length) return null;
  return (
    <section className="mt-8">
      <h2 className="font-[family-name:var(--font-heading)] text-xl font-semibold text-foreground">{title} <span className="text-sm font-normal text-muted-foreground">({items.length})</span></h2>
      {note && <p className="mt-1 text-sm text-foreground/75">{note}</p>}
      <ul className="mt-3 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {items.map((s) => <SpeciesCard key={s.slug} s={s} detail={<p className="text-sm text-foreground/80">{s.season.split(/(?<=\.)\s/)[0]}</p>} />)}
      </ul>
    </section>
  );
}

export default async function MonthPage({ params }: { params: Promise<{ month: string }> }) {
  const m = (await params).month as MonthSlug;
  if (!MONTHS.includes(m)) notFound();
  const i = MONTHS.indexOf(m);
  const sp = inMonth(m).sort((a, b) => a.commonName.localeCompare(b.commonName));
  const prev = MONTHS[(i + 11) % 12], next = MONTHS[(i + 1) % 12];
  const dangerous = sp.filter((s) => s.edibility === "deadly" || s.edibility === "toxic").sort((a, b) => (a.edibility === "deadly" ? 0 : 1) - (b.edibility === "deadly" ? 0 : 1) || a.commonName.localeCompare(b.commonName));
  const edible = sp.filter((s) => s.edibility === "edible" || s.edibility === "edible-with-caution");
  const other = sp.filter((s) => s.edibility === "inedible" || s.edibility === "psychoactive" || s.edibility === "unknown");
  return (
    <article className="mx-auto max-w-6xl px-6 py-8">
      <nav className="mb-2 flex flex-wrap justify-between gap-x-3 text-sm">
        <Link href={`/season/${prev}`} className="text-primary hover:underline">&larr; {monthLabel(prev)}</Link>
        <Link href="/season" className="text-primary hover:underline">All months</Link>
        <Link href={`/season/${next}`} className="text-primary hover:underline">{monthLabel(next)} &rarr;</Link>
      </nav>
      <header className="max-w-3xl">
        <h1 className="font-[family-name:var(--font-heading)] text-3xl font-bold text-foreground">Mushrooms in season in {monthLabel(m)}</h1>
        <p className="mt-3 text-base text-foreground/80">
          {sp.length} species in our guide fruit in {monthLabel(m)} in the Northern Hemisphere, based on the season described on each
          species page. Timing shifts with latitude, elevation and the weather, so treat this as a starting point.
        </p>
      </header>
      <Group title={`Poisonous mushrooms out in ${monthLabel(m)}`} items={dangerous} note="Learn these first. Several look like edible species fruiting at the same time." />
      <Group title={`Edible mushrooms in season in ${monthLabel(m)}`} items={edible} note="Every edible species here has look-alikes. Check every feature, and if in doubt, leave it." />
      <Group title="Other species you may see" items={other} />
      <TryAndUpgrade campaign={`season-${m}`} />
    </article>
  );
}
