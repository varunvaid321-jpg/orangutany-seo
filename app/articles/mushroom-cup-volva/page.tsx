import { Metadata } from "next";
import Link from "next/link";

// Release candidate (Doof review) (SEO-ARTICLES-10 / 02). noindex, not in the article list or sitemap until approved.
export const metadata: Metadata = {
  title: "What Is the Cup at the Base of a Mushroom? The Volva, Explained",
  description:
    "The cup at the base of a mushroom (the volva) is one of the most important features to see, and the easiest to miss. What it is, where it hides, and why a picked stem can't rule out a deadly Amanita.",
  alternates: { canonical: "/articles/mushroom-cup-volva" },
  openGraph: {
    title: "What Is the Cup at the Base of a Mushroom? The Volva, Explained",
    description: "The cup at the base of a mushroom (the volva) is one of the most important features to see, and the easiest to miss. What it is, where it hides, and why a picked stem can't rule out a deadly Amanita.",
    type: "article",
    url: "/articles/mushroom-cup-volva",
    images: [{ url: "/articles/mushroom-cup-volva/destroying-angels-cups-indiana.jpg" }],
  },
  twitter: { card: "summary_large_image", title: "What Is the Cup at the Base of a Mushroom? The Volva, Explained", description: "The cup at the base of a mushroom (the volva) is one of the most important features to see, and the easiest to miss. What it is, where it hides, and why a picked stem can't rule out a deadly Amanita.", images: ["/articles/mushroom-cup-volva/destroying-angels-cups-indiana.jpg"] },
};

const DIR = "/articles/mushroom-cup-volva";
const link = "text-primary underline-offset-2 hover:underline";
const ext = { target: "_blank", rel: "noopener noreferrer" } as const;

type Credit = { author: string; source: string; license: string; licenseUrl: string };
const BY_SA_4 = "https://creativecommons.org/licenses/by-sa/4.0/";
const BY_SA_3 = "https://creativecommons.org/licenses/by-sa/3.0/";
const BY_3 = "https://creativecommons.org/licenses/by/3.0/";
const BY_4 = "https://creativecommons.org/licenses/by/4.0/";

function Photo({ src, w, h, alt, caption, credit, priority }: { src: string; w: number; h: number; alt: string; caption: React.ReactNode; credit: Credit; priority?: boolean }) {
  return (
    <figure className="my-8">
      <img src={`${DIR}/${src}`} width={w} height={h} alt={alt} className="h-auto w-full rounded-xl bg-black/40" loading={priority ? "eager" : "lazy"} {...(priority ? { fetchPriority: "high" as const } : {})} />
      <figcaption className="mt-2 text-sm leading-relaxed text-muted-foreground">
        {caption}{" "}
        <span className="text-xs">
          Photo: {credit.author} /{" "}
          <a href={credit.source} {...ext} className={link}>Wikimedia Commons</a>{" "}
          (<a href={credit.licenseUrl} {...ext} className={link}>{credit.license}</a>)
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

export default function MushroomCupVolvaPage() {
  return (
    <article className="mx-auto max-w-3xl px-5 py-10 sm:px-6">
      <header className="mb-6">
        <p className="text-xs font-semibold uppercase tracking-wider text-primary">Field guide basics</p>
        <h1 className="mt-2 font-[family-name:var(--font-heading)] text-3xl font-bold leading-tight text-foreground sm:text-4xl">
          What Is the Cup at the Base of a Mushroom?
        </h1>
        <p className="mt-3 text-lg leading-relaxed text-foreground/85">
          The cup, or <strong>volva</strong>, is the sac-like base some mushrooms grow from, including deadly Amanitas.
          It often hides below the leaves, and neither finding one nor failing to find one can tell you a mushroom is safe.
        </p>
        <p className="mt-3 text-xs text-muted-foreground">
          By <Link href="/authors/orangutany-team" className={link}>Orangutany Team</Link> · December 2026
        </p>
      </header>

      <div className="mb-6"><EmergencyBox /></div>

      <figure className="my-8">
        <img src={`${DIR}/destroying-angels-cups-indiana.jpg`} width={1050} height={1400} alt="Two pure white destroying angel mushrooms standing in leaf litter, each stem rising from a white sac-like cup at soil level" className="h-auto mx-auto w-full rounded-xl bg-black/40" style={{ maxWidth: 460 }} loading="eager" fetchPriority="high" />
        <figcaption style={{ maxWidth: 460 }} className="mx-auto mt-2 text-sm leading-relaxed text-muted-foreground">
          Destroying angels (<em>Amanita bisporigera</em>) in Orange County, Indiana, June 2019, identified by three iNaturalist
          identifiers (research grade). Look at the very bottom: each stem rises from a white, sac-like cup.{" "}
          <span className="text-xs">
            Photo: Robert Simcox / <a href="https://www.inaturalist.org/observations/27476899" {...ext} className={link}>iNaturalist</a>{" "}
            (<a href="https://creativecommons.org/publicdomain/zero/1.0/" {...ext} className={link}>CC0 1.0</a>; resized)
          </span>
        </figcaption>
      </figure>

      <div className="space-y-6 text-[17px] leading-relaxed text-foreground/90">
        <p>
          A friend sends you a photo: a clean white mushroom from the park, cap and stem, snapped off neatly at ground level.
          It looks like something from the grocery store. What the photo cannot show is the part still in the soil, and
          that part may be the most important clue of all.
        </p>

        <h2 className="pt-4 font-[family-name:var(--font-heading)] text-2xl font-bold text-foreground">The cup, in one sentence</h2>
        <p>
          The cup, called the <strong>volva</strong>, is what is left of a thin skin that wrapped the whole young mushroom
          like an eggshell. As the mushroom grows, it tears out of that skin, and the bottom of it stays behind around the
          base of the stem.
        </p>

        <Photo
          src="amanita-egg-hatching.jpg" w={1400} h={932}
          alt="Two bright orange Amanita caps bursting out of white egg-like sacs in leaf litter"
          caption={<>Where the cup comes from: young <em>Amanita jacksonii</em> breaking out of their white &quot;eggs&quot;. The torn white sac left at the bottom becomes the cup.</>}
          credit={{ author: "Cephas", source: "https://commons.wikimedia.org/wiki/File:Amanita_jacksonii_UL_07.jpg", license: "CC BY-SA 4.0", licenseUrl: BY_SA_4 }}
        />

        <figure className="my-8">
          <img src={`${DIR}/amanita-parts-diagram.svg`} width={720} height={560} alt="Labelled drawing of a mushroom: cap, gills, ring, stem and the cup below ground level, with a dashed red line at ground level marked: picked here? The cup stays in the ground." className="h-auto w-full rounded-xl" loading="lazy" />
          <figcaption className="mt-2 text-sm text-muted-foreground">The parts to check, top to bottom. The cup is often below ground level. Drawing: Orangutany.</figcaption>
        </figure>

        <h2 className="pt-4 font-[family-name:var(--font-heading)] text-2xl font-bold text-foreground">Why it matters so much</h2>
        <p>
          A cup is a classic feature of <strong>Amanita</strong>, the group that includes the{" "}
          <Link href="/mushrooms/amanita-phalloides" className={link}>death cap</Link> and the{" "}
          <Link href="/mushrooms/amanita-virosa" className={link}>destroying angels</Link> (<em>Amanita bisporigera</em> and relatives in eastern North America), which cause most
          fatal mushroom poisonings. From above, a young death cap can look plain and friendly. The cup and the bulb
          underneath are among the features that give it away.
        </p>

        <Photo
          src="death-cap-lifted-base.jpg" w={1400} h={897}
          alt="Two death cap mushrooms on a forest floor: one standing with a greenish-yellow cap, one lifted and lying down to show the white bulb and cup at the base of the stem"
          caption={<>Death caps (<em>Amanita phalloides</em>). The one lying down was carefully lifted with its base: you can see the swollen bulb and the cup. The standing one hides the same features under the leaves.</>}
          credit={{ author: "Holger Krisp", source: "https://commons.wikimedia.org/wiki/File:Gr%C3%BCner_Knollenbl%C3%A4tterpilz_Amanita_phalloides.jpg", license: "CC BY 3.0", licenseUrl: BY_3 }}
        />

        <h2 className="pt-4 font-[family-name:var(--font-heading)] text-2xl font-bold text-foreground">Where the cup hides</h2>
        <p>Cups are easy to miss for three reasons:</p>
        <ul className="list-disc space-y-2 pl-6">
          <li><strong>They are underground.</strong> The stem often goes several centimetres into soil or moss before it reaches the cup.</li>
          <li><strong>They are fragile.</strong> Some cups are thin and papery and stay in the ground, or fall apart, when the mushroom is pulled.</li>
          <li><strong>They are the same colour as the stem.</strong> A white cup on a white stem in pale soil barely shows.</li>
        </ul>

        <Photo
          src="death-cap-hidden-base.jpg" w={932} h={1400}
          alt="A death cap with a yellow-green cap whose white stem disappears straight into the forest soil, with no cup visible"
          caption={<>The same species with its base hidden. Nothing in this photo shows a cup, but a death cap always grows from one. A photo like this cannot rule it out.</>}
          credit={{ author: "George Chernilevsky", source: "https://commons.wikimedia.org/wiki/File:Amanita_phalloides_2025_G3.jpg", license: "CC BY 4.0", licenseUrl: BY_4 }}
        />

        <div className="grid gap-4 sm:grid-cols-2">
          <Photo
            src="grisette-sac-cup.jpg" w={1108} h={1400}
            alt="A tall grey grisette mushroom in autumn leaves with a long loose white sac at the base of the stem"
            caption={<>A tall, loose sac: grisette (<em>Amanita vaginata</em>).</>}
            credit={{ author: "Stu's Images", source: "https://commons.wikimedia.org/wiki/File:Amanita_vaginata,_Grisette,_UK.jpg", license: "CC BY-SA 3.0", licenseUrl: BY_SA_3 }}
          />
          <Photo
            src="tawny-grisette-cup-in-soil.jpg" w={1400} h={1020}
            alt="An orange-brown tawny grisette with a white cup half-buried in dark soil at the base"
            caption={<>Half buried: tawny grisette (<em>Amanita fulva</em>).</>}
            credit={{ author: "Holger Krisp", source: "https://commons.wikimedia.org/wiki/File:Fuchsige_Streifling_(Amanita_fulva.JPG", license: "CC BY 3.0", licenseUrl: BY_3 }}
          />
        </div>

        <h2 className="pt-4 font-[family-name:var(--font-heading)] text-2xl font-bold text-foreground">A cup does not always mean Amanita</h2>
        <p>
          A few other mushrooms grow from cups too, such as the rosegills and the{" "}
          <Link href="/mushrooms/volvariella-volvacea" className={link}>paddy straw mushroom</Link> sold in Asian groceries.
          That resemblance has led to real poisonings, when people mistook young death caps for straw mushrooms (see{" "}
          <Link href="/articles/mushroom-poisoning-immigrant-communities" className={link}>why newcomers are at higher risk</Link>).
          So a cup tells you to slow down and look much more carefully. It never tells you a mushroom is safe, and
          neither does its absence.
        </p>

        <Photo
          src="stubble-rosegill-cup.jpg" w={1168} h={1400}
          alt="Two pale stubble rosegill mushrooms in green leaves, one lifted to show a clear white cup at the base"
          caption={<>Stubble rosegill (<em>Volvopluteus gloiocephalus</em>): a cup, but not an Amanita. Its pink spore print and gills are what separate it.</>}
          credit={{ author: "APictche", source: "https://commons.wikimedia.org/wiki/File:Forest-Montiers,_Volvaire_gluante.jpg", license: "CC BY-SA 4.0", licenseUrl: BY_SA_4 }}
        />

        <h2 className="pt-4 font-[family-name:var(--font-heading)] text-2xl font-bold text-foreground">The photos that help you learn</h2>
        <EmergencyBox compact />
        <p>For learning and identification only, when nobody has eaten anything, these photos make the difference:</p>
        <ol className="list-decimal space-y-2 pl-6">
          <li><strong>The whole mushroom where it grows</strong>, before anyone touches it.</li>
          <li><strong>The base.</strong> Gently clear the leaves or soil around the stem with a stick and photograph what is there. Wear gloves or wash your hands afterwards.</li>
          <li><strong>The underside</strong>: gills and any ring on the stem.</li>
          <li><strong>If it was already picked</strong> (and nobody has eaten it), go back to the spot and look for a cup left in the ground.</li>
        </ol>
        <p>
          The <Link href="/compare/agaricus-campestris-vs-amanita-phalloides" className={link}>field mushroom vs death cap comparison</Link>{" "}
          shows how close the two can look from above, and why the base and gill colour matter.
        </p>

        <section className="rounded-xl border border-primary/30 bg-primary/5 p-5">
          <p className="font-semibold text-foreground">Check your photos with Orangutany</p>
          <p className="mt-1 text-[15px] text-foreground/85">
            Add a photo of the base along with the cap and gills: it gives the identification far more to go on. Orangutany
            helps you learn and compare. It cannot tell you a wild mushroom is safe to eat.
          </p>
          <a href="https://orangutany.com" className="mt-3 inline-block rounded-lg bg-primary px-4 py-2 text-sm font-semibold text-background">Try a photo</a>
        </section>

        <h2 className="pt-4 font-[family-name:var(--font-heading)] text-xl font-bold text-foreground">Sources</h2>
        <ul className="list-disc space-y-1 pl-6 text-sm text-muted-foreground">
          <li>Kuo, M. <a href="https://www.mushroomexpert.com/amanita.html" {...ext} className={link}>The genus Amanita</a>, MushroomExpert.com.</li>
          <li>City of Toronto. <a href="https://www.toronto.ca/wp-content/uploads/2020/05/8ef1-City-Planning-Mushrooms-of-Toronto-Biodiversity-Series.pdf" {...ext} className={link}>Mushrooms of Toronto</a> (Biodiversity Series).</li>
          <li>Ontario Poison Centre. <a href="https://www.ontariopoisoncentre.ca/for-families/common-poisons/mushrooms/" {...ext} className={link}>Mushrooms</a> and <a href="https://www.ontariopoisoncentre.ca/for-families/first-aid/" {...ext} className={link}>First aid</a>, checked December 20, 2026.</li>
        </ul>
      </div>
    </article>
  );
}
