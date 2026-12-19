import type { Metadata } from "next";
import Link from "next/link";
import { Breadcrumb, breadcrumbJsonLd } from "@/components/shared/breadcrumb";
import { CreditedPhoto } from "@/components/library/credited-photo";
import { ComparisonDisclaimer } from "@/components/species/safety-mark";
import { TryAndUpgrade } from "@/components/conversion/try-and-upgrade";
import regions from "@/data/local/regions.json";
import { peakText, regionName } from "@/lib/regions";

const slug = "how-to-find-porcini";
const title = "How to Find Porcini: Where, When and How to Be Sure (With Photos)";
const description =
  "Where porcini (Boletus edulis) grow, which trees to look under, when the season peaks in your region, and how to tell them from bitter and toxic look-alike boletes.";

export const metadata: Metadata = { title, description, alternates: { canonical: `/articles/${slug}` }, openGraph: { title, description } };

const jsonLd = {
  "@context": "https://schema.org", "@type": "Article", headline: title, description,
  author: { "@type": "Person", name: "Varun Vaid", url: "https://guide.orangutany.com/authors/varun-vaid" },
  publisher: { "@type": "Organization", name: "Orangutany", url: "https://orangutany.com" },
  mainEntityOfPage: { "@type": "WebPage", "@id": `https://guide.orangutany.com/articles/${slug}` },
};
const bc = breadcrumbJsonLd([{ name: "Articles", url: "/articles" }, { name: "How to Find Porcini", url: `/articles/${slug}` }]);

const H2 = "mt-10 font-[family-name:var(--font-heading)] text-2xl font-semibold text-foreground";
const P = "mt-3 text-base leading-relaxed text-foreground/85";

export default function PorciniArticle() {
  const rows = regions.regions
    .map((r) => ({ r, x: r.species.find((s) => s.slug === "boletus-edulis") }))
    .filter((v) => v.x)
    .sort((a, b) => b.x!.records - a.x!.records);
  return (
    <article className="mx-auto max-w-3xl px-6 py-6">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(bc) }} />
      <Breadcrumb items={[{ label: "Articles", href: "/articles" }, { label: "How to Find Porcini" }]} />
      <h1 className="mt-4 font-[family-name:var(--font-heading)] text-3xl font-bold text-foreground sm:text-4xl">How to find porcini</h1>
      <p className="mt-2 text-sm text-muted-foreground">By <Link href="/authors/varun-vaid" className="text-primary hover:underline">Varun Vaid</Link> · Updated December 2026</p>

      <div className="mt-6 rounded-xl border border-primary/30 bg-primary/5 p-4">
        <p className="text-sm font-semibold text-primary">Short answer</p>
        <p className="mt-1 text-base text-foreground/90">
          Look under spruce, pine, birch, oak, beech or chestnut in late summer and autumn, usually August to November, a few days
          after warm rain. Confirm every find by the stem&apos;s fine raised net pattern and pores that do not turn blue when pressed.
        </p>
      </div>

      <div className="mt-6"><CreditedPhoto slug="boletus-edulis" file="01-classic.jpg" caption="Porcini (Boletus edulis): brown bun-like caps on thick, pale stems." /></div>

      <h2 className={H2}>Where porcini grow</h2>
      <p className={P}>
        Porcini live in partnership with tree roots, so you find them near the right trees, not on dead wood. In our guide&apos;s
        records they pair with spruce, pine, birch, beech, oak and chestnut, in coniferous and mixed forests, often along trails,
        clearings and forest edges, on well-drained, slightly acidic soil.
      </p>
      <p className={P}>
        They tend to come back to the same spots year after year, which is why foragers keep notes on where they found them. Start by
        walking the edges of mixed forest with those trees, slowly, scanning the moss and needles for a brown cap.
      </p>

      <h2 className={H2}>When to look</h2>
      <p className={P}>
        The main season is late summer through autumn, typically August to November, peaking in September and October across most of
        Europe and North America. In warmer Mediterranean climates a second flush can appear in spring. Public sighting records show
        where porcini get recorded most, and when:
      </p>
      <div className="mt-4 overflow-x-auto">
        <table className="w-full text-sm">
          <thead><tr className="border-b border-border text-left text-muted-foreground"><th className="py-2 pr-4">Region</th><th className="py-2 pr-4">Records since 2015</th><th className="py-2">Peak months</th></tr></thead>
          <tbody>
            {rows.map(({ r, x }) => (
              <tr key={r.slug} className="border-b border-border/40">
                <td className="py-2 pr-4"><Link href={r.slug === "ontario" ? "/ontario" : `/regions/${r.slug}`} className="text-primary hover:underline">{regionName(r)}</Link>, {r.country}</td>
                <td className="py-2 pr-4">{x!.records.toLocaleString("en")}</td>
                <td className="py-2">{peakText(x!.peak) || "Not enough data"}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="mt-2 text-xs text-muted-foreground">Source: GBIF occurrence records (mostly iNaturalist observations), 2015–2026, retrieved 19 December 2026. Counts reflect where people look as much as where porcini grow.</p>

      <h2 className={H2}>How to recognise a porcini</h2>
      <ul className="mt-3 list-disc space-y-2 pl-5 text-base text-foreground/85">
        <li><strong>Cap:</strong> 7–30 cm, pale tan to dark brown, bun-shaped when young and flattening with age; slightly sticky when wet.</li>
        <li><strong>Underside:</strong> no gills, a sponge of pores. White when young, then yellowish, then olive-green. The pores do not bruise blue when pressed.</li>
        <li><strong>Stem:</strong> thick and often bulbous, white to pale brown, with a fine raised net pattern (reticulation), strongest near the top.</li>
        <li><strong>Spore print:</strong> olive-brown to dark brown.</li>
      </ul>
      <div className="mt-5 grid gap-4 sm:grid-cols-2">
        <CreditedPhoto slug="boletus-edulis" file="04-steinpilz.jpg" caption="Mature porcini: brown cap, thick pale stem." />
        <CreditedPhoto slug="boletus-edulis" file="02-forest.jpg" caption="Young porcini with a rounded cap in moss." />
      </div>
      <p className="mt-2 text-xs text-muted-foreground">We don&apos;t yet have a verified close-up of the pore surface; see the species page for more views.</p>

      <h2 className={H2}>Porcini look-alikes</h2>
      <p className={P}>Several boletes share the brown cap and thick stem. Check the stem net and the pores on every one.</p>
      <ComparisonDisclaimer className="mt-4" />
      <div className="grid gap-4 sm:grid-cols-2">
        <CreditedPhoto slug="boletus-edulis" file="01-classic.jpg" caption="Porcini: white net on the stem, pores don't turn blue." />
        <CreditedPhoto slug="tylopilus-felleus" caption="Bitter Bolete: darker, brownish net on the stem; pores turn pinkish with age. Not poisonous but extremely bitter." />
      </div>
      <div className="mt-4 grid gap-4 sm:grid-cols-2">
        <CreditedPhoto slug="imleria-badia" caption="Bay Bolete: no white net on the stem, and the pores bruise blue-green when pressed." />
        <CreditedPhoto slug="rubroboletus-satanas" caption="Satan's Bolete: pale cap, red pores and a red-netted stem. Poisonous." />
      </div>
      <p className={P}>
        Full side-by-side details: <Link href="/mushrooms/boletus-edulis#look-alikes" className="text-primary hover:underline">porcini look-alikes</Link> ·{" "}
        <Link href="/mushrooms/genus/boletus" className="text-primary hover:underline">all Boletus species</Link>.
      </p>

      <h2 className={H2}>Before you pick</h2>
      <ul className="mt-3 list-disc space-y-2 pl-5 text-base text-foreground/85">
        <li>Check the rules where you are. Many parks and reserves restrict or ban picking, and some regions limit how much you can take.</li>
        <li>Take the whole mushroom out carefully so you can see the full stem, and leave small ones to grow.</li>
        <li>Never eat a wild mushroom unless an experienced local identifier has confirmed it.</li>
      </ul>

      <TryAndUpgrade campaign={slug} />
    </article>
  );
}
