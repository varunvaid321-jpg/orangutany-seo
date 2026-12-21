import { Metadata } from "next";
import { SafetyMark, ComparisonDisclaimer } from "@/components/species/safety-mark";
import { getSpeciesBySlug } from "@/data/species";
import Link from "next/link";
import { CtaBlock } from "@/components/shared/cta-block";

const TITLE = "Morel vs False Morel: Differences, Exceptions and Warning Signs";
const DESCRIPTION =
  "How true morels, false morels (Gyromitra) and Verpa differ, why no single feature is proof, and what to do if someone may have eaten one.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: "/articles/morel-vs-false-morel" },
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
  },
};

const SEO_QUERIES = [
  "morel vs false morel",
  "how to tell real morel from false morel",
  "false morel identification",
  "gyromitra vs morel",
  "are false morels poisonous",
  "morel mushroom look alikes",
  "verpa bohemica vs morel",
  "half free morel",
  "gyromitra esculenta toxicity",
];

const breadcrumbJsonLd = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    {
      "@type": "ListItem",
      position: 1,
      name: "Home",
      item: "https://guide.orangutany.com",
    },
    {
      "@type": "ListItem",
      position: 2,
      name: "Articles",
      item: "https://guide.orangutany.com/articles",
    },
    {
      "@type": "ListItem",
      position: 3,
      name: "Morel vs False Morel",
      item: "https://guide.orangutany.com/articles/morel-vs-false-morel",
    },
  ],
};

const articleJsonLd = {
  "@context": "https://schema.org",
  "@type": "Article",
  headline: TITLE,
  description: DESCRIPTION,
  author: {
    "@type": "Organization",
    name: "Orangutany Team",
    url: "https://guide.orangutany.com/authors/orangutany-team",
  },
  publisher: {
    "@type": "Organization",
    name: "Orangutany",
    url: "https://orangutany.com",
  },
  datePublished: "2025-03-06",
  dateModified: "2026-12-21",
  mainEntityOfPage: {
    "@type": "WebPage",
    "@id": "https://guide.orangutany.com/articles/morel-vs-false-morel",
  },
};

const P = "text-sm leading-relaxed text-foreground/80";
const H2 = "mb-3 font-[family-name:var(--font-heading)] text-lg font-semibold text-foreground";

export default function MorelVsFalseMorelPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }}
      />

      <article className="mx-auto max-w-4xl px-6 py-10">
        {/* Breadcrumb */}
        <nav className="mb-6 text-xs text-muted-foreground" aria-label="Breadcrumb">
          <ol className="flex items-center gap-1.5">
            <li>
              <Link href="/" className="hover:text-foreground">
                Home
              </Link>
            </li>
            <li>/</li>
            <li>
              <Link href="/articles" className="hover:text-foreground">
                Articles
              </Link>
            </li>
            <li>/</li>
            <li className="text-foreground/70">Morel vs False Morel</li>
          </ol>
        </nav>

        {/* Header */}
        <header className="mb-8">
          <h1 className="font-[family-name:var(--font-heading)] text-2xl font-bold text-foreground sm:text-3xl md:text-4xl leading-tight">
            {TITLE}
          </h1>
          <p className="mt-4 text-sm text-muted-foreground">
            By{" "}
            <Link
              href="/authors/orangutany-team"
              className="text-primary hover:underline"
            >
              Orangutany Team
            </Link>
          </p>
        </header>

        <div className="space-y-10">
          {/* Warning first, before any identification cue */}
          <section>
            <div role="note" className="rounded-lg border border-red-500/40 bg-red-500/10 p-4">
              <p className="text-sm font-semibold text-red-300">
                This page explains differences. It is not a test for deciding what is safe to eat.
              </p>
              <p className="mt-2 text-sm leading-relaxed text-foreground/85">
                Every feature below has exceptions. Illness has been reported after eating false morels, Verpa and
                true morels.
              </p>
              <p className="mt-2 text-sm leading-relaxed text-foreground/85">
                <strong>If someone may have eaten one, contact a poison centre now. Don&apos;t wait for symptoms.</strong>{" "}
                In Ontario, call the Ontario Poison Centre at{" "}
                <a href="tel:18002689017" className="whitespace-nowrap text-primary underline hover:text-primary/80">1-800-268-9017</a>{" "}
                (<a href="https://www.ontariopoisoncentre.ca/for-families/first-aid/" className="text-primary underline hover:text-primary/80" target="_blank" rel="noopener noreferrer">first-aid guidance</a>).
                Elsewhere, call your local poison centre or emergency number.
              </p>
              <p className="mt-2 text-xs text-muted-foreground">
                <a href="#suspected-poisoning" className="inline-flex min-h-11 items-center text-primary underline hover:text-primary/80">
                  Jump to the full steps below
                </a>
              </p>
            </div>
          </section>

          {/* Intro */}
          <section>
            <p className="text-base leading-relaxed text-foreground/90">
              True morels (<em>Morchella</em>), false morels (<em>Gyromitra</em>) and <em>Verpa</em> all appear in
              spring, often in the same places, and all have wrinkled or pitted caps on a pale stem. This page covers
              how they usually differ: the cap surface, how the cap joins the stem, and what the inside looks like.
              It also covers where those differences break down.
            </p>

            {/* Side-by-side: True Morel vs False Morel */}
            <ComparisonDisclaimer className="mt-6" />
            <div className="grid grid-cols-2 gap-3">
              <figure>
                <div className="relative"><img src="/images/species/morchella-esculenta/01-solo.jpg" alt="True morel (Morchella esculenta) showing its pitted, honeycomb-like cap" className="w-full rounded-xl border border-border/30 object-contain bg-black/40 aspect-[4/3]" loading="lazy" /><SafetyMark edibility="edible-with-caution" label="True morel: illness also reported" /></div>
                <figcaption className="mt-2 text-center text-xs font-semibold text-foreground">True morel (<em>Morchella</em>)</figcaption>
              </figure>
              <figure>
                <div className="relative"><img src="/images/species/gyromitra-esculenta/01-brain-cap.jpg" alt="False morel (Gyromitra esculenta) showing its brain-like, lobed cap" className="w-full rounded-xl border border-border/30 object-contain bg-black/40 aspect-[4/3]" loading="lazy" /><SafetyMark edibility={getSpeciesBySlug("gyromitra-esculenta")?.edibility} /></div>
                <figcaption className="mt-2 text-center text-xs font-semibold text-red-400">False morel (<em>Gyromitra</em>, toxic)</figcaption>
              </figure>
            </div>
            <p className="mt-2 text-xs text-center text-muted-foreground">Pits and ridges (left) vs lobes and folds (right). Young, old, dried or damaged mushrooms can look much less distinct than these.</p>
          </section>

          {/* Inside */}
          <section>
            <h2 className={H2}>What the Inside Usually Looks Like</h2>
            <p className={P}>
              A true morel (<em>Morchella</em> species, documented on{" "}
              <a href="https://www.mushroomexpert.com" className="text-primary underline hover:text-primary/80 transition" target="_blank" rel="noopener noreferrer">MushroomExpert.com</a>) is
              usually one hollow space running from the cap tip down through the stem.
            </p>
            <p className={`mt-3 ${P}`}>
              A false morel (<em>Gyromitra</em>) is usually not a single hollow space. It tends to have chambers,
              folds or cottony tissue inside. A <em>Verpa</em> cap can be hollow while its stem holds loose cottony
              fibres.
            </p>
            <div className="mt-4 rounded-lg border border-amber-800/30 bg-amber-950/20 p-4">
              <p className="text-sm font-semibold text-amber-300">
                Exceptions: insects, decay and drying can change the inside. A hollow interior alone does not make
                a mushroom a true morel, and it is not a safety check.
              </p>
            </div>
          </section>

          {/* Cap Attachment */}
          <section>
            <h2 className={H2}>How the Cap Joins the Stem</h2>
            <p className={P}>
              On most true morels, the bottom edge of the cap is joined to the stem, so cap and stem form one piece.
            </p>
            <p className={`mt-3 ${P}`}>
              On <em>Verpa</em>, the cap is attached only at the very top of the stem and hangs free like a thimble.
              Many <em>Gyromitra</em> caps are irregular and lobed, joined to the stem in several places.
            </p>
            <p className={`mt-3 ${P}`}>
              Exception: the half-free morel, a true morel, has a cap that hangs free for roughly its lower half
              (see below). Cap attachment narrows the possibilities. It does not settle them.
            </p>
          </section>

          {/* Cap Texture */}
          <section>
            <h2 className={H2}>Cap Surface</h2>
            <p className={P}>
              True morels usually have pits separated by ridges, a pattern often compared to a honeycomb. Colour
              varies (yellow, grey, black) and the pattern can be irregular.
            </p>
            <p className={`mt-3 ${P}`}>
              <em>Gyromitra esculenta</em> usually has a wrinkled, brain-like cap made of folds rather than pits.
              Other <em>Gyromitra</em> species can be saddle-shaped or lobed. <em>Verpa</em> caps are wrinkled or
              ridged and can look morel-like, especially when young or dried.
            </p>

            {/* Cap texture comparison */}
            <ComparisonDisclaimer className="mt-4" />
            <div className="grid grid-cols-2 gap-3">
              <figure>
                <div className="relative"><img src="/images/species/morchella-esculenta/cap-detail.jpg" alt="True morel cap close-up showing pits and ridges" className="w-full rounded-xl border border-border/30 object-contain bg-black/40 aspect-square" loading="lazy" /><SafetyMark edibility="edible-with-caution" label="True morel: illness also reported" /></div>
                <figcaption className="mt-2 text-center text-xs font-semibold text-foreground">Pits and ridges (true morel)</figcaption>
              </figure>
              <figure>
                <div className="relative"><img src="/images/species/gyromitra-esculenta/cap-detail.jpg" alt="False morel cap close-up showing irregular brain-like folds" className="w-full rounded-xl border border-border/30 object-contain bg-black/40 aspect-square" loading="lazy" /><SafetyMark edibility={getSpeciesBySlug("gyromitra-esculenta")?.edibility} /></div>
                <figcaption className="mt-2 text-center text-xs font-semibold text-foreground">Brain-like folds (false morel)</figcaption>
              </figure>
            </div>
          </section>

          {/* Gyromitra esculenta */}
          <section>
            <h2 className={H2}>
              <em>Gyromitra esculenta</em>: A Toxic False Morel
            </h2>
            <p className={P}>
              The species name &ldquo;esculenta&rdquo; means &ldquo;edible&rdquo;, and that name is misleading.{" "}
              <em>Gyromitra esculenta</em> contains gyromitrin, which the body converts to monomethylhydrazine (MMH),
              as described in the{" "}
              <a href="https://www.ncbi.nlm.nih.gov/books/NBK537111/" className="text-primary underline hover:text-primary/80 transition" target="_blank" rel="noopener noreferrer">NIH mushroom toxicity reference</a>.
            </p>
            <p className={`mt-3 ${P}`}>
              Symptoms are usually delayed by several hours. Poisoning can affect the nervous system, liver and
              blood, and deaths have been reported.
            </p>
            <figure className="mt-4">
              <div className="relative"><img src="/images/species/gyromitra-esculenta/03-conifer.jpg" width={1024} height={992} alt="Gyromitra esculenta growing on the forest floor among leaf litter" className="h-auto w-full rounded-xl border border-border/30 object-contain bg-black/40" loading="lazy" /><SafetyMark edibility={getSpeciesBySlug("gyromitra-esculenta")?.edibility} /></div>
              <figcaption className="mt-2 text-center text-xs text-muted-foreground italic">Gyromitra esculenta on the forest floor. Despite its name, it is toxic.</figcaption>
            </figure>
            <p className={`mt-3 ${P}`}>
              Toxin levels vary between mushrooms, and cooking or parboiling does not reliably make it safe.
            </p>
          </section>

          {/* Verpa bohemica */}
          <section>
            <h2 className={H2}>
              <em>Verpa bohemica</em>: The Most Morel-Like Look-Alike
            </h2>
            <p className={P}>
              <em>Verpa bohemica</em> has a wrinkled, ridged cap that can resemble a morel at first glance,
              especially when it is young or partly dried. It often appears in early spring, before or alongside
              morels.
            </p>
            <p className={`mt-3 ${P}`}>
              Its cap is attached only at the top of the stem and hangs free around it, like a thimble on a finger.
              The stem often holds loose, cottony fibres.
            </p>
            <figure className="mt-4">
              <div className="relative"><img src="/images/species/verpa-bohemica/01-field.jpg" width={1318} height={1642} alt="Verpa bohemica, a morel look-alike with a wrinkled cap" className="h-auto w-full rounded-xl border border-border/30 object-contain bg-black/40" loading="lazy" /><SafetyMark edibility="edible-with-caution" label="Illness reported: not an eating guide" /></div>
              <figcaption className="mt-2 text-center text-xs text-muted-foreground italic">Verpa bohemica. The cap is attached only at the top of the stem.</figcaption>
            </figure>
            <p className={`mt-3 ${P}`}>
              Gastrointestinal illness and other reactions have been reported after eating <em>Verpa</em>. This guide
              does not treat it as edible.
            </p>
          </section>

          {/* Half-Free Morels */}
          <section>
            <h2 className={H2}>
              Half-Free Morels (<em>Morchella punctipes</em>): The Confusing Exception
            </h2>
            <p className={P}>
              The half-free morel is a true morel, in the genus <em>Morchella</em>. It confuses people because its
              cap hangs free for roughly its lower half. A free-hanging cap is also what people look for in{" "}
              <em>Verpa</em>.
            </p>
            <p className={`mt-3 ${P}`}>
              Compared with <em>Verpa</em>, its cap usually has pits and ridges rather than wrinkles, and it is joined
              to the stem around the middle rather than only at the tip. These are observations, not proof. Small,
              young or damaged specimens can be hard to tell apart.
            </p>
            <p className={`mt-3 ${P}`}>
              Being a true morel is not a safety verdict. Illness has been documented after people ate true morels; see
              the{" "}
              <a href="https://www.cdc.gov/mmwr/volumes/73/wr/mm7310a1.htm" className="text-primary underline hover:text-primary/80 transition" target="_blank" rel="noopener noreferrer">CDC outbreak report</a>.
            </p>
          </section>

          {/* Suspected poisoning */}
          <section id="suspected-poisoning" className="scroll-mt-24 rounded-xl border border-red-800/30 bg-red-950/20 p-6">
            <h2 className="mb-3 font-[family-name:var(--font-heading)] text-lg font-semibold text-red-300">
              If Someone May Have Eaten One
            </h2>
            <ul className="space-y-2 text-sm leading-relaxed text-foreground/85">
              <li>
                <strong>Contact a poison centre right away.</strong> Don&apos;t wait for symptoms, since they can be
                delayed by hours.
              </li>
              <li>
                <strong>Call 911 right away</strong> if the person stops breathing, collapses or has a seizure.
              </li>
              <li>
                In Ontario, follow the{" "}
                <a href="https://www.ontariopoisoncentre.ca/for-families/first-aid/" className="text-primary underline hover:text-primary/80 transition" target="_blank" rel="noopener noreferrer">Ontario Poison Centre first-aid guidance</a>.
                Elsewhere, contact your local poison centre or emergency number.
              </li>
              <li>Keep any leftover mushroom, or a photo of it, to show the poison centre or doctor.</li>
            </ul>
          </section>

          {/* Comparison Table */}
          <section>
            <h2 className="mb-4 font-[family-name:var(--font-heading)] text-lg font-semibold text-foreground">
              Side-by-Side Comparison
            </h2>
            <p className="mb-3 text-xs text-muted-foreground">Typical features only. Every row has exceptions.</p>
            <div className="overflow-x-auto rounded-lg border border-border">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-border bg-muted/50">
                    <th className="px-4 py-3 text-left font-semibold text-foreground">
                      Feature
                    </th>
                    <th className="px-4 py-3 text-left font-semibold text-foreground">
                      True Morel (<em>Morchella</em>)
                    </th>
                    <th className="px-4 py-3 text-left font-semibold text-foreground">
                      <em>Gyromitra</em> (False Morel)
                    </th>
                    <th className="px-4 py-3 text-left font-semibold text-foreground">
                      <em>Verpa bohemica</em>
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border">
                  <tr>
                    <td className="px-4 py-3 font-medium text-foreground/90">
                      Inside
                    </td>
                    <td className="px-4 py-3 text-foreground/80">
                      Usually one hollow space
                    </td>
                    <td className="px-4 py-3 text-foreground/80">
                      Usually chambered or cottony
                    </td>
                    <td className="px-4 py-3 text-foreground/80">
                      Stem often holds cottony fibres
                    </td>
                  </tr>
                  <tr>
                    <td className="px-4 py-3 font-medium text-foreground/90">
                      Cap attachment
                    </td>
                    <td className="px-4 py-3 text-foreground/80">
                      Usually joined at the bottom edge (half-free morel: about halfway)
                    </td>
                    <td className="px-4 py-3 text-foreground/80">
                      Irregular, lobed
                    </td>
                    <td className="px-4 py-3 text-foreground/80">
                      Attached at the top only
                    </td>
                  </tr>
                  <tr>
                    <td className="px-4 py-3 font-medium text-foreground/90">
                      Cap surface
                    </td>
                    <td className="px-4 py-3 text-foreground/80">
                      Pits and ridges
                    </td>
                    <td className="px-4 py-3 text-foreground/80">
                      Brain-like folds or lobes
                    </td>
                    <td className="px-4 py-3 text-foreground/80">
                      Wrinkled ridges
                    </td>
                  </tr>
                  <tr>
                    <td className="px-4 py-3 font-medium text-foreground/90">
                      Reported harm
                    </td>
                    <td className="px-4 py-3 text-foreground/80">
                      Illness documented in some outbreaks
                    </td>
                    <td className="px-4 py-3 text-foreground/80">
                      Contains gyromitrin. Deaths reported
                    </td>
                    <td className="px-4 py-3 text-foreground/80">
                      Illness reported
                    </td>
                  </tr>
                  <tr>
                    <td className="px-4 py-3 font-medium text-foreground/90">
                      Season
                    </td>
                    <td className="px-4 py-3 text-foreground/80">
                      Spring
                    </td>
                    <td className="px-4 py-3 text-foreground/80">
                      Spring, overlapping with morels
                    </td>
                    <td className="px-4 py-3 text-foreground/80">
                      Early spring, often before morels
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </section>

          {/* Closing */}
          <section>
            <p className={P}>
              These differences help you understand what you are looking at and what to photograph. None of them,
              alone or together, tells you a mushroom is safe to eat. If you are unsure what you found, ask a local
              mycological society or an expert who can see the mushroom.
            </p>
          </section>

          <CtaBlock ctaType="identify" variant="subtle" />

          {/* SEO keyword pills */}
          <section className="border-t border-border pt-4">
            <h3 className="mb-2 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
              People also search for
            </h3>
            <div className="flex flex-wrap gap-2">
              {SEO_QUERIES.map((q) => (
                <span
                  key={q}
                  className="rounded-full bg-muted px-3 py-1 text-xs text-muted-foreground"
                >
                  {q}
                </span>
              ))}
            </div>
          </section>
        </div>
      </article>
    </>
  );
}
