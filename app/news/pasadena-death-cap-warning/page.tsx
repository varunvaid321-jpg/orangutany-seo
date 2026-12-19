import { Metadata } from "next";
import Link from "next/link";
import { AdSlot } from "@/components/news/ad-slot";

const TITLE = "Death Caps Are Back: Why Pasadena Is Telling People Not to Pick Mushrooms";
const DEK =
  "After El Niño rains, Pasadena's health department is warning residents not to forage. California's last season brought 50 poisonings, 4 liver transplants and 4 deaths.";
const URL = "https://guide.orangutany.com/news/pasadena-death-cap-warning";
const HERO = "/news/pasadena-death-cap-warning/hero-death-cap-mature.jpg";

export const metadata: Metadata = {
  title: "Pasadena Death Cap Warning After El Niño Rains (Dec 2026)",
  description:
    "Pasadena Public Health is urging people not to pick or eat wild mushrooms after El Niño rains. What happened, how death caps fool people, and what to do in the first hour.",
  alternates: { canonical: "/news/pasadena-death-cap-warning" },
  openGraph: {
    title: TITLE,
    description: DEK,
    type: "article",
    images: [{ url: HERO, alt: "Two death cap mushrooms on a forest floor" }],
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "NewsArticle",
  headline: TITLE,
  description: DEK,
  image: [`https://guide.orangutany.com${HERO}`],
  datePublished: "2026-12-19T09:00:00-08:00",
  dateModified: "2026-12-19T09:00:00-08:00",
  author: { "@type": "Person", name: "Sofia Andersson", url: "https://guide.orangutany.com/authors/sofia-andersson" },
  publisher: {
    "@type": "Organization",
    name: "Orangutany",
    url: "https://orangutany.com",
    logo: { "@type": "ImageObject", url: "https://orangutany.com/icon.png" },
  },
  mainEntityOfPage: { "@type": "WebPage", "@id": URL },
  about: [{ "@type": "Thing", name: "Amanita phalloides" }, { "@type": "Thing", name: "Amanita ocreata" }],
  contentLocation: { "@type": "Place", name: "Pasadena, California" },
};

const link = "text-primary underline hover:text-primary/80 transition";
const body = "space-y-4 text-sm leading-relaxed text-foreground/80 sm:text-base sm:leading-relaxed";
const h2 = "font-[family-name:var(--font-heading)] text-xl font-semibold text-foreground sm:text-2xl";

function Credit({ by, href, license, site = "Wikimedia Commons" }: { by: string; href: string; license: string; site?: string }) {
  return (
    <>
      {" "}
      Photo: {by} /{" "}
      <a href={href} target="_blank" rel="noopener noreferrer" className="text-primary hover:underline">
        {site}
      </a>{" "}
      ({license})
    </>
  );
}

export default function PasadenaDeathCapWarningPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      <article className="mx-auto max-w-4xl px-6 py-10">
        {/* 1. Headline and dek */}
        <header>
          <p className="text-xs font-semibold uppercase tracking-wider text-primary">
            <Link href="/news" className="hover:underline">News</Link> · Southern California
          </p>
          <h1 className="mt-2 font-[family-name:var(--font-heading)] text-2xl font-bold leading-tight text-foreground sm:text-3xl md:text-4xl">
            {TITLE}
          </h1>
          <p className="mt-3 text-base leading-relaxed text-foreground/85 sm:text-lg">{DEK}</p>
        </header>

        {/* 2. Hero (whole photo, never cropped) */}
        <figure className="my-6">
          <img
            src={HERO}
            alt="A fully grown death cap (Amanita phalloides) with a wide, open yellow-green cap, standing in beech leaf litter with a young one beside it"
            className="w-full rounded-xl bg-black/40 object-contain"
          />
          <figcaption className="mt-2 text-center text-xs text-muted-foreground">
            A fully grown death cap (<em>Amanita phalloides</em>), cap opened wide, with a young one beside it. Note the
            skirt on the stem and the cup at the base.
            <Credit by="Krzysztof Ślusarczyk" href="https://commons.wikimedia.org/wiki/File:03_Amanita_phalloides_in_Zalas,_Poland.jpg" license="CC BY 3.0" />
          </figcaption>
        </figure>

        {/* 3. Byline and date */}
        <p className="text-xs text-muted-foreground">
          By{" "}
          <Link href="/authors/sofia-andersson" className="text-primary hover:underline">
            Sofia Andersson
          </Link>{" "}
          · <time dateTime="2026-12-19">December 19, 2026</time> · Sources checked December 19, 2026
        </p>

        {/* 4. Hook */}
        <section className={`mt-8 ${body}`}>
          <p className="text-lg leading-relaxed text-foreground/90 sm:text-xl">
            Rain has finally soaked Southern California, and with it comes a mushroom season that health officials are
            not celebrating. On December 15, Pasadena&apos;s Public Health Department asked residents to do something
            simple and unusual: leave wild mushrooms alone. Don&apos;t pick them, don&apos;t handle them, and don&apos;t
            eat them.
          </p>
          <p>
            The reason is a pale, ordinary-looking mushroom that has already had a terrible year in California. Between
            November 2025 and May 2026, the{" "}
            <a href="https://www.cdph.ca.gov/Programs/CCDPHP/DEODC/EHIB/Pages/EIS/Poisonous-Mushrooms.aspx" target="_blank" rel="noopener noreferrer" className={link}>
              California Department of Public Health
            </a>{" "}
            counted 50 people poisoned by the death cap and its close relative, the Western destroying angel. Four of
            them died. At least four more needed new livers.
          </p>
          <p>
            Pasadena has had no confirmed cases this year. Officials want to keep it that way.
          </p>
        </section>

        {/* 5. The 30-second version */}
        <aside className="my-8 rounded-xl border border-primary/30 bg-primary/5 p-5">
          <h2 className="font-[family-name:var(--font-heading)] text-base font-semibold text-foreground sm:text-lg">
            The 30-second version
          </h2>
          <ul className="mt-3 list-disc space-y-1.5 pl-5 text-sm leading-relaxed text-foreground/85 sm:text-base">
            <li>Pasadena Public Health (Dec 15, 2026) is urging people not to forage, handle or eat wild mushrooms after El Niño rains.</li>
            <li>The danger: the death cap (<em>Amanita phalloides</em>) and Western destroying angel (<em>Amanita ocreata</em>).</li>
            <li>California&apos;s 2025&ndash;26 season: 50 poisonings, at least 4 liver transplants, 4 deaths (CDPH).</li>
            <li>Cooking, boiling, freezing or drying does not make them safe.</li>
            <li>Symptoms can take 6 to 24 hours to start. If you think someone ate one, call Poison Control at 1-800-222-1222 right away. Don&apos;t wait for symptoms.</li>
          </ul>
        </aside>

        {/* 6. What happened */}
        <section className="mt-10">
          <h2 className={h2}>What happened</h2>
          <div className={`mt-4 ${body}`}>
            <p>
              The warning came in a{" "}
              <a href="https://www.cityofpasadena.net/public-health/news-announcements/pasadena-public-health-department-urges-community-to-avoid-foraging-wild-mushrooms-following-el-nino-rains/" target="_blank" rel="noopener noreferrer" className={link}>
                notice from the City of Pasadena Public Health Department
              </a>{" "}
              on December 15, 2026, and was{" "}
              <a href="https://mynewsla.com/weather/2026/12/15/pasadena-officials-warn-against-eating-wild-mushrooms/" target="_blank" rel="noopener noreferrer" className={link}>
                reported the same day by MyNewsLA
              </a>
              . The department says recent El Niño storms have created the damp, mild conditions that poisonous mushrooms
              like. It also asks people to be careful with mushrooms sold by street vendors, since there is no way to
              know where they were picked.
            </p>
            <p>
              Pasadena&apos;s notice points to a health advisory the California Department of Public Health sent to
              doctors on November 25, 2026, about poisonous mushrooms linked to severe liver damage, including in the
              Los Angeles area. As of December 14, the city reported no confirmed mushroom poisonings in Pasadena this
              year.
            </p>
          </div>
          <figure className="my-6">
            <img
              src="/news/pasadena-death-cap-warning/death-caps-leaf-litter.jpg"
              alt="Death caps of different ages growing in deep autumn leaf litter on a forest floor, with ferns behind"
              className="w-full rounded-xl bg-black/40 object-contain"
              loading="lazy"
            />
            <figcaption className="mt-2 text-center text-xs text-muted-foreground">
              Death caps rising through leaf litter: the kind of spot they appear in after rain.
              <Credit by="Krzysztof Ślusarczyk" href="https://commons.wikimedia.org/wiki/File:01_Amanita_phalloides_in_Zalas,_Poland.jpg" license="CC BY 3.0" />
            </figcaption>
          </figure>
          <div className={body}>
            <p>
              The state&apos;s own numbers explain the worry. On its{" "}
              <a href="https://www.cdph.ca.gov/Programs/CCDPHP/DEODC/EHIB/Pages/EIS/Poisonous-Mushrooms.aspx" target="_blank" rel="noopener noreferrer" className={link}>
                Poisonous Wild Mushrooms page
              </a>{" "}
              (last updated December 2, 2026), CDPH lists 50 cases between November 18, 2025 and May 19, 2026, all
              hospitalized, with at least four liver transplants and four deaths. California normally sees fewer than
              five amatoxin poisonings a year. The previous big outbreak, in 2016, had 14 cases and no reported deaths.
            </p>
            <p>
              Last season&apos;s hospital cases were spread across Northern and Central California, from Humboldt and
              Sonoma down to Monterey and San Luis Obispo, plus the Sacramento area and Yuba County. Los Angeles County
              was not on that list. A wet winter in the south is exactly why officials are speaking up early. Since June
              2026, doctors in California have had to report amatoxin poisonings to public health, so cases this season will
              be counted more completely than before.
            </p>
          </div>
        </section>

        {/* 7. Species card */}
        <section className="mt-10 grid gap-5 rounded-xl border border-red-500/30 bg-red-500/5 p-5 sm:grid-cols-[minmax(0,240px)_1fr]">
          <figure>
            <img
              src="/news/pasadena-death-cap-warning/species-card-death-cap-young.jpg"
              alt="A young death cap growing in leaf litter, its olive cap still rounded and its white cup (volva) visible at the base"
              className="w-full rounded-lg bg-black/40 object-contain"
              loading="lazy"
            />
            <figcaption className="mt-2 text-xs text-muted-foreground">
              A young death cap in place, with the white cup at its base showing.
              <Credit by="Krzysztof Ślusarczyk" href="https://commons.wikimedia.org/wiki/File:02_Amanita_phalloides_in_Zalas,_Poland.jpg" license="CC BY 3.0" />
            </figcaption>
          </figure>
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-red-400">Species card · Deadly</p>
            <h2 className="mt-1 font-[family-name:var(--font-heading)] text-lg font-semibold text-foreground sm:text-xl">
              Death cap (<em>Amanita phalloides</em>)
            </h2>
            <dl className="mt-3 grid gap-2 text-sm text-foreground/85">
              <div><dt className="inline font-semibold">Cap: </dt><dd className="inline">greenish yellow to olive, sometimes pale or almost white, smooth, 5 to 15 cm.</dd></div>
              <div><dt className="inline font-semibold">Gills: </dt><dd className="inline">white, free from the stem, staying white with age.</dd></div>
              <div><dt className="inline font-semibold">Stem: </dt><dd className="inline">white with a thin skirt (ring) near the top.</dd></div>
              <div><dt className="inline font-semibold">Base: </dt><dd className="inline">a white, sac-like cup (volva), often hidden underground.</dd></div>
              <div><dt className="inline font-semibold">Where: </dt><dd className="inline">under oaks and other planted trees, in parks, gardens and streets.</dd></div>
              <div><dt className="inline font-semibold">Poison: </dt><dd className="inline">amatoxins, which destroy the liver. Not destroyed by cooking.</dd></div>
            </dl>
            <p className="mt-3 text-sm">
              <Link href="/mushrooms/amanita-phalloides" className={link}>Full death cap guide</Link>
            </p>
          </div>
        </section>

        {/* 8. Regional box */}
        <aside className="my-8 rounded-xl border border-border/50 bg-card/50 p-5">
          <h2 className="font-[family-name:var(--font-heading)] text-base font-semibold text-foreground sm:text-lg">
            In Southern California
          </h2>
          <ul className="mt-3 space-y-1.5 text-sm text-foreground/85 sm:text-base">
            <li><strong>California Poison Control:</strong> <a href="tel:18002221222" className={link}>1-800-222-1222</a>, free, 24/7, many languages.</li>
            <li><strong>Pasadena City Service Center:</strong> <a href="tel:6267447311" className={link}>(626) 744-7311</a> for questions about the city&apos;s notice.</li>
            <li><strong>Emergency:</strong> call <a href="tel:911" className={link}>911</a> if someone is very unwell.</li>
            <li>Bring any leftover mushroom to the hospital in a <strong>paper bag</strong> or waxed paper, not plastic, and keep it in the fridge (CDPH).</li>
          </ul>
        </aside>

        {/* 9. How it fools people + look-alike pair */}
        <section className="mt-10">
          <h2 className={h2}>Why it fools experienced foragers</h2>
          <div className={`mt-4 ${body}`}>
            <p>
              Pasadena&apos;s public health director, Manuel Carmona, warns that they can look and taste just like the mushrooms people buy and cook.
              There is no warning smell or bitter taste. The danger is the delay. By the time someone feels sick, the
              toxin has already reached the liver.
            </p>
            <p>
              Young death caps start as white, egg-shaped buttons. At that stage they look a lot like the paddy straw
              mushroom, which many people buy fresh or canned at home in Asia. People who grew up picking those eggs have
              been poisoned in California and elsewhere when the egg they picked was a death cap. Cutting a button in
              half lengthwise shows the outline of a cap and stem inside, but that does not rule out a death cap.
            </p>
          </div>
          <div className="mt-6 grid gap-4 sm:grid-cols-2">
            <figure>
              <img
                src="/news/pasadena-death-cap-warning/pair-death-cap.jpg"
                alt="A whole death cap in leaf litter: olive-green cap, white stem with a skirt, and a large white cup at the base"
                className="aspect-[4/5] w-full rounded-lg bg-black/40 object-contain"
                loading="lazy"
              />
              <figcaption className="mt-2 text-xs text-muted-foreground">
                <span role="img" aria-label="Deadly" title="Deadly" className="mb-1 inline-flex items-center rounded-md bg-red-600 px-2.5 py-0.5 text-lg font-bold leading-none text-white">
                  ☠
                </span>
                <br />
                Death cap (<em>Amanita phalloides</em>): white gills, a skirt on the stem, a cup at the base.
                <Credit by="Björn S." href="https://commons.wikimedia.org/wiki/File:Amanita_phalloides_(29069663302).jpg" license="CC BY-SA 2.0" />
              </figcaption>
            </figure>
            <figure>
              <img
                src="/news/pasadena-death-cap-warning/pair-paddy-straw.jpg"
                alt="A paddy straw mushroom growing in leaf litter: grey cap, pink gills, no skirt on the stem, and a brownish cup at the base"
                className="aspect-[4/5] w-full rounded-lg bg-black/40 object-contain"
                loading="lazy"
              />
              <figcaption className="mt-2 text-xs text-muted-foreground">
                <span className="mb-1 inline-flex items-center gap-1.5 rounded-md bg-green-600 px-2.5 py-1 text-sm font-bold text-white">
                  <span aria-hidden="true">✓</span> Edible (the kind sold in shops)
                </span>
                <br />
                Paddy straw mushroom (<em>Volvariella volvacea</em>): pink gills and no skirt. Its egg stage is what gets confused with young death caps.
                <Credit by="Kurt Miller" href="https://www.inaturalist.org/observations/222666094" license="CC BY-SA" site="iNaturalist" />
              </figcaption>
            </figure>
          </div>
          <p className="mt-3 text-sm">
            <Link href="/compare/amanita-phalloides-vs-volvariella-volvacea" className={link}>
              Side by side: death cap vs paddy straw mushroom
            </Link>
          </p>
        </section>

        {/* 10. First-hour safety box */}
        <aside className="my-10 rounded-xl border-2 border-red-500/50 bg-red-500/10 p-5">
          <h2 className="font-[family-name:var(--font-heading)] text-base font-semibold text-foreground sm:text-lg">
            If someone may have eaten a wild mushroom: the first hour
          </h2>
          <ol className="mt-3 list-decimal space-y-1.5 pl-5 text-sm leading-relaxed text-foreground/90 sm:text-base">
            <li>Call your poison center now. Do not wait for symptoms; they can take 6 to 24 hours.</li>
            <li>Keep any leftover mushroom, cooked or raw, in a paper bag or waxed paper (not plastic) in the fridge, for the doctors.</li>
            <li>Note what was eaten, how much and when.</li>
            <li>If the person is very unwell, call your emergency number.</li>
          </ol>
          <div className="mt-4 grid gap-x-6 gap-y-1.5 text-sm text-foreground/90 sm:grid-cols-2">
            <p><strong>United States:</strong> Poison Help <a href="tel:18002221222" className={link}>1-800-222-1222</a></p>
            <p><strong>Canada (Ontario):</strong> <a href="tel:18002689017" className={link}>1-800-268-9017</a>; other provinces: <a href="https://www.ontariopoisoncentre.ca/get-help/canadian-poison-centres/" target="_blank" rel="noopener noreferrer" className={link}>list of Canadian poison centres</a></p>
            <p><strong>United Kingdom:</strong> NHS <a href="tel:111" className={link}>111</a>; emergency <a href="tel:999" className={link}>999</a></p>
            <p><strong>Ireland:</strong> Public Poisons Line <a href="tel:+35318092166" className={link}>01 809 2166</a> (8am to 10pm); emergency 999 or 112</p>
            <p><strong>Australia:</strong> Poisons Information <a href="tel:131126" className={link}>13 11 26</a>; emergency 000</p>
            <p><strong>New Zealand:</strong> National Poisons Centre <a href="tel:0800764766" className={link}>0800 764 766</a>; emergency 111</p>
          </div>
          <p className="mt-3 text-xs text-muted-foreground">
            Numbers checked on each agency&apos;s website on December 19, 2026: poisoncenters.org, calpoison.org,
            ontariopoisoncentre.ca, nhs.uk, poisons.ie, austin.org.au (Victorian Poisons Information Centre), poisons.co.nz.
          </p>
        </aside>

        {/* 11. Expert quotes */}
        <section className="mt-10">
          <h2 className={h2}>What officials are saying</h2>
          <div className={`mt-4 ${body}`}>
            <blockquote className="border-l-4 border-primary/50 pl-4 italic text-foreground/90">
              &ldquo;Eating a poisonous mushroom can cause severe illness, liver failure, and death.&rdquo;
              <footer className="mt-1 text-xs not-italic text-muted-foreground">Dr. Parveen Kaur, Health Officer, City of Pasadena</footer>
            </blockquote>
            <p>
              Both the city and the state give the same advice. The safest choice is not to pick or eat wild mushrooms at
              all, even ones that look familiar, and not to eat dishes made with mushrooms someone else foraged. Buy
              mushrooms from grocery stores and trusted shops. Keep an eye on young children outdoors, and keep dogs away
              from wild mushrooms in yards and parks. Both agencies also say not to rely on identification apps, social
              media posts, online photos or AI tools to identify a mushroom before eating it.
            </p>
            <p>
              CDPH describes how the poisoning unfolds. In the first stage, from about 6 hours to a day after eating,
              people get stomach pain and cramps, nausea, vomiting and diarrhea. Around 18 to 36 hours they may seem to recover. Then, two
              to four days in, serious liver damage and kidney injury can set in, sometimes needing a transplant. That false recovery is why calling early matters so much.
            </p>
          </div>
        </section>

        <AdSlot id="news-mid" />

        {/* 12. Bigger picture */}
        <section className="mt-10">
          <h2 className={h2}>The bigger picture</h2>
          <div className={`mt-4 ${body}`}>
            <p>
              The death cap is not native to California. Genetic studies suggest it arrived from Europe, most likely on the
              roots of imported trees, and it has been spreading through oak woodlands and planted streets ever since. It
              now turns up from British Columbia down to California&apos;s Central Coast. We followed that spread in{" "}
              <Link href="/articles/death-caps-spreading-north-america" className={link}>
                Death Caps Are Spreading Across North America
              </Link>
              .
            </p>
            <p>
              Last winter showed what happens when a wet season meets a mushroom that looks ordinary. Our earlier report on{" "}
              <Link href="/articles/california-death-cap-outbreak" className={link}>
                California&apos;s death cap outbreak
              </Link>{" "}
              covers the families affected and why newcomers who forage back home are often most at risk. CDPH&apos;s
              final count for that season, 50 cases, is roughly ten times what the state usually sees in a year.
            </p>
            <p>
              The Western destroying angel is the other half of the problem. It is pure white, native to California and
              usually fruits later, from late winter into spring. A white mushroom with a skirt and a cup should be treated
              as deadly.
            </p>
          </div>
          <figure className="mt-6">
            <img
              src="/news/pasadena-death-cap-warning/destroying-angel.jpg"
              alt="A tall, pure white destroying angel with a skirt on its stem, growing on a forest floor with green woodland behind"
              className="w-full rounded-xl bg-black/40 object-contain"
              loading="lazy"
            />
            <figcaption className="mt-2 text-center text-xs text-muted-foreground">
              A destroying angel photographed in Quebec, a close relative of California&apos;s Western destroying angel (<em>Amanita ocreata</em>). All destroying angels are deadly.
              <Credit by="Cephas" href="https://commons.wikimedia.org/wiki/File:Amanita_virosa_UL_01.jpg" license="CC BY-SA 4.0" />
            </figcaption>
          </figure>
        </section>

        {/* 13. Did you know? */}
        <aside className="my-10 rounded-xl border border-amber-400/30 bg-amber-400/5 p-5">
          <h2 className="font-[family-name:var(--font-heading)] text-base font-semibold text-foreground sm:text-lg">Did you know?</h2>
          <p className="mt-2 text-sm leading-relaxed text-foreground/85 sm:text-base">
            The cup at the base of a death cap is often buried in soil or leaves. Pick a mushroom by snapping the stem and
            you can leave the most telling feature behind. If anyone gets sick, bring whatever is left of the mushroom to the
            hospital, as CDPH advises.
          </p>
        </aside>

        <AdSlot id="news-lower" />

        {/* 14. Free scan block */}
        <section className="my-10 rounded-xl border border-primary/40 bg-primary/10 p-6 text-center">
          <h2 className="font-[family-name:var(--font-heading)] text-lg font-semibold text-foreground sm:text-xl">
            Found a mushroom and want to learn what it might be?
          </h2>
          <p className="mx-auto mt-2 max-w-xl text-sm text-foreground/85 sm:text-base">
            Orangutany suggests possible matches from a photo and shows dangerous look-alikes side by side, so you know what
            to ask an expert about.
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
            <li>
              City of Pasadena Public Health Department,{" "}
              <a href="https://www.cityofpasadena.net/public-health/news-announcements/pasadena-public-health-department-urges-community-to-avoid-foraging-wild-mushrooms-following-el-nino-rains/" target="_blank" rel="noopener noreferrer" className={link}>
                notice urging residents to avoid foraging wild mushrooms after El Niño rains
              </a>
              , December 15, 2026.
            </li>
            <li>
              MyNewsLA,{" "}
              <a href="https://mynewsla.com/weather/2026/12/15/pasadena-officials-warn-against-eating-wild-mushrooms/" target="_blank" rel="noopener noreferrer" className={link}>
                Pasadena officials warn against eating wild mushrooms
              </a>
              , December 15, 2026.
            </li>
            <li>
              California Department of Public Health,{" "}
              <a href="https://www.cdph.ca.gov/Programs/CCDPHP/DEODC/EHIB/Pages/EIS/Poisonous-Mushrooms.aspx" target="_blank" rel="noopener noreferrer" className={link}>
                Poisonous Wild Mushrooms
              </a>
              , last updated December 2, 2026 (all case, transplant and death figures).
            </li>
            <li>
              California Poison Control System,{" "}
              <a href="https://calpoison.org/" target="_blank" rel="noopener noreferrer" className={link}>calpoison.org</a>
              ; America&apos;s Poison Centers,{" "}
              <a href="https://poisoncenters.org/" target="_blank" rel="noopener noreferrer" className={link}>poisoncenters.org</a>.
            </li>
            <li>
              Pringle A. et al. (2009), The ectomycorrhizal fungus <em>Amanita phalloides</em> was introduced and is
              expanding its range on the west coast of North America, <em>Molecular Ecology</em>.
            </li>
          </ol>
        </section>

        {/* 16. Related */}
        <section className="mt-10">
          <h2 className={h2}>Related</h2>
          <div className="mt-4 grid gap-4 sm:grid-cols-3">
            {[
              { href: "/articles/california-death-cap-outbreak", title: "California's death cap outbreak", img: "/images/species/amanita-phalloides/04-mature.jpg", alt: "A young and a mature death cap standing in moss and beech leaves", credit: ["Holger Krisp", "https://commons.wikimedia.org/wiki/File:Gr%C3%BCne_Gift-Wulstling_Amanita_phalloides.jpg", "CC BY-SA 4.0"] },
              { href: "/articles/death-caps-spreading-north-america", title: "Death caps are spreading across North America", img: "/news/pasadena-death-cap-warning/related-death-cap-pair.jpg", alt: "Two death caps side by side in dark leaf litter", credit: ["Björn S.", "https://commons.wikimedia.org/wiki/File:Amanita_phalloides_(29430269300).jpg", "CC BY-SA 2.0"] },
              { href: "/mushrooms/amanita-phalloides", title: "Death cap: full identification guide", img: "/news/pasadena-death-cap-warning/related-death-cap-young.jpg", alt: "Two young death caps emerging from white cups among pine needles", credit: ["Mars 2002", "https://commons.wikimedia.org/wiki/File:Amanita-phalloides-2106.jpg", "CC BY-SA 3.0"] },
            ].map((r) => (
              <Link key={r.href} href={r.href} className="group rounded-xl border border-border/40 bg-card/40 p-3 transition hover:border-primary/40">
                <img src={r.img} alt={r.alt} className="aspect-[4/3] w-full rounded-lg bg-black/40 object-contain" loading="lazy" />
                <p className="mt-2 text-sm font-medium text-foreground group-hover:text-primary">{r.title}</p>
                <p className="mt-1 text-[11px] text-muted-foreground">Photo: {r.credit[0]} / Wikimedia Commons ({r.credit[2]})</p>
              </Link>
            ))}
          </div>
        </section>
      </article>
    </>
  );
}
