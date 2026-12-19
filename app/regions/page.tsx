import type { Metadata } from "next";
import Link from "next/link";
import { regions, regionName, regionHref } from "@/lib/regions";
import { TryAndUpgrade } from "@/components/conversion/try-and-upgrade";

export const metadata: Metadata = {
  title: "Wild Mushrooms by Region: Canada, USA, Italy and England",
  description: "See which wild mushrooms are documented most in Ontario, Quebec, British Columbia, Alberta, Michigan, New York, California, Washington, England and northern Italy.",
  alternates: { canonical: "/regions" },
};

export default function RegionsIndex() {
  const countries = [...new Set(regions.map((r) => r.country))];
  return (
    <article className="mx-auto max-w-5xl px-6 py-8">
      <h1 className="font-[family-name:var(--font-heading)] text-3xl font-bold text-foreground">Wild mushrooms by region</h1>
      <p className="mt-3 max-w-3xl text-base text-foreground/80">Species from our guide with the most public sighting records in each region since 2015.</p>
      {countries.map((c) => (
        <section key={c} className="mt-6">
          <h2 className="font-[family-name:var(--font-heading)] text-xl font-semibold text-foreground">{c}</h2>
          <ul className="mt-2 grid grid-cols-2 gap-3 sm:grid-cols-4">
            {regions.filter((r) => r.country === c).map((r) => (
              <li key={r.slug}><Link href={regionHref(r.slug)} className="block rounded-xl border border-border bg-card p-4 hover:border-primary"><p className="font-semibold text-foreground">{regionName(r)}</p><p className="text-sm text-muted-foreground">{r.species.length} species</p></Link></li>
            ))}
          </ul>
        </section>
      ))}
      <TryAndUpgrade campaign="regions-index" />
    </article>
  );
}
