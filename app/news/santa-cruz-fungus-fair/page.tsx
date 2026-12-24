import { Metadata } from "next";
import Link from "next/link";
import { NewsImg } from "@/components/news/news-img";
import { PHOTOS, LICENSE_URL, type Photo } from "./photos";

const TITLE = "Santa Cruz Fungus Fair 2027: Can a Phone Photo Tell the Experts Enough?";
const DEK =
  "The fair returns January 8–10, 2027, with hundreds of local wild mushrooms on display and experts who will look at what you found. Here is how to get there with the right photos, and why the cap alone is rarely enough.";
const SLUG = "/news/santa-cruz-fungus-fair";
const URL = `https://guide.orangutany.com${SLUG}`;

export const metadata: Metadata = {
  title: "Santa Cruz Fungus Fair 2027: Dates, Talks and What to Bring for ID",
  description:
    "Santa Cruz Fungus Fair, January 8–10, 2027 at London Nelson Community Center: how talks and tickets work, and which photos to take so the fair's mushroom experts can help identify what you found.",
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
  datePublished: "2026-12-21T09:00:00-08:00",
  dateModified: "2026-12-21T09:00:00-08:00",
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
const TICKETS = "https://www.tickettailor.com/events/ffsc/2391260/r/ffsc";
const VENUE = "https://www.santacruzca.gov/Government/City-Departments/Parks-Recreation/Community-Spaces/London-Nelson-Community-Center";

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
              {" "}· <time dateTime="2026-12-21">December 21, 2026</time> · Sources checked December 20, 2026
            </span>
          </p>
        </header>

        <div className="my-6">
          <Figure p={PHOTOS.hero} priority sizes={FULL} />
        </div>

        {/* Hook */}
        <section className={`mt-8 ${body}`}>
          <p className="text-lg leading-relaxed text-foreground/90 sm:text-xl">
            You found it on a damp morning under the oaks: a smooth, greenish cap, perfectly fresh. You took one
            photo from above, the way everyone does, and walked on. Now you are standing at an identification table
            in Santa Cruz, holding out your phone to someone who has spent decades with these mushrooms. The question
            is simple. Is that one picture enough?
          </p>
          <p>
            Usually it is not. The cap in that photo could belong to several species, and in this part of California
            one of them is the death cap. The detail that tells them apart is often hidden under the cap or below the
            soil line, exactly where a quick photo never looks. The Santa Cruz Fungus Fair is one of the best places
            on the West Coast to learn that lesson in person, with the real mushrooms laid out in front of you.
          </p>
        </section>

        {/* At a glance */}
        <section className="mt-8 rounded-xl border border-border/50 bg-card/50 p-5">
          <h2 className={h2}>The fair at a glance</h2>
          <ul className="mt-3 space-y-2 text-sm text-foreground/85 sm:text-base">
            <li><strong>When:</strong> Friday to Sunday, January 8–10, 2027.</li>
            <li><strong>Where:</strong> London Nelson Community Center, 301 Center Street, Santa Cruz, CA 95060.</li>
            <li><strong>Organisers:</strong> the Fungus Federation of Santa Cruz and the Santa Cruz Museum of Natural History.</li>
            <li><strong>Tickets:</strong> sold online through the organisers&apos; <a href={TICKETS} {...ext} className={link}>Ticket Tailor box office</a>. Check it for prices and daily opening times, which we have not listed here because the organisers had not published them in one place when we checked.</li>
            <li><strong>Bring:</strong> clear photos of anything you found (see below). If you want to bring a specimen, ask the Fungus Federation first.</li>
          </ul>
        </section>

        {/* Visitor journey: forest */}
        <section className={`mt-10 ${body}`}>
          <h2 className={h2}>Step one happens in the forest</h2>
          <p>
            The mushrooms on the display tables were growing in the region only days earlier: the organisers say
            volunteers collect hundreds of species of local fungi before the fair, then identify and label them. The
            fair falls in January because the winter rains are when Santa Cruz County&apos;s redwood, oak and tanoak
            forests are at their busiest with mushrooms.
          </p>
          <Figure p={PHOTOS.forest} sizes={FULL} />
          <p>
            The Fungus Federation&apos;s own advice for identification photos starts here, before you touch anything.
            Photograph what the mushroom is growing on and around: the log, the leaves, the soil, the nearby trees,
            and one or two wider shots of the place. Many mushrooms only grow with particular trees, so the
            surroundings are evidence, not scenery.
          </p>
        </section>

        {/* Cap is not enough */}
        <section className={`mt-10 ${body}`}>
          <h2 className={h2}>Why the cap alone is rarely enough</h2>
          <p>
            Here is the death cap the way most phone photos show it: from above. Smooth, olive-green, nothing
            alarming. Now look at the same species from two other angles.
          </p>
          <Figure p={PHOTOS.deathCap} sizes={FULL} />
          <div className="grid gap-4 sm:grid-cols-2">
            <Figure p={PHOTOS.deathCapGills} sizes={HALF} aspect="aspect-[3/4]" />
            <Figure p={PHOTOS.deathCapBase} sizes={HALF} aspect="aspect-[3/4]" />
          </div>
          <p>
            White gills, a thin skirt on the stem, and a white, sac-like cup at the base: none of that is visible from
            above, and the cup is often still underground. The Fungus Federation says plainly that identifying
            mushrooms from photographs alone is harder than from specimens, because experts often also need the smell,
            the texture, colour changes when the flesh is cut or bruised, and habitat details that close-up photos miss.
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

        {/* What to photograph */}
        <section className={`mt-10 ${body}`}>
          <h2 className={h2}>The photos to take before you go</h2>
          <p>
            If you cannot bring a mushroom, the organisers&apos;{" "}
            <a href={PHOTO_ID} {...ext} className={link}>photography for ID page</a> lists what helps. In short:
          </p>
          <ol className="list-decimal space-y-2 pl-5">
            <li><strong>The habitat:</strong> what it grows on, the trees nearby, and a wide shot of the area.</li>
            <li><strong>The top of the cap,</strong> in sharp focus. Brace the phone on something solid.</li>
            <li><strong>The underside:</strong> gills, ridges or pores, and how they meet the stem. A low angle with the phone near the ground helps.</li>
            <li><strong>The stem and the base,</strong> including anything at soil level. Only dig up a specimen where collecting is allowed.</li>
            <li><strong>Several of them,</strong> young and old, if there is a group.</li>
          </ol>
          <p>
            The two photos below show why the underside and the base matter. The chanterelle&apos;s blunt, forked
            ridges are one of its key features; the blewits show what a whole mushroom looks like, bases included.
            Your photos do not need to be beautiful. They need to show the details.
          </p>
          <div className="mx-auto max-w-md"><Figure p={PHOTOS.chanterelle} sizes="(max-width: 640px) 92vw, 448px" /></div>
          <Figure p={PHOTOS.blewits} sizes={FULL} />
          <p>
            Photos come first. For any question about bringing a specimen, including whether and how to carry one,
            ask the Fungus Federation before you go.
          </p>
        </section>

        {/* At the fair */}
        <section className={`mt-10 ${body}`}>
          <h2 className={h2}>At the fair: the forest indoors</h2>
          <p>
            The fair&apos;s centrepiece is the Great Hall, where the collected mushrooms are laid out in a recreated
            woodland, grouped by habitat and labelled. It is the closest most people will get to seeing a whole
            season of fungi side by side: fly agarics with their red caps and white patches, jelly fungi, boletes
            and many more.
          </p>
          <div className="grid gap-4 sm:grid-cols-2">
            <Figure p={PHOTOS.flyAgaric} sizes={HALF} aspect="aspect-square" />
            <Figure p={PHOTOS.witchesButter} sizes={HALF} aspect="aspect-[4/3]" />
          </div>
          <p>
            According to the organisers, science advisors and experienced members are on hand throughout the event to
            answer questions about the exhibits and to identify wild mushrooms visitors have found themselves. That
            is where your photos come in.
          </p>
        </section>

        {/* Talks */}
        <section className={`mt-10 ${body}`}>
          <h2 className={h2}>Talks worth planning around</h2>
          <p>
            Talks run in two rooms. Room 1 talks are free with a general admission hand stamp, first come, first
            served. Room 3 is the headline room in the London Nelson Multipurpose Room; it needs same-day general
            admission plus a separate ticket for each talk, and the box office says children under 12 still need a
            (free) talk ticket. It also advises arriving at least 30 minutes before a talk. Highlights from the{" "}
            <a href={SCHEDULE} {...ext} className={link}>2027 schedule</a> for anyone bringing photos:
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
          <h2 className={h2}>Before you go: learn the look-alikes</h2>
          <p>
            Read up on the species you are most likely to see on the tables:{" "}
            <Link href="/mushrooms/amanita-phalloides" className={link}>death cap</Link>,{" "}
            <Link href="/mushrooms/amanita-muscaria" className={link}>fly agaric</Link>,{" "}
            <Link href="/mushrooms/clitocybe-nuda" className={link}>blewit</Link> and{" "}
            <Link href="/mushrooms/tremella-mesenterica" className={link}>witch&apos;s butter</Link>.
          </p>
        </section>

        {/* App */}
        <section className="mt-10 rounded-xl border border-border/50 bg-card/50 p-5">
          <h2 className={h2}>Make a list of what to ask</h2>
          <p className="mt-2 text-sm text-foreground/80 sm:text-base">
            Orangutany can suggest what a mushroom photo might be and which features to check next, so you arrive
            with better questions for the experts. It cannot tell you whether a mushroom is safe to eat.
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

        {/* Sources */}
        <section className="mt-10">
          <h2 className={h2}>Sources</h2>
          <ol className="mt-4 list-decimal space-y-2 pl-5 text-sm text-foreground/80">
            <li>Fungus Federation of Santa Cruz, <a href={FAIR} {...ext} className={link}>Santa Cruz Fungus Fair</a>.</li>
            <li>Fungus Federation of Santa Cruz, <a href={SCHEDULE} {...ext} className={link}>2027 speaker schedule</a>.</li>
            <li>Fungus Federation of Santa Cruz, <a href={PHOTO_ID} {...ext} className={link}>Photography for ID purposes</a>.</li>
            <li>Fungus Federation of Santa Cruz box office, <a href={TICKETS} {...ext} className={link}>Ticket Tailor event page</a>.</li>
            <li>City of Santa Cruz, <a href={VENUE} {...ext} className={link}>London Nelson Community Center</a> (address).</li>
            <li>America&apos;s Poison Centers, <a href="https://www.poisonhelp.org/" {...ext} className={link}>Poison Help</a> (when to call 911).</li>
          </ol>
          <p className="mt-3 text-xs text-muted-foreground">All sources checked December 20, 2026.</p>
        </section>
      </article>
    </>
  );
}
