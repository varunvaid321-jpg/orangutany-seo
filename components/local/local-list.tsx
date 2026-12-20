import Link from "next/link";
import { getSpeciesBySlug } from "@/data/species";
import { getCardImage } from "@/lib/card-image";
import local from "@/data/local/ontario.json";
import { SafetyMark } from "@/components/species/safety-mark";
import { ScanLink } from "@/components/species/scan-link";

type Scope = "ontario" | "gta";

/** First sentence of a species' habitat text, for compact cards. */
function shortHabitat(h: string) {
  const first = h.split(/(?<=\.)\s/)[0];
  return first.length > 160 ? first.slice(0, 157).trimEnd() + "…" : first;
}

export function LocalList({ scope, limit }: { scope: Scope; limit: number }) {
  const key = scope === "gta" ? "gtaRecords" : "ontarioRecords";
  const rows = [...local.species]
    .filter((r) => r[key] > 0 && getSpeciesBySlug(r.slug))
    .sort((a, b) => b[key] - a[key])
    .slice(0, limit);

  return (
    <div className="space-y-4">
      <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {rows.map((r) => {
          const s = getSpeciesBySlug(r.slug)!;
          const img = getCardImage(s);
          const compare = s.lookAlikes.find((la) => la.slug && getSpeciesBySlug(la.slug));
          return (
            <li key={r.slug} className="flex flex-col overflow-hidden rounded-xl border border-border bg-card">
              <Link href={`/mushrooms/${s.slug}`} className="relative block">
                {img && <img src={img.src} alt={img.alt} className="aspect-[3/2] w-full object-contain bg-black/40" loading="lazy" />}
                <SafetyMark edibility={s.lookalikeWarning ? "edible-with-caution" : s.edibility} label={s.lookalikeWarning ? "Deadly look-alike" : undefined} />
              </Link>
              <div className="flex flex-1 flex-col gap-2 p-4">
                <div>
                  <Link href={`/mushrooms/${s.slug}`} className="font-[family-name:var(--font-heading)] text-lg font-semibold text-foreground hover:text-primary">
                    {s.commonName}
                  </Link>
                  <p className="text-sm italic text-muted-foreground">{s.scientificName}</p>
                </div>
                <dl className="grid grid-cols-[auto_1fr] gap-x-3 gap-y-1 text-sm">
                  <dt className="text-muted-foreground">Habitat</dt>
                  <dd className="text-foreground/85">{shortHabitat(s.habitat)}</dd>
                  <dt className="text-muted-foreground">Season</dt>
                  <dd className="text-foreground/85">{r.fruiting ?? "Spread through the year"}</dd>
                  <dt className="text-muted-foreground">Records</dt>
                  <dd className="text-foreground/85">{r[key].toLocaleString("en-CA")} since 2015</dd>
                </dl>
                <div className="mt-auto flex flex-wrap gap-x-4 gap-y-1 pt-2 text-sm">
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
      <ScanLink campaign={`local-${scope}`} />
    </div>
  );
}

export function LocalSources({ scope }: { scope: Scope }) {
  const m = local.meta;
  return (
    <section className="rounded-xl border border-border bg-card p-4 text-sm text-foreground/80">
      <h2 className="mb-2 font-[family-name:var(--font-heading)] text-base font-semibold text-foreground">About this data</h2>
      <ul className="list-disc space-y-1 pl-5">
        <li>Source: {m.source}, via the <a className="text-primary hover:underline" href="https://www.gbif.org/occurrence/search?country=CA&state_province=Ontario&taxon_key=5&year=2015,2026" target="_blank" rel="noopener noreferrer">GBIF occurrence search</a>.</li>
        <li>Date range: {m.dateRange}. Retrieved {m.retrieved}.</li>
        <li>Area: {scope === "gta" ? m.gtaBoundary : m.ontarioBoundary}.</li>
        <li>Season: {m.fruitingMethod}. Long-lived brackets are recorded most of the year.</li>
        <li>Record counts reflect where people look and photograph as much as what grows, so this list is not a ranking of how common each mushroom is. It is limited to species in our guide.</li>
        <li>We show province and city-level areas only, never exact locations.</li>
      </ul>
    </section>
  );
}
