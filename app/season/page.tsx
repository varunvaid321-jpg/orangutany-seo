import type { Metadata } from "next";
import Link from "next/link";
import { allSpecies } from "@/data/species";
import { MONTHS, monthLabel, monthsOf } from "@/lib/months";
import { TryAndUpgrade } from "@/components/conversion/try-and-upgrade";

export const metadata: Metadata = {
  title: "Mushroom Season Calendar: What Grows Each Month",
  description: "A month-by-month calendar of wild mushrooms in the Northern Hemisphere, with photos, look-alikes and edibility for each species.",
  alternates: { canonical: "/season" },
};

export default function SeasonIndex() {
  return (
    <article className="mx-auto max-w-5xl px-6 py-8">
      <h1 className="font-[family-name:var(--font-heading)] text-3xl font-bold text-foreground">Mushroom season calendar</h1>
      <p className="mt-3 max-w-3xl text-base text-foreground/80">Pick a month to see which species in our guide fruit then in the Northern Hemisphere.</p>
      <ul className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
        {MONTHS.map((m, i) => (
          <li key={m}>
            <Link href={`/season/${m}`} className="block rounded-xl border border-border bg-card p-4 hover:border-primary">
              <p className="font-semibold text-foreground">{monthLabel(m)}</p>
              <p className="text-sm text-muted-foreground">{allSpecies.filter((s) => monthsOf(s).has(i)).length} species</p>
            </Link>
          </li>
        ))}
      </ul>
      <TryAndUpgrade campaign="season-index" />
    </article>
  );
}
