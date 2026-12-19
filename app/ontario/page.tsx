import type { Metadata } from "next";
import Link from "next/link";
import { LocalList, LocalSources } from "@/components/local/local-list";

export const metadata: Metadata = {
  title: "Mushrooms Documented in Ontario: 15 Species With Photos and Seasons",
  description:
    "Fifteen wild mushrooms with the most public records in Ontario since 2015, with photos, habitat, typical season, look-alike comparisons and edibility marks.",
  alternates: { canonical: "/ontario" },
};

export default function OntarioPage() {
  return (
    <article className="mx-auto max-w-6xl px-6 py-8">
      <header className="mb-6 max-w-3xl">
        <h1 className="font-[family-name:var(--font-heading)] text-3xl font-bold text-foreground">Mushrooms documented in Ontario</h1>
        <p className="mt-3 text-base text-foreground/80">
          Fifteen species from our guide with the most public sighting records in Ontario since 2015, sorted by number of
          records. Each card links to the full species page and a look-alike comparison.
        </p>
        <p className="mt-2 text-sm">
          <Link href="/ontario/toronto-gta" className="font-semibold text-primary hover:underline">Mushrooms documented around Toronto and the GTA &rarr;</Link>
        </p>
      </header>
      <LocalList scope="ontario" limit={15} />
      <div className="mt-8"><LocalSources scope="ontario" /></div>
      <p className="mt-6 text-xs text-muted-foreground">
        Never eat a wild mushroom based on a list, a photo or a scan. Check with an experienced local identifier.
      </p>
    </article>
  );
}
