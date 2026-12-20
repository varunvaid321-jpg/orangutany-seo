import { Metadata } from "next";
import Link from "next/link";

// Release candidate (Doof review) (SEO-ARTICLES-10 / 03). noindex, not in the article list or sitemap until approved.
export const metadata: Metadata = {
  title: "Where Funeral Bells Grow: Why a Wood Mushroom Can Look Like It Grows in Soil",
  description:
    "The deadly Funeral Bell (Galerina marginata) feeds on rotting wood, but that wood can be buried, mossed over or broken down to crumbs. Why 'it was growing in the ground' is not a safe clue.",
  alternates: { canonical: "/articles/funeral-bell-buried-wood" },
  openGraph: {
    title: "Where Funeral Bells Grow: Why a Wood Mushroom Can Look Like It Grows in Soil",
    description: "The deadly Funeral Bell (Galerina marginata) feeds on rotting wood, but that wood can be buried, mossed over or broken down to crumbs. Why 'it was growing in the ground' is not a safe clue.",
    type: "article",
    url: "/articles/funeral-bell-buried-wood",
    images: [{ url: "/articles/funeral-bell-buried-wood/hero-funeral-bell.jpg" }],
  },
  twitter: { card: "summary_large_image", title: "Where Funeral Bells Grow: Why a Wood Mushroom Can Look Like It Grows in Soil", description: "The deadly Funeral Bell (Galerina marginata) feeds on rotting wood, but that wood can be buried, mossed over or broken down to crumbs. Why 'it was growing in the ground' is not a safe clue.", images: ["/articles/funeral-bell-buried-wood/hero-funeral-bell.jpg"] },
};

const DIR = "/articles/funeral-bell-buried-wood";
const link = "text-primary underline-offset-2 hover:underline";
const ext = { target: "_blank", rel: "noopener noreferrer" } as const;
const L = {
  "CC BY-SA 4.0": "https://creativecommons.org/licenses/by-sa/4.0/",
  "CC BY-SA 3.0": "https://creativecommons.org/licenses/by-sa/3.0/",
  "CC BY-SA 2.0": "https://creativecommons.org/licenses/by-sa/2.0/",
} as const;
type Lic = keyof typeof L;
const h2 = "pt-4 font-[family-name:var(--font-heading)] text-2xl font-bold text-foreground";

function Photo({ src, w, h, alt, caption, author, file, license, priority }: { src: string; w: number; h: number; alt: string; caption: React.ReactNode; author: string; file: string; license: Lic; priority?: boolean }) {
  return (
    <figure className="my-8">
      <img src={`${DIR}/${src}`} width={w} height={h} alt={alt} className="h-auto w-full rounded-xl bg-black/40" loading={priority ? "eager" : "lazy"} {...(priority ? { fetchPriority: "high" as const } : {})} />
      <figcaption className="mt-2 text-sm leading-relaxed text-muted-foreground">
        {caption}{" "}
        <span className="text-xs">
          Photo: {author} / <a href={`https://commons.wikimedia.org/wiki/File:${file}`} {...ext} className={link}>Wikimedia Commons</a>{" "}
          (<a href={L[license]} {...ext} className={link}>{license}</a>; resized)
        </span>
      </figcaption>
    </figure>
  );
}

/** Emergency guidance first (Doof #243): 911 triggers, then poison help without waiting. Sources: Ontario Poison Centre first aid; poison.org. */
function EmergencyBox({ compact = false }: { compact?: boolean }) {
  const tel = "text-primary underline-offset-2 hover:underline whitespace-nowrap font-semibold";
  return (
    <section className={`rounded-xl border border-red-800/50 bg-red-950/30 ${compact ? "p-4" : "p-5"} text-[15px] leading-relaxed text-foreground/90`}>
      <p className="font-semibold text-red-300">If someone may have eaten a wild mushroom</p>
      <p className="mt-2">
        <strong>Call <a href="tel:911" className={tel}>911</a> now</strong> if they have collapsed, have trouble breathing, have had a
        seizure or cannot be woken.
      </p>
      <p className="mt-2">
        Otherwise <strong>call a poison centre right away</strong>, even if they feel fine. Do not wait for symptoms, and do not
        stop to find the mushroom or take photos first: follow the poison centre&apos;s directions.
      </p>
      <p className="mt-2">
        Ontario Poison Centre <a href="tel:18002689017" className={tel}>1-800-268-9017</a> · US Poison Help{" "}
        <a href="tel:18002221222" className={tel}>1-800-222-1222</a>
      </p>
    </section>
  );
}

export default function FuneralBellBuriedWoodPage() {
  return (
    <article className="mx-auto max-w-3xl px-5 py-10 sm:px-6">
      <header className="mb-6">
        <p className="text-xs font-semibold uppercase tracking-wider text-primary">Field guide basics</p>
        <h1 className="mt-2 font-[family-name:var(--font-heading)] text-3xl font-bold leading-tight text-foreground sm:text-4xl">
          Where Funeral Bells Grow, and Why They Can Look Like They Grow in Soil
        </h1>
        <p className="mt-3 text-lg leading-relaxed text-foreground/85">
          &quot;It wasn&apos;t on a log, it was growing in the ground.&quot; For one small brown mushroom, that sentence is
          not the reassurance it sounds like.
        </p>
        <p className="mt-3 text-xs text-muted-foreground">
          By <Link href="/authors/orangutany-team" className={link}>Orangutany Team</Link> · December 2026
        </p>
      </header>

      <div className="mb-6"><EmergencyBox /></div>

      <Photo
        priority
        src="hero-funeral-bell.jpg" w={1400} h={1050}
        alt="Two honey-brown Funeral Bell mushrooms with a thin brown ring on the stem and a third small young cap below them, in moss in front of tree bark"
        caption={<>Funeral Bells (<em>Galerina marginata</em>): two caps and a small young one below. Note the thin ring on the stem. The photo shows moss and bark; it does not show what lies under the moss.</>}
        author="Claude Page" file="Galerina_marginata_(2005-09-28).jpg" license="CC BY-SA 4.0"
      />

      <div className="space-y-6 text-[17px] leading-relaxed text-foreground/90">
        <p>
          The <Link href="/mushrooms/galerina-marginata" className={link}>Funeral Bell</Link> is small, honey brown and
          easy to overlook. It also contains the same deadly amatoxins as the{" "}
          <Link href="/mushrooms/amanita-phalloides" className={link}>death cap</Link>; one study found some specimens
          carrying more amanitin than some death caps.
        </p>

        <h2 className={h2}>It feeds on wood</h2>
        <p>
          Funeral Bells break down dead wood: fallen hardwoods and conifers, stumps, trunks and branches, usually in
          clusters. On a bare log that is obvious.
        </p>

        <Photo
          src="funeral-bell-rotting-log.jpg" w={1400} h={1050}
          alt="A cluster of orange-brown Funeral Bell mushrooms growing along a dark rotting log"
          caption={<>The easy case: a cluster on a rotting log in the Italian Alps.</>}
          author="Syrio" file="Galerina_marginata_01.jpg" license="CC BY-SA 4.0"
        />

        <h2 className={h2}>When the wood disappears</h2>
        <p>
          But the wood is not always visible. Michigan State University Extension notes that <em>Galerina</em> grows on wood, not soil or lawns,
          though there are <strong>rare reports of it growing on buried wood</strong> in grass{" "}
          (<a href="https://sanweb.lib.msu.edu/DMC/extension_publications/e2777/E2777-2002.PDF#page=34" {...ext} className={link}>MSU Extension E2777</a>), where it can appear to grow from soil. Wood can also be hidden under a carpet of moss, under needles and
          leaves, or rotted down until it looks like earth.
        </p>

        <Photo
          src="funeral-bell-in-moss.jpg" w={1400} h={787}
          alt="Two small orange-brown Funeral Bell caps rising from a thick carpet of green moss, with no wood visible"
          caption={<>Funeral Bells in Gatineau Park, Quebec. From this angle you cannot see what they are growing on, and that is exactly the trap.</>}
          author="Ryan Hodnett" file="Funeral_Bell_(Galerina_marginata)_-_Gatineau_Park_03.jpg" license="CC BY-SA 4.0"
        />

        <div className="grid gap-4 sm:grid-cols-2">
          <Photo
            src="funeral-bell-mossy-log-wide.jpg" w={1400} h={1050}
            alt="Small brown mushrooms scattered over a moss-covered fallen log in a forest"
            caption={<>A separate example, from another photographer and place: small brown mushrooms on a moss-covered fallen log. Under enough moss, a log can be hard to see.</>}
            author="Dan Molter" file="2008-11-04_Galerina_marginata_(Batsch)_K%C3%BChner_27991.jpg" license="CC BY-SA 3.0"
          />
          <Photo
            src="funeral-bell-needles.jpg" w={1400} h={1050}
            alt="A single Funeral Bell among moss and fallen pine needles on the forest floor"
            caption={<>A single cap among moss and pine needles in a conifer forest.</>}
            author="jacilluch" file="Galerina_marginata_-_en_bosques_de_con%C3%ADferas_(6427149815).jpg" license="CC BY-SA 2.0"
          />
        </div>

        <h2 className={h2}>What that means for identification</h2>
        <p>
          &quot;Growing on wood&quot; is a useful clue when you can see the wood. &quot;Growing on the ground&quot; is weaker
          than it sounds, because the wood may simply be out of sight. Apparent soil alone cannot rule out buried wood, so it cannot rule a Funeral Bell out.
          The features to look at instead:
        </p>
        <ul className="list-disc space-y-2 pl-6">
          <li><strong>A thin ring</strong> or ring zone on the stem, which can disappear with age.</li>
          <li><strong>A rusty to snuff-brown spore print.</strong></li>
          <li><strong>A cap that fades</strong> from darker brown in the centre to honey yellow as it dries.</li>
          <li><strong>A stem darkening</strong> to brown towards the base.</li>
        </ul>

        <Photo
          src="funeral-bell-gills-ring.jpg" w={1400} h={1400}
          alt="Close view of a Funeral Bell showing brownish gills and the ring zone on the stem"
          caption={<>Gills and ring zone, Gatineau Park.</>}
          author="Ryan Hodnett" file="Funeral_Bell_(Galerina_marginata)_-_Gatineau_Park_04.jpg" license="CC BY-SA 4.0"
        />

        <h2 className={h2}>The mushrooms it gets mistaken for</h2>
        <p>Compare the details side by side:</p>
        <ul className="list-disc space-y-2 pl-6">
          <li><Link href="/compare/galerina-marginata-vs-kuehneromyces-mutabilis" className={link}>Funeral Bell vs sheathed woodtuft</Link></li>
          <li><Link href="/compare/flammulina-velutipes-vs-galerina-marginata" className={link}>Funeral Bell vs velvet shank</Link></li>
          <li><Link href="/compare/armillaria-mellea-vs-galerina-marginata" className={link}>Funeral Bell vs honey fungus</Link></li>
          <li><Link href="/compare/galerina-marginata-vs-psilocybe-cyanescens" className={link}>Funeral Bell vs wavy cap</Link></li>
        </ul>
        <p>For learning and identification only, when nobody has eaten anything: photograph the cap, gills, the whole stem with any ring, and gently clear the moss or soil at the base to see if wood is underneath.</p>

        <section className="rounded-xl border border-primary/30 bg-primary/5 p-5">
          <p className="font-semibold text-foreground">Check your photos with Orangutany</p>
          <p className="mt-1 text-[15px] text-foreground/85">
            Include the gills, the stem and what is at the base. Orangutany helps you learn and compare. It cannot tell you
            a wild mushroom is safe to eat.
          </p>
          <a href="https://orangutany.com" className="mt-3 inline-block rounded-lg bg-primary px-4 py-2 text-sm font-semibold text-background">Try a photo</a>
        </section>

        <h2 className="pt-4 font-[family-name:var(--font-heading)] text-xl font-bold text-foreground">Sources</h2>
        <ul className="list-disc space-y-1 pl-6 text-sm text-muted-foreground">
          <li>Ammirati, J. F., McKenny, M. &amp; Stuntz, D. E. (1987). <em>The New Savory Wild Mushroom</em>. University of Washington Press, pp. 122, 128–9 (buried wood), as cited in <a href="https://en.wikipedia.org/wiki/Galerina_marginata" {...ext} className={link}>Wikipedia: Galerina marginata</a>.</li>
          <li>Hallen, H. &amp; Adams, G. (2002). <em>Don&apos;t Pick Poison! When Gathering Mushrooms</em>. Michigan State University Extension bulletin E2777, PDF page 34 (archive copy): <a href="https://sanweb.lib.msu.edu/DMC/extension_publications/e2777/E2777-2002.PDF#page=34" {...ext} className={link}>Galerina on wood; rare reports on buried wood in grass</a>.</li>
          <li>Enjalbert, F. et al. (2004). Amatoxins in wood-rotting <em>Galerina marginata</em>. <em>Mycologia</em> 96(4): 720–9.</li>
          <li>Kuo, M. <a href="https://www.mushroomexpert.com/galerina_marginata.html" {...ext} className={link}>Galerina marginata</a>, MushroomExpert.com.</li>
          <li>First Nature. <a href="https://www.first-nature.com/fungi/galerina-marginata.php" {...ext} className={link}>Galerina marginata, Funeral Bell</a>.</li>
          <li>Ontario Poison Centre. <a href="https://www.ontariopoisoncentre.ca/for-families/first-aid/" {...ext} className={link}>First aid</a>, checked December 20, 2026.</li>
        </ul>
      </div>
    </article>
  );
}
