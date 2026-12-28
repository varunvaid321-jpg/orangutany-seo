import { Metadata } from "next";
import Link from "next/link";
import { NewsImg } from "@/components/news/news-img";
import { NewsSpeciesPhoto } from "@/components/news/news-species-photo";
import { PHOTOS, LICENSE_URL, type Photo } from "./photos";

const TITLE = "Santa Cruz Fungus Fair Returns January 8–10, 2027, With Experts to Look at Your Finds";
const DEK =
  "Volunteers are about to collect hundreds of species of local fungi for the display. Hours, ticket prices and talks, and how to bring a find or a photo for the experts to look at.";
const SLUG = "/news/santa-cruz-fungus-fair";
const URL = `https://guide.orangutany.com${SLUG}`;

export const metadata: Metadata = {
  title: "Santa Cruz Fungus Fair 2027: Dates, Talks and What to Bring for ID",
  description:
    "Santa Cruz Fungus Fair, January 8–10, 2027 at London Nelson Community Center: opening hours, ticket prices, talks, and how to bring a specimen or photos for the fair's mushroom experts.",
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
  datePublished: "2026-12-28T09:00:00-08:00",
  dateModified: "2026-12-28T09:00:00-08:00",
  author: { "@type": "Person", name: "Puja Vaid", url: "https://guide.orangutany.com/authors/puja-vaid" },
  publisher: {
    "@type": "Organization",
    name: "Orangutany",
    url: "https://orangutany.com",
    logo: { "@type": "ImageObject", url: "https://orangutany.com/icon.png" },
  },
  mainEntityOfPage: { "@type": "WebPage", "@id": URL },
  about: [
    { "@type": "Event", name: "Santa Cruz Fungus Fair 2027", startDate: "2027-01-08", endDate: "2027-01-10",
      location: { "@type": "Place", name: "London Nelson Community Center",
        address: "301 Center Street, Santa Cruz, CA 95060" } },
    { "@type": "Thing", name: "Amanita phalloides" },
  ],
  contentLocation: { "@type": "Place", name: "Santa Cruz, California" },
};

const link = "text-primary underline hover:text-primary/80 transition";
const body = "space-y-4 text-sm leading-relaxed text-foreground/80 sm:text-base sm:leading-relaxed";
const h2 = "font-[family-name:var(--font-heading)] text-xl font-semibold text-foreground sm:text-2xl";
const ext = { target: "_blank", rel: "noopener noreferrer" } as const;

const FAIR = "https://www.ffsc.us/santa-cruz-fungus-fair";
const SCHEDULE = "https://www.ffsc.us/fair-schedule/2027";
const PHOTO_ID = "https://www.ffsc.us/info/photography-for-id-purposes";
const DETAILS = "https://www.ffsc.us/event-details/2027-santa-cruz-fungus-fair";
const TICKETS = "https://www.tickettailor.com/events/ffsc/2391260/r/ffsc";
const CALPOISON = "https://calpoison.org/plants-and-mushrooms";

function Credit({ p }: { p: Photo }) {
  return (
    <>
      {" "}
      Photo: {p.author} /{" "}
      <a href={p.sourcePage} {...ext} className="text-primary hover:underline">
        {p.site}
      </a>{" "}
      (<a href={LICENSE_URL[p.license]} {...ext} className="text-primary hover:underline">{p.license}</a>
      ; resized for the web)
    </>
  );
}

function Figure({ p, priority = false, sizes, aspect }: { p: Photo; priority?: boolean; sizes?: string; aspect?: string }) {
  return (
    <figure>
      <NewsImg
        src={p.src}
        alt={p.alt}
        className={`${aspect ?? ""} w-full rounded-xl bg-black/40 object-contain`}
        priority={priority}
        sizes={sizes}
      />
      <figcaption className="mt-2 text-xs text-muted-foreground">
        {p.caption}
        <Credit p={p} />
      </figcaption>
    </figure>
  );
}

/** All death cap photos here are upright, so the box is too: no empty bands. */
function DeathCapPhoto({ p }: { p: Photo }) {
  return (
    <NewsSpeciesPhoto src={p.src} alt={p.alt} species="amanita-phalloides" aspect="aspect-[3/4]">
      {p.caption}
      <Credit p={p} />
    </NewsSpeciesPhoto>
  );
}

const HALF = "(max-width: 640px) 92vw, 416px";
const FULL = "(max-width: 640px) 92vw, 848px";

export default function SantaCruzFungusFairPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      <article className="mx-auto max-w-4xl px-6 py-10">
        <header>
          <p className="text-xs font-semibold uppercase tracking-wider text-primary">
            <Link href="/news" className="hover:underline">News</Link> · Santa Cruz, California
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
              {" "}· <time dateTime="2026-12-28">December 28, 2026</time> · Sources checked December 28, 2026
            </span>
          </p>
        </header>

        <div className="my-6">
          <Figure p={PHOTOS.hero} priority sizes={FULL} />
        </div>

        {/* Hook */}
        <section className={`mt-8 ${body}`}>
          <p className="text-lg leading-relaxed text-foreground/90 sm:text-xl">
            In the days before the Santa Cruz Fungus Fair, volunteers collect hundreds of species of local fungi, then
            identify and label each one. The result goes on show at the London Nelson Community Center from January 8
            to 10, 2027, and the fair&apos;s <a href={FAIR} {...ext} className={link}>science advisors</a> will also
            look at wild mushrooms that visitors have found themselves.
          </p>
          <p>
            If all you have is a photo of the cap, it is rarely enough. The cap could belong to several species, and in
            Santa Cruz County one of them is the death cap, which can kill.
          </p>
          <div className="rounded-xl border-2 border-red-700/70 bg-red-950/30 p-4 text-sm text-foreground sm:text-base">
            <p className="font-semibold">
              <span className="mr-2 inline-block rounded-full bg-red-800 px-2.5 py-0.5 text-xs font-bold text-white">{"\u2620\uFE0E"} DEADLY</span>
              Death caps grow in Santa Cruz County.
            </p>
            <p className="mt-2">
              Never eat a wild mushroom because of a photo, an app or an article, and never because of a
              cap alone. If someone may have swallowed a wild mushroom: call{" "}
              <a href="tel:911" className={`${link} whitespace-nowrap`}>911</a> immediately if they have collapsed, had a
              seizure, have trouble breathing or cannot be woken. Otherwise call Poison Help at{" "}
              <a href="tel:18002221222" className={`${link} whitespace-nowrap`}>1-800-222-1222</a> right away, even if they
              have no symptoms.
            </p>
          </div>
        </section>

        {/* At a glance */}
        <section className="mt-8 rounded-xl border border-border/50 bg-card/50 p-5">
          <h2 className={h2}>The fair at a glance</h2>
          <ul className="mt-3 space-y-2 text-sm text-foreground/85 sm:text-base">
            <li><strong>Where:</strong> London Nelson Community Center, 301 Center Street, Santa Cruz, CA 95060.</li>
            <li><strong>Friday, January 8:</strong> 2:00 to 5:00 pm. $12 in advance, $15 at the door.</li>
            <li><strong>Saturday, January 9, and Sunday, January 10:</strong> 9:00 am to 5:00 pm. $17 in advance, $20 at the door, for each day.</li>
            <li><strong>Students and seniors:</strong> $10 each day. <strong>Children under 12:</strong> free.</li>
            <li><strong>Tickets:</strong> you pick an arrival time at the organisers&apos; <a href={TICKETS} {...ext} className={link}>Ticket Tailor box office</a>, and can stay all day once you are in. Prices are on their <a href={DETAILS} {...ext} className={link}>event page</a>.</li>
            <li><strong>Organisers:</strong> the Fungus Federation of Santa Cruz and the Santa Cruz Museum of Natural History.</li>
          </ul>
        </section>

        {/* Bringing a find */}
        <section className={`mt-10 ${body}`}>
          <h2 className={h2}>Bring the mushroom if you can</h2>
          <p>
            The Fungus Federation says its advisors identify a mushroom most reliably in person, and that people often
            bring specimens to the fair. Its{" "}
            <a href={PHOTO_ID} {...ext} className={link}>identification page</a> asks you to:
          </p>
          <ul className="list-disc space-y-2 pl-5">
            <li>Check the rules first. Many county and government-managed parks and forests don&apos;t allow collecting without a permit.</li>
            <li>Where collecting is allowed, dig up the whole mushroom, base included.</li>
            <li>Carry it loosely in a paper or wax paper bag. Plastic and glassine bags are not recommended.</li>
          </ul>
        </section>

        {/* Cap is not enough */}
        <section className={`mt-10 ${body}`}>
          <h2 className={h2}>What a photo of the cap leaves out</h2>
          <p>
            Three features help to recognise a{" "}
            <Link href="/mushrooms/amanita-phalloides" className={link}>death cap</Link>: white gills, a thin skirt on the
            stem, and a white, sac-like cup at the base. A picture taken from above shows none of them, and the cup is
            often still underground. Not seeing them doesn&apos;t mean it isn&apos;t a death cap.
          </p>
          <div className="mx-auto max-w-md"><DeathCapPhoto p={PHOTOS.deathCap} /></div>
          <div className="grid gap-4 sm:grid-cols-2">
            <DeathCapPhoto p={PHOTOS.deathCapGills} />
            <DeathCapPhoto p={PHOTOS.deathCapBase} />
          </div>
          <p>
            Even good photos have limits. The Federation finds it harder to identify mushrooms from photographs alone,
            because smell, texture and how the flesh changes colour can matter too.
          </p>
        </section>

        {/* What to photograph */}
        <section className={`mt-10 ${body}`}>
          <h2 className={h2}>If you can only bring photos</h2>
          <p>The same page suggests what to photograph:</p>
          <ol className="list-decimal space-y-2 pl-5">
            <li><strong>The place:</strong> what the mushroom grows on, the trees nearby, and a wider shot of the area.</li>
            <li><strong>The top of the cap,</strong> in sharp focus. Brace the phone on something solid.</li>
            <li><strong>The underside,</strong> from a low angle, with the phone near the ground.</li>
            <li><strong>The stem and its base.</strong></li>
            <li><strong>Several of them,</strong> in different sizes, if there is a group.</li>
            <li><strong>Something for scale,</strong> such as your hand or a shoe.</li>
          </ol>
          <div className="mx-auto max-w-md"><Figure p={PHOTOS.forest} sizes={HALF} /></div>
          <Figure p={PHOTOS.chanterelle} sizes={FULL} />
          <Figure p={PHOTOS.blewits} sizes={FULL} />
        </section>

        {/* At the fair */}
        <section className={`mt-10 ${body}`}>
          <h2 className={h2}>What is inside</h2>
          <p>
            The Great Hall holds the mushroom display, set out as a woodland. You need a ticket for it, but not for the
            hallway displays or the vendors. The food, craft and vendor areas are open on Saturday and Sunday only.
          </p>
          <div className="grid gap-4 sm:grid-cols-2">
            <NewsSpeciesPhoto src={PHOTOS.flyAgaric.src} alt={PHOTOS.flyAgaric.alt} species="amanita-muscaria" aspect="aspect-square">
              {PHOTOS.flyAgaric.caption}
              <Credit p={PHOTOS.flyAgaric} />
            </NewsSpeciesPhoto>
            <Figure p={PHOTOS.witchesButter} sizes={HALF} aspect="aspect-square" />
          </div>
        </section>

        {/* Talks */}
        <section className={`mt-10 ${body}`}>
          <h2 className={h2}>Talks worth planning around</h2>
          <p>
            Talks run in two rooms. Room 1 talks are free with a general admission hand stamp, first come, first
            served. Room 3 is the headline room in the London Nelson Multipurpose Room; it needs same-day general
            admission plus a separate $5 ticket for each talk. Children under 12 need a talk ticket too, but theirs is
            free. Arrive at least 30 minutes early to swap the ticket for a door card. Highlights from the{" "}
            <a href={SCHEDULE} {...ext} className={link}>2027 schedule</a> for anyone bringing a find:
          </p>
          <ul className="list-disc space-y-2 pl-5">
            <li><strong>An Introduction to Mushroom Identification</strong>, Phil Carpenter, Room 1: Friday 4:00 pm, Saturday 10:00 am and Saturday 4:00 pm.</li>
            <li><strong>What You Need to Know About Poisonous Mushrooms</strong>, Henry Young, Room 3: Saturday 11:05 am.</li>
            <li><strong>Technology: Useful Tools for the Field and Lab</strong>, Alan Rockefeller, Room 3: Saturday 3:50 pm. This overlaps the 4:00 pm identification talk, so choose one.</li>
            <li><strong>Cool and Rare Fungi from the Santa Cruz Area</strong>, Alan Rockefeller, Room 1: Sunday 10:00 am.</li>
            <li><strong>A Discussion of Poisonous Mushrooms</strong>, Henry Young, Room 1: Sunday 4:00 pm.</li>
          </ul>
          <p>Times can change; check the schedule on the day.</p>
        </section>

        {/* Learn more */}
        <section className={`mt-10 ${body}`}>
          <h2 className={h2}>Read next</h2>
          <p>
            Our pages on other species shown in this article:{" "}
            <Link href="/mushrooms/amanita-muscaria" className={link}>fly agaric</Link>,{" "}
            <Link href="/mushrooms/clitocybe-nuda" className={link}>blewit</Link> and{" "}
            <Link href="/mushrooms/tremella-mesenterica" className={link}>witch&apos;s butter</Link>.
          </p>
        </section>

        {/* App */}
        <section className="mt-10 rounded-xl border border-border/50 bg-card/50 p-5">
          <h2 className={h2}>Questions to ask about your find</h2>
          <ul className="mt-3 list-disc space-y-2 pl-5 text-sm text-foreground/80 sm:text-base">
            <li>Which features tell you what this is?</li>
            <li>Which dangerous mushrooms here could it be confused with?</li>
            <li>What is missing from my photos or my specimen?</li>
            <li>How sure are you, and what would settle it?</li>
          </ul>
          <p className="mt-4 text-sm text-foreground/80 sm:text-base">
            Before you go, Orangutany can suggest what a mushroom photo might be and which features to check. It cannot tell you whether a mushroom is safe to eat.
          </p>
          <a
            href="https://orangutany.com"
            className="mt-4 inline-block rounded-full bg-primary px-5 py-3 text-sm font-medium text-background transition hover:bg-primary/90"
          >
            Try a free scan
          </a>
          <p className="mt-4 text-sm font-semibold text-foreground">
            Never eat a wild mushroom based on an app, a photo or an article.
          </p>
        </section>

        {/* Sources */}
        <section className="mt-10">
          <h2 className={h2}>Sources</h2>
          <ol className="mt-4 list-decimal space-y-2 pl-5 text-sm text-foreground/80">
            <li>Fungus Federation of Santa Cruz, <a href={FAIR} {...ext} className={link}>Santa Cruz Fungus Fair</a>.</li>
            <li>Fungus Federation of Santa Cruz, <a href={DETAILS} {...ext} className={link}>2027 event details</a> (hours, prices, address).</li>
            <li>Fungus Federation of Santa Cruz, <a href={SCHEDULE} {...ext} className={link}>2027 speaker schedule</a>.</li>
            <li>Fungus Federation of Santa Cruz, <a href={PHOTO_ID} {...ext} className={link}>Photography for ID purposes</a>.</li>
            <li>Fungus Federation of Santa Cruz box office, <a href={TICKETS} {...ext} className={link}>Ticket Tailor event page</a>.</li>
            <li>California Poison Control System, <a href={CALPOISON} {...ext} className={link}>Plants and mushrooms</a> (death cap).</li>
            <li>America&apos;s Poison Centers, <a href="https://www.poisonhelp.org/" {...ext} className={link}>Poison Help</a> (when to call 911).</li>
          </ol>
          <p className="mt-3 text-xs text-muted-foreground">All sources checked December 28, 2026.</p>
        </section>
      </article>
    </>
  );
}
