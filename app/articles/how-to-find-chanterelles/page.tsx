import type { Metadata } from "next";
import Link from "next/link";
import { Breadcrumb, breadcrumbJsonLd } from "@/components/shared/breadcrumb";
import { CreditedPhoto } from "@/components/library/credited-photo";
import { ComparisonDisclaimer } from "@/components/species/safety-mark";
import { TryAndUpgrade } from "@/components/conversion/try-and-upgrade";
import regions from "@/data/local/regions.json";
import { getSpeciesBySlug } from "@/data/species";
import { peakText, regionName } from "@/lib/regions";

const slug = "how-to-find-chanterelles";
const title = "How to Find Chanterelles: Where, When and the Look-Alikes to Avoid";
const description =
  "Where chanterelles grow, which chanterelle species live in your region, when they peak, and how to tell them from the poisonous Jack O'Lantern and the False Chanterelle.";

export const metadata: Metadata = { title, description, alternates: { canonical: `/articles/${slug}` }, openGraph: { title, description } };
const jsonLd = {
  "@context": "https://schema.org", "@type": "Article", headline: title, description,
  author: { "@type": "Person", name: "Varun Vaid", url: "https://guide.orangutany.com/authors/varun-vaid" },
  publisher: { "@type": "Organization", name: "Orangutany", url: "https://orangutany.com" },
  mainEntityOfPage: { "@type": "WebPage", "@id": `https://guide.orangutany.com/articles/${slug}` },
};
const bc = breadcrumbJsonLd([{ name: "Articles", url: "/articles" }, { name: "How to Find Chanterelles", url: `/articles/${slug}` }]);
const H2 = "mt-10 font-[family-name:var(--font-heading)] text-2xl font-semibold text-foreground";
const P = "mt-3 text-base leading-relaxed text-foreground/85";
const KINDS = ["cantharellus-cibarius", "cantharellus-formosus", "cantharellus-cinnabarinus", "craterellus-tubaeformis"];

export default function ChanterelleArticle() {
  const rows = KINDS.flatMap((k) => regions.regions.map((r) => ({ r, k, x: r.species.find((s) => s.slug === k) })).filter((v) => v.x))
    .sort((a, b) => b.x!.records - a.x!.records);
  return (
    <article className="mx-auto max-w-3xl px-6 py-6">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(bc) }} />
      <Breadcrumb items={[{ label: "Articles", href: "/articles" }, { label: "How to Find Chanterelles" }]} />
      <h1 className="mt-4 font-[family-name:var(--font-heading)] text-3xl font-bold text-foreground sm:text-4xl">How to find chanterelles</h1>
      <p className="mt-2 text-sm text-muted-foreground">By <Link href="/authors/varun-vaid" className="text-primary hover:underline">Varun Vaid</Link> · Updated December 2026</p>

      <div className="mt-6 rounded-xl border border-primary/30 bg-primary/5 p-4">
        <p className="text-sm font-semibold text-primary">Short answer</p>
        <p className="mt-1 text-base text-foreground/90">
          Look on the ground, never on wood, under oak, beech, spruce, fir or pine, in mossy, well-drained spots, from early summer to
          autumn (peak July to September). A true chanterelle has blunt, forked ridges running down the stem instead of thin gills.
        </p>
      </div>
      <div className="mt-6"><CreditedPhoto slug="cantharellus-cibarius" file="01-field.jpg" caption="Golden Chanterelle (Cantharellus cibarius) in moss." /></div>

      <h2 className={H2}>Where chanterelles grow</h2>
      <p className={P}>
        Chanterelles grow from the soil in partnership with tree roots: hardwoods such as oak and beech, and conifers such as spruce,
        fir and pine. They like moss, good drainage, trail edges, slopes and stream banks. If it is growing on a log or stump, it is
        not a chanterelle. But growing from soil does not rule out the poisonous Jack O&apos;Lantern: it also
        grows from buried roots, so it can look as if it comes from the ground. Check the underside too. No single feature is proof.
      </p>

      <h2 className={H2}>Which chanterelle lives near you</h2>
      <p className={P}>
        &quot;Chanterelle&quot; covers several species, and the one you find depends on where you live. In the Pacific Northwest it is
        mostly the Pacific Golden Chanterelle; in eastern North America you also find the small red Cinnabar Chanterelle; in Europe it
        is the Golden Chanterelle. Public sighting records show where each gets recorded most:
      </p>
      <div className="mt-4 overflow-x-auto">
        <table className="w-full text-sm">
          <thead><tr className="border-b border-border text-left text-muted-foreground"><th className="py-2 pr-4">Species</th><th className="py-2 pr-4">Region</th><th className="py-2 pr-4">Records since 2015</th><th className="py-2">Peak</th></tr></thead>
          <tbody>
            {rows.map(({ r, k, x }) => (
              <tr key={k + r.slug} className="border-b border-border/40">
                <td className="py-2 pr-4"><Link href={`/mushrooms/${k}`} className="text-primary hover:underline">{getSpeciesBySlug(k)?.commonName}</Link></td>
                <td className="py-2 pr-4">{regionName(r)}</td>
                <td className="py-2 pr-4">{x!.records.toLocaleString("en")}</td>
                <td className="py-2">{peakText(x!.peak) || "—"}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="mt-2 text-xs text-muted-foreground">Source: GBIF occurrence records (mostly iNaturalist observations), 2015–2026, retrieved 19 December 2026. Counts reflect where people look as much as where chanterelles grow.</p>

      <h2 className={H2}>When to look</h2>
      <p className={P}>
        June through November in most of the Northern Hemisphere, peaking July to September: earlier in the south, later at higher
        elevations. They often appear a few days after a good soaking rain in warm weather. See <Link href="/season/august" className="text-primary hover:underline">what else is out in August</Link>.
      </p>

      <h2 className={H2}>How to recognise a chanterelle</h2>
      <ul className="mt-3 list-disc space-y-2 pl-5 text-base text-foreground/85">
        <li><strong>Underside:</strong> blunt, forked ridges (&quot;false gills&quot;) that run down the stem, like veins or wrinkles. Thin, blade-like gills mean it is something else.</li>
        <li><strong>Cap:</strong> 2–12 cm, egg-yolk yellow to golden orange, turning wavy and funnel-shaped with age.</li>
        <li><strong>Stem:</strong> solid (not hollow), the same colour as the cap, with white flesh inside when snapped.</li>
        <li><strong>Smell:</strong> fruity, often described as apricot.</li>
      </ul>
      <div className="mt-5 grid gap-4 sm:grid-cols-2">
        <CreditedPhoto slug="cantharellus-cibarius" file="05-field.jpg" caption="Underside: blunt, forked ridges running down the stem." />
        <CreditedPhoto slug="cantharellus-cibarius" file="02-field.jpg" caption="Young chanterelles coming up through moss." />
      </div>

      <h2 className={H2}>Chanterelle look-alikes</h2>
      <ComparisonDisclaimer className="mt-4" />
      <div className="grid gap-4 sm:grid-cols-2">
        <CreditedPhoto slug="cantharellus-cibarius" file="05-field.jpg" caption="Chanterelle: on soil, blunt forked ridges, solid stem." />
        <CreditedPhoto slug="omphalotus-olearius" caption="Jack O'Lantern: in clusters on wood or buried roots, true sharp gills, orange flesh inside. Poisonous." />
      </div>
      <div className="mt-4 grid gap-4 sm:grid-cols-2">
        <CreditedPhoto slug="cantharellus-cibarius" file="03-field.jpg" caption="Chanterelle: yolk-yellow, solid white flesh." />
        <CreditedPhoto slug="hygrophoropsis-aurantiaca" caption="False Chanterelle: more orange, thin crowded true gills that fork, often softer and on woody debris." />
      </div>
      <p className={P}>
        Full comparisons: <Link href="/compare/cantharellus-cibarius-vs-omphalotus-olearius" className="text-primary hover:underline">Chanterelle vs Jack O&apos;Lantern</Link> ·{" "}
        <Link href="/mushrooms/cantharellus-cibarius#look-alikes" className="text-primary hover:underline">all chanterelle look-alikes</Link> ·{" "}
        <Link href="/mushrooms/genus/cantharellus" className="text-primary hover:underline">Cantharellus species</Link>.
      </p>

      <h2 className={H2}>Before you pick</h2>
      <ul className="mt-3 list-disc space-y-2 pl-5 text-base text-foreground/85">
        <li>Check the rules where you are. Many parks and reserves restrict or ban picking.</li>
        <li>Cut or pinch the stem cleanly and leave small ones to grow.</li>
        <li>Never eat a wild mushroom unless an experienced local identifier has confirmed it.</li>
      </ul>
      <TryAndUpgrade campaign={slug} />
    </article>
  );
}
