import type { Metadata } from "next";
import Link from "next/link";
import { LocalList, LocalSources } from "@/components/local/local-list";

export const metadata: Metadata = {
  title: "Mushrooms Documented Around Toronto and the GTA (With Photos)",
  description:
    "Twelve wild mushrooms documented around Toronto and the Greater Toronto Area since 2015, with photos, habitat, typical season and look-alike comparisons.",
  alternates: { canonical: "/ontario/toronto-gta" },
};

export default function TorontoPage() {
  return (
    <article className="mx-auto max-w-6xl px-6 py-8">
      <header className="mb-6 max-w-3xl">
        <p className="text-sm"><Link href="/ontario" className="text-primary hover:underline">Ontario</Link> / Toronto and the GTA</p>
        <h1 className="mt-1 font-[family-name:var(--font-heading)] text-3xl font-bold text-foreground">Mushrooms documented around Toronto</h1>
        <p className="mt-3 text-base text-foreground/80">
          Twelve species from our guide with the most public sighting records around Toronto and the Greater Toronto Area since
          2015, sorted by number of records. Ravines, parks and woodlots across the city hold far more species than this.
        </p>
      </header>
      <LocalList scope="gta" limit={12} />
      <div className="mt-8"><LocalSources scope="gta" /></div>
      <p className="mt-6 text-xs text-muted-foreground">
        Picking in Toronto parks and conservation areas is often restricted. Check local rules, and never eat a wild mushroom
        based on a list, a photo or a scan.
      </p>
    </article>
  );
}
