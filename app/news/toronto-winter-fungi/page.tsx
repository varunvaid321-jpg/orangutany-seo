import { Metadata } from "next";
import Link from "next/link";
import { AdSlot } from "@/components/news/ad-slot";
import { NewsImg } from "@/components/news/news-img";
import { PHOTOS, LICENSE_URL, type Photo } from "./photos";

const TITLE = "Toronto’s Winter Mushrooms: What a December Ravine Walk Reveals";
const DEK =
  "Fresh mushrooms are rare in a Toronto winter, but the city’s logs and stumps are still busy with fungi. How to read them, how to check a turkey tail, and why a mushroom that still fruits in the cold has a deadly look-alike.";
const SLUG = "/news/toronto-winter-fungi";
const URL = `https://guide.orangutany.com${SLUG}`;

export const metadata: Metadata = {
  title: "Toronto Winter Mushrooms: What to Look For in December (2026)",
  description:
    "What you can still find on Toronto’s logs and stumps in winter: turkey tail and its smooth-bottomed look-alike, the cold-loving velvet foot, and the deadly Galerina that grows on the same wood.",
  alternates: { canonical: SLUG },
  openGraph: {
    title: TITLE,
    description: DEK,
    type: "article",
    images: [{ url: PHOTOS.hero.src, alt: PHOTOS.hero.alt }],
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "NewsArticle",
  headline: TITLE,
  description: DEK,
  image: [`https://guide.orangutany.com${PHOTOS.hero.src}`],
  datePublished: "2026-12-20T09:00:00-05:00",
  dateModified: "2026-12-20T09:00:00-05:00",
  author: { "@type": "Person", name: "Puja Vaid", url: "https://guide.orangutany.com/authors/puja-vaid" },
  publisher: {
    "@type": "Organization",
    name: "Orangutany",
    url: "https://orangutany.com",
    logo: { "@type": "ImageObject", url: "https://orangutany.com/icon.png" },
  },
  mainEntityOfPage: { "@type": "WebPage", "@id": URL },
  about: [
    { "@type": "Thing", name: "Trametes versicolor" },
    { "@type": "Thing", name: "Flammulina velutipes" },
    { "@type": "Thing", name: "Galerina marginata" },
  ],
  contentLocation: { "@type": "Place", name: "Toronto, Ontario" },
};

const link = "text-primary underline hover:text-primary/80 transition";
const body = "space-y-4 text-sm leading-relaxed text-foreground/80 sm:text-base sm:leading-relaxed";
const h2 = "font-[family-name:var(--font-heading)] text-xl font-semibold text-foreground sm:text-2xl";
const ext = { target: "_blank", rel: "noopener noreferrer" } as const;

const TORONTO_GUIDE = "https://www.toronto.ca/wp-content/uploads/2020/05/8ef1-City-Planning-Mushrooms-of-Toronto-Biodiversity-Series.pdf";
const ONTARIO_PARKS = "https://blog.ontarioparks.ca/?p=38191";
const ROUGE_WINTER = "https://parks.canada.ca/pn-np/on/rouge/activ/hiver-winter";
const ROUGE_LNT = "https://parks.canada.ca/pn-np/on/rouge/securite-safety/trace";
const MX_FLAMMULINA = "https://www.mushroomexpert.com/flammulina_velutipes.html";
const MX_GALERINA = "https://www.mushroomexpert.com/galerina_marginata.html";
const WANG_2018 = "https://doi.org/10.1007/s11557-018-1409-2";

function Credit({ p }: { p: Photo }) {
  return (
    <>
      {" "}
      Photo: {p.author} /{" "}
      <a href={p.sourcePage} {...ext} className="text-primary hover:underline">
        {p.site}
      </a>{" "}
      (<a href={LICENSE_URL[p.license]} {...ext} className="text-primary hover:underline">{p.license}</a>)
    </>
  );
}

function Figure({ p, caption, center = true, aspect, priority = false, sizes }: { p: Photo; caption: React.ReactNode; center?: boolean; aspect?: string; priority?: boolean; sizes?: string }) {
  return (
    <figure>
      <NewsImg
        src={p.src}
        alt={p.alt}
        className={`${aspect ?? ""} w-full rounded-xl bg-black/40 object-contain`}
        priority={priority}
        sizes={sizes}
      />
      <figcaption className={`mt-2 text-xs text-muted-foreground ${center ? "text-center" : ""}`}>
        {caption}
        <Credit p={p} />
      </figcaption>
    </figure>
  );
}

export default function TorontoWinterFungiPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      <article className="mx-auto max-w-4xl px-6 py-10">
        {/* 1. Headline, dek, byline */}
        <header>
          <p className="text-xs font-semibold uppercase tracking-wider text-primary">
            <Link href="/news" className="hover:underline">News</Link> · Greater Toronto Area
          </p>
          <h1 className="mt-2 font-[family-name:var(--font-heading)] text-2xl font-bold leading-tight text-foreground sm:text-3xl md:text-4xl">
            {TITLE}
          </h1>
          <p className="mt-3 text-base leading-relaxed text-foreground/85 sm:text-lg">{DEK}</p>
          <p className="mt-4 text-sm text-foreground/80 sm:text-base">
            By{" "}
            <Link href="/authors/puja-vaid" className="font-semibold text-primary hover:underline">
              Puja Vaid
            </Link>
            <span className="text-muted-foreground">
              {" "}· <time dateTime="2026-12-20">December 20, 2026</time> · Sources checked December 19, 2026; emergency guidance rechecked December 20, 2026
            </span>
          </p>
        </header>

        {/* 2. Hero */}
        <div className="my-6">
          <Figure p={PHOTOS.hero} caption={PHOTOS.hero.caption} priority />
        </div>

        {/* 3. Hook */}
        <section className={`mt-8 ${body}`}>
          <p className="text-lg leading-relaxed text-foreground/90 sm:text-xl">
            From the trail, the fallen maple looks bare: grey bark, a crust of snow, nothing else. Crouch, and a flake
            of bark becomes a fan no bigger than a coin, ringed in brown, grey and cream. Then there are three more,
            stacked like roof shingles. In December, one log looked at closely can show you more than the whole
            frozen forest floor.
          </p>
          <p>
            Toronto&apos;s fungi do not vanish when the snow comes. They retreat into the wood. Most of what a winter
            walker sees is left over from warmer months, but a few species keep going in the cold, and one small brown
            mushroom that grows on rotting logs carries the toxins behind most fatal mushroom poisonings in Canada.
            On a winter walk, knowing what to check matters more than knowing names.
          </p>
        </section>

        {/* 4. 30-second version */}
        <aside className="my-8 rounded-xl border border-primary/30 bg-primary/5 p-5">
          <h2 className="font-[family-name:var(--font-heading)] text-base font-semibold text-foreground sm:text-lg">
            The 30-second version
          </h2>
          <ul className="mt-3 list-disc space-y-1.5 pl-5 text-sm leading-relaxed text-foreground/85 sm:text-base">
            <li>Fresh mushrooms are rare in a Toronto winter. Most of what you see is old, woody shelf fungi on trees and stumps (City of Toronto).</li>
            <li>Turkey tail has tiny pores underneath, 3 to 5 per millimetre. Its look-alike, false turkey tail, is smooth underneath (Ontario Parks).</li>
            <li>Velvet foot can appear after the first snow or in a winter thaw. Deadly <em>Galerina marginata</em> also grows in clusters on rotting wood.</li>
            <li>In Rouge National Urban Park, trails are not maintained in winter. Stay on designated trails and leave mushrooms undisturbed (Parks Canada).</li>
            <li>If anyone may have eaten a wild mushroom: call <a href="tel:911" className={`${link} whitespace-nowrap`}>911</a> if they collapse, have trouble breathing, have a seizure or cannot be woken. Otherwise call the Ontario Poison Centre at <a href="tel:18002689017" className={`${link} whitespace-nowrap`}>1-800-268-9017</a> right away. Don&apos;t wait for symptoms.</li>
          </ul>
        </aside>

        {/* 5. What is out there */}
        <section className="mt-10">
          <h2 className={h2}>Look at the wood, not at your feet</h2>
          <div className={`mt-4 ${body}`}>
            <p>
              The City of Toronto&apos;s{" "}
              <a href={TORONTO_GUIDE} {...ext} className={link}>Mushrooms of Toronto</a> guide is blunt about the
              season. Fresh mushrooms are rare in winter. Old polypores, the tough shelf fungi, hang on from the
              previous season on trees and stumps, &ldquo;but only a few perennial polypores actually over-winter.&rdquo;
              The shelf you see in December most likely grew months ago.
            </p>
            <p>
              The guide says most of the city&apos;s natural areas lie in its network of valleys and ravines, along the
              Lake Ontario shoreline and in Rouge Park. That is where the dead wood is. Start with the cut end of a
              fallen trunk or the side of a stump you can see from the path. Scan the line where wood meets leaf
              litter; brackets stand out there against the snow.
            </p>
            <p>
              What you see is only the fruiting body. The fungus itself is a network of threads, called hyphae, inside
              the wood, slowly taking it apart. In a thaw, look low too: the guide notes that the remains of small
              puffballs and the black fingers of dead man&apos;s fingers (<em>Xylaria polymorpha</em>) can turn up on
              rotting logs, and old earthstars where the ground is bare.
            </p>
            <p>
              A few shelf fungi are built for the cold. Turkey tail can be found year round. Birch polypore, a
              kidney-shaped bracket that grows only on birch, may last through the winter. Tinder polypore, hoof-shaped
              and woody, overwinters and keeps growing from year to year, and artist&apos;s conk is perennial too. One
              true mushroom, with a cap, gills and a stem, actually prefers the cold: velvet foot.
            </p>
          </div>
        </section>

        {/* 6. Species card */}
        <section className="mt-10 grid gap-5 rounded-xl border border-border/50 bg-card/50 p-5 sm:grid-cols-[minmax(0,260px)_1fr]">
          <Figure p={PHOTOS.card} caption={PHOTOS.card.caption} center={false} sizes="(max-width: 640px) 78vw, 260px" />
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-primary">Species card</p>
            <h2 className="mt-1 font-[family-name:var(--font-heading)] text-lg font-semibold text-foreground sm:text-xl">
              Turkey tail (<em>Trametes versicolor</em>)
            </h2>
            <dl className="mt-3 grid gap-2 text-sm text-foreground/85">
              <div><dt className="inline font-semibold">Shape: </dt><dd className="inline">thin, leathery fans, often in overlapping tiers or rosettes.</dd></div>
              <div><dt className="inline font-semibold">Top: </dt><dd className="inline">always banded in concentric zones; colours vary from white, buff and brown to orange, blue, green and grey.</dd></div>
              <div><dt className="inline font-semibold">Underside: </dt><dd className="inline">whitish, with pores almost too tiny to see without a lens (3 to 5 per millimetre).</dd></div>
              <div><dt className="inline font-semibold">Where: </dt><dd className="inline">dead hardwood logs, stumps and branches.</dd></div>
              <div><dt className="inline font-semibold">When: </dt><dd className="inline">year round in Toronto.</dd></div>
            </dl>
            <p className="mt-3 text-sm">
              <Link href="/mushrooms/trametes-versicolor" className={link}>Full turkey tail guide</Link>
            </p>
          </div>
        </section>

        {/* 7. Regional box */}
        <aside className="my-8 rounded-xl border border-border/50 bg-card/50 p-5">
          <h2 className="font-[family-name:var(--font-heading)] text-base font-semibold text-foreground sm:text-lg">
            In Toronto and Ontario
          </h2>
          <ul className="mt-3 space-y-1.5 text-sm text-foreground/85 sm:text-base">
            <li><strong>Emergency:</strong> call <a href="tel:911" className={`${link} whitespace-nowrap`}>911</a> right away if someone collapses, has trouble breathing, has a seizure or cannot be woken.</li>
            <li><strong>Ontario Poison Centre:</strong> <a href="tel:18002689017" className={`${link} whitespace-nowrap`}>1-800-268-9017</a>, 24 hours a day. Call right away if anyone may have eaten a wild mushroom, even without symptoms.</li>
            <li><strong>Rouge National Urban Park:</strong> trails are <a href={ROUGE_WINTER} {...ext} className={link}>not maintained in winter</a>, so check weather conditions and parking before you go. Parks Canada points cross-country skiers to Bob Hunter Memorial Park. Stay on designated trails and leave mushrooms undisturbed (<a href={ROUGE_LNT} {...ext} className={link}>Leave No Trace</a>).</li>
            <li><strong>City ravines:</strong> Toronto&apos;s Ravine and Natural Feature Protection Bylaw protects forests and valley slopes; keep to the path.</li>
            <li><strong>Ontario Parks:</strong> foraging for mushrooms is prohibited in provincial parks (<a href={ONTARIO_PARKS} {...ext} className={link}>Ontario Parks</a>).</li>
          </ul>
        </aside>

        {/* 8. Look-alike pair: turkey tail vs false turkey tail */}
        <section className="mt-10">
          <h2 className={h2}>Turn it over: turkey tail or false turkey tail?</h2>
          <div className={`mt-4 ${body}`}>
            <p>
              The stripes are what everyone notices, and they are the weakest clue. Ontario Parks lists turkey
              tail&apos;s colour zones as anything from white and cinnamon to green, blue and grey. It names a common
              look-alike, false turkey tail (<em>Stereum</em> spp.), and says the best way to tell them apart is the
              underside.
            </p>
            <p>
              Turkey tail&apos;s underside has small pores, 3 to 5 per millimetre, that may need a magnifier. False
              turkey tail&apos;s is &ldquo;completely smooth like parchment.&rdquo; If you can&apos;t see the underside
              without breaking anything off, leave the question open. A good observer notices when the bottom tells a
              different story from the top.
            </p>
          </div>
          <div className="mt-6 grid grid-cols-2 gap-3 sm:gap-4">
            <Figure p={PHOTOS.pairLeft} caption={PHOTOS.pairLeft.caption} center={false} aspect="aspect-[4/3]" sizes="(max-width: 640px) 42vw, 340px" />
            <Figure p={PHOTOS.pairRight} caption={PHOTOS.pairRight.caption} center={false} aspect="aspect-[4/3]" sizes="(max-width: 640px) 42vw, 340px" />
          </div>
          {/* Labelled pore detail, readable on a phone without zooming (Doof #119; Varun liked the close-up). */}
          <div className="mx-auto mt-4 max-w-md">
            <Figure p={PHOTOS.poreDetail} caption={PHOTOS.poreDetail.caption} aspect="aspect-[4/3]" />
          </div>
        </section>

        {/* 9. Winter fruiter vs deadly look-alike */}
        <section className="mt-10">
          <h2 className={h2}>The winter mushroom with a deadly neighbour</h2>
          <div className={`mt-4 ${body}`}>
            <p>
              Velvet foot (<em>Flammulina velutipes</em>) is the City guide&apos;s cool-weather mushroom. It usually
              appears in late fall, but it can still be seen after the first snow or come up during a warm winter thaw.
              It grows in clusters on decaying hardwood trees, stumps and logs. The caps are red-brown and slimy when
              wet, 2 to 6 cm across; the stalks are dark brown and velvety, which gives the mushroom its name.
            </p>
            <p>
              <a href={MX_FLAMMULINA} {...ext} className={link}>MushroomExpert.com</a> adds that the velvet coating
              darkens from the base upward, and that the long white enoki sold in grocery stores
              &ldquo;looks nothing like the wild mushroom.&rdquo; A 2018 study (<a href={WANG_2018} {...ext} className={link}>Wang
              and colleagues</a>) found that cultivated East Asian enoki is a separate species, <em>Flammulina
              filiformis</em>, rather than a cultivated form of the wild velvet foot.
            </p>
            <p>
              The trouble is the neighbour. <em>Galerina marginata</em>, which the City guide says is often called
              the Deadly Galerina, is a little brown mushroom that also grows in clusters on rotting wood. It contains
              the same potentially fatal toxins as the destroying angel. The guide lists it as very common in fall,
              and <a href={MX_GALERINA} {...ext} className={link}>MushroomExpert.com</a> says it is &ldquo;found
              year-round.&rdquo; Its caps are tan to dark brown, usually under 5 cm, on slender stalks. It often has
              a small, fragile ring, but MushroomExpert.com notes the ring can disappear, so a missing ring cannot
              rule it out.
            </p>
            <p>
              On a grey winter log, a cluster of small brownish caps can be either one. Experts weigh several features
              together, among them spore print colour, which is white for velvet foot and rusty brown for{" "}
              <em>Galerina</em>. No single feature makes a wild mushroom safe to eat.
            </p>
          </div>
          <div className="mt-6 grid gap-4 sm:grid-cols-2">
            <Figure p={PHOTOS.velvet} caption={PHOTOS.velvet.caption} center={false} aspect="aspect-[4/3]" />
            <figure>
              <NewsImg src={PHOTOS.galerina.src} alt={PHOTOS.galerina.alt} className="aspect-[4/3] w-full rounded-xl bg-black/40 object-contain" />
              <figcaption className="mt-2 text-xs text-muted-foreground">
                {/* Monochrome glyph (text presentation) in white on dark red, so it reads on every phone (Doof #119). */}
                <span className="mb-1.5 inline-flex items-center gap-1.5 rounded-full bg-red-800 px-2.5 py-1 text-[11px] font-bold uppercase tracking-wide text-white">
                  <span aria-hidden="true" className="text-sm leading-none">{"\u2620\uFE0E"}</span>
                  Deadly
                </span>
                <br />
                {PHOTOS.galerina.caption}
                <Credit p={PHOTOS.galerina} />
              </figcaption>
            </figure>
          </div>
        </section>

        {/* 10. First-hour safety box */}
        <aside className="my-10 rounded-xl border-2 border-red-500/50 bg-red-500/10 p-5">
          <h2 className="font-[family-name:var(--font-heading)] text-base font-semibold text-foreground sm:text-lg">
            If someone may have eaten a wild mushroom: the first hour
          </h2>
          <ol className="mt-3 list-decimal space-y-1.5 pl-5 text-sm leading-relaxed text-foreground/90 sm:text-base">
            <li>Call your emergency number (<a href="tel:911" className={`${link} whitespace-nowrap`}>911</a> in Canada and the US) right away if the person collapses, has trouble breathing, has a seizure or cannot be woken.</li>
            <li>Otherwise call your poison centre now, and follow its directions. Do not wait for symptoms: with these liver-damaging toxins, the City of Toronto guide says, they typically start more than 8 hours after eating, and can ease before liver and kidney failure set in days later.</li>
            <li>Only after calling: keep any leftover mushroom, cooked or raw, to show the doctors, and note what was eaten, how much and when.</li>
          </ol>
          <div className="mt-4 grid gap-x-6 gap-y-1.5 text-sm text-foreground/90 sm:grid-cols-2">
            <p><strong>Ontario:</strong> Ontario Poison Centre <a href="tel:18002689017" className={`${link} whitespace-nowrap`}>1-800-268-9017</a>; other provinces: <a href="https://www.ontariopoisoncentre.ca/get-help/canadian-poison-centres/" {...ext} className={link}>list of Canadian poison centres</a></p>
            <p><strong>United States:</strong> Poison Help <a href="tel:18002221222" className={`${link} whitespace-nowrap`}>1-800-222-1222</a></p>
            <p><strong>England:</strong> if you think someone has swallowed a poisonous mushroom, call <a href="tel:999" className={`${link} whitespace-nowrap`}>999</a> or go to A&amp;E now; if you are not sure, NHS <a href="tel:111" className={`${link} whitespace-nowrap`}>111</a>. Elsewhere in the UK, follow local NHS advice; in an emergency call <a href="tel:999" className={`${link} whitespace-nowrap`}>999</a>.</p>
            <p><strong>Ireland:</strong> Public Poisons Line <a href="tel:+35318092166" className={`${link} whitespace-nowrap`}>01 809 2166</a> (8am to 10pm); emergency <a href="tel:999" className={`${link} whitespace-nowrap`}>999</a> or <a href="tel:112" className={`${link} whitespace-nowrap`}>112</a></p>
            <p><strong>Australia:</strong> Poisons Information <a href="tel:131126" className={`${link} whitespace-nowrap`}>13 11 26</a>; emergency <a href="tel:000" className={`${link} whitespace-nowrap`}>000</a></p>
            <p><strong>New Zealand:</strong> National Poisons Centre <a href="tel:0800764766" className={`${link} whitespace-nowrap`}>0800 764 766</a>; emergency <a href="tel:111" className={`${link} whitespace-nowrap`}>111</a></p>
          </div>
          <p className="mt-3 text-xs text-muted-foreground">
            Numbers as listed by each agency: ontariopoisoncentre.ca (checked December 19, 2026), poisoncenters.org,
            nhs.uk, poisons.ie, austin.org.au (Victorian Poisons Information Centre) and poisons.co.nz.
          </p>
        </aside>

        {/* 11. What the sources say */}
        <section className="mt-10">
          <h2 className={h2}>What the guides say</h2>
          <div className={`mt-4 ${body}`}>
            <blockquote className="border-l-4 border-primary/50 pl-4 italic text-foreground/90">
              &ldquo;It is rare to find any fresh mushrooms in Toronto in the winter.&rdquo;
              <footer className="mt-1 text-xs not-italic text-muted-foreground">City of Toronto, <em>Mushrooms of Toronto</em> (Biodiversity Series)</footer>
            </blockquote>
            <blockquote className="border-l-4 border-primary/50 pl-4 italic text-foreground/90">
              &ldquo;How could something so beautiful be so deadly?&rdquo;
              <footer className="mt-1 text-xs not-italic text-muted-foreground">A Toronto man, from his hospital bed, after eating destroying angels he found in a local park, as recounted in <em>Mushrooms of Toronto</em></footer>
            </blockquote>
            <p>
              He survived, the guide says, with significant liver and kidney damage. The lesson for winter is the same
              as for summer: look closely and take photos, not mushrooms. Ontario Parks asks visitors to &ldquo;only
              take photos of your fungal finds,&rdquo; since foraging is prohibited in provincial parks, and Parks
              Canada asks that mushrooms in Rouge stay undisturbed for others to discover and enjoy.
            </p>
          </div>
        </section>

        <AdSlot id="news-mid" />

        {/* 12. Bring back photos */}
        <section className="mt-10">
          <h2 className={h2}>Bring back a photo set, not a specimen</h2>
          <div className={`mt-4 ${body}`}>
            <p>
              Take a wide shot of the whole log or stump, then a closer one of how the fungus attaches. If you can see
              the underside without moving it or leaving the trail, photograph that too. Note the date and the wood:
              birch, maple, a conifer.
            </p>
            <p>
              Then come back. The same log, photographed again a few weeks later, gives you what one close-up
              can&apos;t: a record of change. Velvet foot that rises in a January thaw may be gone within days. A
              tinder polypore will look almost the same in March as it did at Christmas. If a log is out of reach or
              the path is icy, walk on to the next one.
            </p>
          </div>
        </section>

        {/* 13. Did you know? */}
        <aside className="my-10 rounded-xl border border-amber-400/30 bg-amber-400/5 p-5">
          <h2 className="font-[family-name:var(--font-heading)] text-base font-semibold text-foreground sm:text-lg">Did you know?</h2>
          <p className="mt-2 text-sm leading-relaxed text-foreground/85 sm:text-base">
            Artist&apos;s conk earns its name from its pale pore surface, which the City of Toronto guide calls
            &ldquo;a natural sketch pad for artwork and writing.&rdquo; And tinder polypore was once used to start
            fires; part of it can be pounded into a felt-like material called amadou.
          </p>
        </aside>

        <AdSlot id="news-lower" />

        {/* 14. Free scan block */}
        <section className="my-10 rounded-xl border border-primary/40 bg-primary/10 p-6 text-center">
          <h2 className="font-[family-name:var(--font-heading)] text-lg font-semibold text-foreground sm:text-xl">
            Photographed something on a winter log?
          </h2>
          <p className="mx-auto mt-2 max-w-xl text-sm text-foreground/85 sm:text-base">
            Orangutany suggests possible matches from a photo and shows look-alikes side by side, so you know what to
            check next or ask an expert about.
          </p>
          <a
            href="https://orangutany.com"
            className="mt-4 inline-block rounded-full bg-primary px-5 py-2 text-sm font-medium text-background transition hover:bg-primary/90"
          >
            Try a free scan
          </a>
          <p className="mt-4 text-sm font-semibold text-foreground">
            Never eat a wild mushroom based on an app, a photo or an article.
          </p>
        </section>

        {/* 15. Sources */}
        <section className="mt-10">
          <h2 className={h2}>Sources</h2>
          <ol className="mt-4 list-decimal space-y-2 pl-5 text-sm text-foreground/80">
            <li>City of Toronto, <a href={TORONTO_GUIDE} {...ext} className={link}>Mushrooms of Toronto</a>, Biodiversity Series (PDF).</li>
            <li>Ontario Parks, <a href={ONTARIO_PARKS} {...ext} className={link}>Fascinating fall fungi at Frontenac</a>, September 5, 2026.</li>
            <li>Parks Canada, Rouge National Urban Park: <a href={ROUGE_WINTER} {...ext} className={link}>winter activities</a> and <a href={ROUGE_LNT} {...ext} className={link}>Leave No Trace</a>.</li>
            <li>MushroomExpert.com: <a href={MX_FLAMMULINA} {...ext} className={link}><em>Flammulina velutipes</em></a> and <a href={MX_GALERINA} {...ext} className={link}><em>Galerina marginata</em></a>.</li>
            <li>Ontario Poison Centre, <a href="https://www.ontariopoisoncentre.ca/" {...ext} className={link}>ontariopoisoncentre.ca</a>; poisoncenters.org; nhs.uk; poisons.ie; austin.org.au; poisons.co.nz.</li>
            <li>Wang, P.-M., Liu, X.-B. et al. (2018). <a href={WANG_2018} {...ext} className={link}>Phylogeny and species delimitation of Flammulina: taxonomic status of winter mushroom in East Asia</a>. Mycological Progress 17: 1013–1030.</li>
          </ol>
          <p className="mt-3 text-xs text-muted-foreground">All sources checked December 19, 2026.</p>
        </section>

        {/* 16. Related */}
        <section className="mt-10">
          <h2 className={h2}>Related</h2>
          <div className="mt-4 grid gap-4 sm:grid-cols-3">
            {PHOTOS.related.map((r) => (
              <div key={r.href} className="rounded-xl border border-border/40 bg-card/40 p-3 transition hover:border-primary/40">
                <Link href={r.href} className="group block">
                  <NewsImg src={r.src} alt={r.alt} className="aspect-[4/3] w-full rounded-lg bg-black/40 object-contain" />
                  <p className="mt-2 text-sm font-medium text-foreground group-hover:text-primary">{r.title}</p>
                </Link>
                <p className="mt-1 text-[11px] text-muted-foreground">Photo: {r.author} / <a href={r.sourcePage} {...ext} className="text-primary hover:underline">{r.site}</a> (<a href={LICENSE_URL[r.license]} {...ext} className="text-primary hover:underline">{r.license}</a>)</p>
              </div>
            ))}
          </div>
        </section>
      </article>
    </>
  );
}
