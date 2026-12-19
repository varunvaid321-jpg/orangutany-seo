import { Metadata } from "next";
import Link from "next/link";
import { AdSlot } from "@/components/news/ad-slot";
import { PHOTOS, type Photo } from "./photos";

const TITLE = "What a Winter Walk Reveals About Toronto’s Mushrooms";
const DEK =
  "Fresh mushrooms are rare in a Toronto winter, but fallen logs and stumps still show what the forest’s fungi have been doing. Here is what to look for, and the one winter look-alike that can kill.";
const SLUG = "/news/toronto-winter-fungi";
const URL = `https://guide.orangutany.com${SLUG}`;

export const metadata: Metadata = {
  title: "Winter Mushrooms in Toronto: What to Look For (Dec 2026)",
  description:
    "Turkey tail, velvet foot and the old shelves on Toronto’s logs in winter: how to read them, how false turkey tail differs, and why deadly Galerina matters to winter foragers.",
  alternates: { canonical: SLUG },
  // Private preview until Varun approves; remove before merge.
  robots: { index: false, follow: false },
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

function Credit({ p }: { p: Photo }) {
  return (
    <>
      {" "}
      Photo: {p.author} /{" "}
      <a href={p.sourcePage} {...ext} className="text-primary hover:underline">
        {p.site}
      </a>{" "}
      ({p.license})
    </>
  );
}

function Figure({ p, caption, center = true, aspect }: { p: Photo; caption: React.ReactNode; center?: boolean; aspect?: string }) {
  return (
    <figure>
      <img
        src={p.src}
        alt={p.alt}
        className={`${aspect ?? ""} w-full rounded-xl bg-black/40 object-contain`}
        loading="lazy"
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
              {" "}· <time dateTime="2026-12-20">December 20, 2026</time> · Sources checked December 19, 2026
            </span>
          </p>
        </header>

        {/* 2. Hero */}
        <div className="my-6">
          <Figure p={PHOTOS.hero} caption={PHOTOS.hero.caption} />
        </div>

        {/* 3. Hook */}
        <section className={`mt-8 ${body}`}>
          <p className="text-lg leading-relaxed text-foreground/90 sm:text-xl">
            A fallen log beside a winter trail can look bare until you get close enough to see its edge. What looked
            like a flake of bark turns out to be a little fan banded in brown and grey. Then you notice three more,
            stacked like shingles. In December, one log looked at carefully can show you more than the whole forest
            floor.
          </p>
          <p>
            Toronto&apos;s ravines and parks don&apos;t stop being fungal country when the snow comes. Most of what
            you&apos;ll see is left over from warmer months, but a few species do grow in the cold, and one of the
            mushrooms that turns up on winter wood is deadly. Knowing the difference matters more than knowing the
            names.
          </p>
        </section>

        {/* 4. 30-second version */}
        <aside className="my-8 rounded-xl border border-primary/30 bg-primary/5 p-5">
          <h2 className="font-[family-name:var(--font-heading)] text-base font-semibold text-foreground sm:text-lg">
            The 30-second version
          </h2>
          <ul className="mt-3 list-disc space-y-1.5 pl-5 text-sm leading-relaxed text-foreground/85 sm:text-base">
            <li>Fresh mushrooms are rare in a Toronto winter; most of what you see are old, woody shelves on logs and stumps (City of Toronto).</li>
            <li>Turkey tail has tiny pores underneath. Its look-alike, false turkey tail, is smooth underneath (Ontario Parks).</li>
            <li>Velvet foot can appear after the first snow or in a thaw. Deadly <em>Galerina</em> also grows on wood and has been mistaken for it.</li>
            <li>In Rouge National Urban Park, stay on designated trails and leave mushrooms where they are. Trails are not maintained in winter.</li>
            <li>If anyone eats a wild mushroom, call the Ontario Poison Centre at 1-800-268-9017 right away. Don&apos;t wait for symptoms.</li>
          </ul>
        </aside>

        {/* 5. What is out there */}
        <section className="mt-10">
          <h2 className={h2}>Look on the wood, not just at your feet</h2>
          <div className={`mt-4 ${body}`}>
            <p>
              The City of Toronto&apos;s{" "}
              <a href={TORONTO_GUIDE} {...ext} className={link}>Mushrooms of Toronto</a> guide puts it plainly: it is
              rare to find fresh mushrooms here in winter. What you&apos;re more likely to see are old polypores, the
              tough, shelf-like fungi, left over from the previous season on trees and stumps. Only a few of them are
              perennial and keep growing year after year, so a shelf you see in December most likely did not grow in
              December.
            </p>
            <p>
              Start with the end of a fallen trunk or the side of a stump you can see from the trail. Check the
              shadow line where the wood meets the leaf litter, where a row of shelves stands out against the snow.
              What you&apos;re seeing is only the fruiting part. Most of each fungus is a network of threads inside the
              wood, slowly breaking it down and returning it to the soil.
            </p>
            <p>
              The same guide names a few that last into the cold. Turkey tail can be found all year. Birch polypore,
              the pale, rounded bracket on dead birch, may last through the winter. Tinder polypore and artist&apos;s
              conk are perennial, adding a new layer each year. And one true mushroom with a cap and stem, the velvet
              foot, is a cool-weather species that can appear after the first snow or during a thaw.
            </p>
          </div>
        </section>

        {/* 6. Species card */}
        <section className="mt-10 grid gap-5 rounded-xl border border-border/50 bg-card/50 p-5 sm:grid-cols-[minmax(0,260px)_1fr]">
          <Figure p={PHOTOS.card} caption={PHOTOS.card.caption} center={false} />
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-primary">Species card</p>
            <h2 className="mt-1 font-[family-name:var(--font-heading)] text-lg font-semibold text-foreground sm:text-xl">
              Turkey tail (<em>Trametes versicolor</em>)
            </h2>
            <dl className="mt-3 grid gap-2 text-sm text-foreground/85">
              <div><dt className="inline font-semibold">Shape: </dt><dd className="inline">thin, leathery fans, often in overlapping tiers or rosettes.</dd></div>
              <div><dt className="inline font-semibold">Top: </dt><dd className="inline">concentric bands that vary a lot in colour: browns, greys, tans, sometimes blue or green.</dd></div>
              <div><dt className="inline font-semibold">Underside: </dt><dd className="inline">white to pale, covered in tiny pores, about 3 to 5 per millimetre.</dd></div>
              <div><dt className="inline font-semibold">Where: </dt><dd className="inline">dead hardwood logs, stumps and branches.</dd></div>
              <div><dt className="inline font-semibold">When: </dt><dd className="inline">all year; old fans stay visible through winter.</dd></div>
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
            <li><strong>Ontario Poison Centre:</strong> <a href="tel:18002689017" className={link}>1-800-268-9017</a>, 24 hours a day.</li>
            <li><strong>Emergency:</strong> call <a href="tel:911" className={link}>911</a> if someone is very unwell.</li>
            <li><strong>Rouge National Urban Park:</strong> trails are <a href={ROUGE_WINTER} {...ext} className={link}>not maintained in winter</a>; check conditions first, stay on designated trails and leave mushrooms undisturbed (<a href={ROUGE_LNT} {...ext} className={link}>Leave No Trace</a>).</li>
            <li><strong>Ontario Parks:</strong> foraging for mushrooms is prohibited in provincial parks (<a href={ONTARIO_PARKS} {...ext} className={link}>Ontario Parks</a>).</li>
          </ul>
        </aside>

        {/* 8. Look-alike pair: turkey tail vs false turkey tail */}
        <section className="mt-10">
          <h2 className={h2}>Turn it over: turkey tail or false turkey tail?</h2>
          <div className={`mt-4 ${body}`}>
            <p>
              The banded top is what everyone notices, and it is the least reliable clue. Ontario Parks points out that
              turkey tail&apos;s colour zones vary a great deal, and that a common look-alike, false turkey tail
              (a <em>Stereum</em> species), has an underside that is completely smooth, like parchment, with no pores at
              all. Turkey tail&apos;s underside is covered in pores so small you may need a hand lens to see them.
            </p>
            <p>
              The useful lesson isn&apos;t to name a fungus from its stripes. It&apos;s to notice when the underside
              tells a different story from the top. If you can&apos;t see the underside from where you stand without
              breaking anything off, leave the identification open.
            </p>
          </div>
          <div className="mt-6 grid grid-cols-2 gap-3 sm:gap-4">
            <Figure p={PHOTOS.pairLeft} caption={PHOTOS.pairLeft.caption} center={false} aspect="aspect-[4/3]" />
            <Figure p={PHOTOS.pairRight} caption={PHOTOS.pairRight.caption} center={false} aspect="aspect-[4/3]" />
          </div>
        </section>

        {/* 9. Winter fruiter vs deadly look-alike */}
        <section className="mt-10">
          <h2 className={h2}>The winter mushroom with a deadly twin</h2>
          <div className={`mt-4 ${body}`}>
            <p>
              Velvet foot (<em>Flammulina velutipes</em>) is one of the few mushrooms that actually grows in the cold.
              It comes up in clusters on dead hardwood in late fall and winter, with sticky orange-brown caps and
              stems that turn dark and velvety toward the base. The long, thin white enoki sold in shops is a
              cultivated form grown in the dark, and looks nothing like the wild one.
            </p>
            <p>
              The danger is <em>Galerina marginata</em>, a small brown mushroom that also grows on wood and can be
              found at almost any time of year, according to{" "}
              <a href={MX_GALERINA} {...ext} className={link}>MushroomExpert.com</a>. It contains the same liver-destroying
              toxins as the death cap. To an untrained eye, a cluster of small brown mushrooms on a winter log can be
              either one. Experts separate them using several features together, including spore print colour (white
              for velvet foot, rusty brown for <em>Galerina</em>, per{" "}
              <a href={MX_FLAMMULINA} {...ext} className={link}>MushroomExpert.com</a>), but no single feature makes a
              wild mushroom safe to eat.
            </p>
          </div>
          <div className="mt-6 grid gap-4 sm:grid-cols-2">
            <Figure p={PHOTOS.velvet} caption={PHOTOS.velvet.caption} center={false} aspect="aspect-[4/3]" />
            <figure>
              <img src={PHOTOS.galerina.src} alt={PHOTOS.galerina.alt} className="aspect-[4/3] w-full rounded-xl bg-black/40 object-contain" loading="lazy" />
              <figcaption className="mt-2 text-xs text-muted-foreground">
                <span role="img" aria-label="Deadly" title="Deadly" className="mb-1.5 inline-flex h-8 w-8 items-center justify-center rounded-full bg-red-600 text-xl leading-none text-white">
                  ☠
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
            <li>Call your poison centre now. Do not wait for symptoms; with amatoxin mushrooms like <em>Galerina</em> they can take hours to start.</li>
            <li>Keep any leftover mushroom, cooked or raw, in a paper bag or waxed paper (not plastic) in the fridge, for the doctors.</li>
            <li>Note what was eaten, how much and when.</li>
            <li>If the person is very unwell, call your emergency number.</li>
          </ol>
          <div className="mt-4 grid gap-x-6 gap-y-1.5 text-sm text-foreground/90 sm:grid-cols-2">
            <p><strong>Ontario:</strong> Ontario Poison Centre <a href="tel:18002689017" className={link}>1-800-268-9017</a>; other provinces: <a href="https://www.ontariopoisoncentre.ca/get-help/canadian-poison-centres/" {...ext} className={link}>list of Canadian poison centres</a></p>
            <p><strong>United States:</strong> Poison Help <a href="tel:18002221222" className={link}>1-800-222-1222</a></p>
            <p><strong>United Kingdom:</strong> NHS <a href="tel:111" className={link}>111</a>; emergency <a href="tel:999" className={link}>999</a></p>
            <p><strong>Ireland:</strong> Public Poisons Line <a href="tel:+35318092166" className={link}>01 809 2166</a> (8am to 10pm); emergency 999 or 112</p>
            <p><strong>Australia:</strong> Poisons Information <a href="tel:131126" className={link}>13 11 26</a>; emergency 000</p>
            <p><strong>New Zealand:</strong> National Poisons Centre <a href="tel:0800764766" className={link}>0800 764 766</a>; emergency 111</p>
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
              &ldquo;Rare to find any fresh mushrooms in Toronto in the winter.&rdquo;
              <footer className="mt-1 text-xs not-italic text-muted-foreground">City of Toronto, <em>Mushrooms of Toronto</em> (Biodiversity Series)</footer>
            </blockquote>
            <blockquote className="border-l-4 border-primary/50 pl-4 italic text-foreground/90">
              &ldquo;Completely smooth like parchment.&rdquo;
              <footer className="mt-1 text-xs not-italic text-muted-foreground">Ontario Parks, on the underside of false turkey tail</footer>
            </blockquote>
            <p>
              Both point to the same habit: slow down and look closely, rather than hunting for something to take home.
              Ontario Parks reminds visitors that picking mushrooms is not allowed in provincial parks, and Parks
              Canada asks people in Rouge to leave natural objects, mushrooms included, where they find them.
            </p>
          </div>
        </section>

        <AdSlot id="news-mid" />

        {/* 12. Bring back photos */}
        <section className="mt-10">
          <h2 className={h2}>Bring back a photo set, not a specimen</h2>
          <div className={`mt-4 ${body}`}>
            <p>
              Take a wide shot showing the whole log or stump, then a closer one of how the shelves attach. If you can
              see the underside without moving the fungus or leaving the trail, photograph that too. Note the date and
              what it was growing on: a birch, a maple, a conifer.
            </p>
            <p>
              Then come back. Photographing the same log on a second walk, weeks later, gives you something a single
              close-up can&apos;t: a record of what changed. Velvet foot that appears in a January thaw may be gone a
              week later; a perennial conk will have barely moved. If a log is out of reach or the path is icy, move on
              to the next one.
            </p>
          </div>
        </section>

        {/* 13. Did you know? */}
        <aside className="my-10 rounded-xl border border-amber-400/30 bg-amber-400/5 p-5">
          <h2 className="font-[family-name:var(--font-heading)] text-base font-semibold text-foreground sm:text-lg">Did you know?</h2>
          <p className="mt-2 text-sm leading-relaxed text-foreground/85 sm:text-base">
            Artist&apos;s conk gets its name from its pale underside: scratch it and the mark turns dark brown and stays,
            so people have drawn pictures on it. It is perennial, so the same bracket can sit on a Toronto stump for
            years, adding a new layer each season.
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
            <li>Ontario Poison Centre, <a href="https://ontariopoisoncentre.ca/" {...ext} className={link}>ontariopoisoncentre.ca</a>.</li>
          </ol>
          <p className="mt-3 text-xs text-muted-foreground">All sources checked December 19, 2026.</p>
        </section>

        {/* 16. Related */}
        <section className="mt-10">
          <h2 className={h2}>Related</h2>
          <div className="mt-4 grid gap-4 sm:grid-cols-3">
            {PHOTOS.related.map((r) => (
              <Link key={r.href} href={r.href} className="group rounded-xl border border-border/40 bg-card/40 p-3 transition hover:border-primary/40">
                <img src={r.src} alt={r.alt} className="aspect-[4/3] w-full rounded-lg bg-black/40 object-contain" loading="lazy" />
                <p className="mt-2 text-sm font-medium text-foreground group-hover:text-primary">{r.title}</p>
                <p className="mt-1 text-[11px] text-muted-foreground">Photo: {r.author} / {r.site} ({r.license})</p>
              </Link>
            ))}
          </div>
        </section>
      </article>
    </>
  );
}
