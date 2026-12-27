import { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title:
    "Can AI Apps Really Identify Mushrooms? The Science Says Not Yet",
  description:
    "In a 2026 study, even the best of 12 mushroom ID tools failed in almost 15% of cases. In a 2023 study, the best of three apps got 49% right. What each number means, and how to use an app without trusting it with your life.",
  alternates: { canonical: "/articles/ai-mushroom-identification-apps" },
  openGraph: {
    title:
      "Can AI Apps Really Identify Mushrooms? The Science Says Not Yet",
    description:
      "In a 2026 study, even the best of 12 mushroom ID tools failed in almost 15% of cases. In a 2023 study, the best of three apps got 49% right. What each number means, and how to use an app without trusting it with your life.",
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Article",
  headline:
    "Can AI Apps Really Identify Mushrooms? The Science Says Not Yet",
  description:
    "In a 2026 study, even the best of 12 mushroom ID tools failed in almost 15% of cases. In a 2023 study, the best of three apps got 49% right. What each number means, and how to use an app without trusting it with your life.",
  author: {
    "@type": "Person",
    name: "Mei Lin Chen",
  },
  publisher: {
    "@type": "Organization",
    name: "Orangutany",
    url: "https://orangutany.com",
  },
  datePublished: "2026-03-09",
  dateModified: "2026-12-27",
  mainEntityOfPage: {
    "@type": "WebPage",
    "@id": "https://guide.orangutany.com/articles/ai-mushroom-identification-apps",
  },
};

export default function AiMushroomIdentificationAppsPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <article className="mx-auto max-w-4xl px-6 py-10">
        {/* Header */}
        <header>
          <h1 className="font-[family-name:var(--font-heading)] text-2xl font-bold text-foreground sm:text-3xl md:text-4xl leading-tight">
            Can AI Apps Really Identify Mushrooms? The Science Says Not Yet
          </h1>
          <p className="mt-2 text-xs text-muted-foreground">
            By{" "}
            <Link href="/authors/mei-lin-chen" className="text-primary hover:underline">
              Mei Lin Chen
            </Link>{" "}
            &middot; Orangutany &middot; March 2026, corrected December 2026
          </p>
        </header>

        {/* Opening */}
        <section className="mt-10 space-y-4 text-sm leading-relaxed text-foreground/80 sm:text-base sm:leading-relaxed">
          <p className="text-lg leading-relaxed text-foreground/90 sm:text-xl">
            Mushroom identification apps promise to tell you what&apos;s
            growing in your yard from a photo. Two published tests found that
            they are often wrong, and a man in Ohio was hospitalized after trusting one.
          </p>
          <p>
            In February 2026, a study in <a
                href="https://doi.org/10.1038/s41538-026-00752-4"
                className="text-primary underline hover:text-primary/80 transition"
                target="_blank"
                rel="noopener noreferrer"
              >
                <em>npj Science of Food</em>
              </a> compared well-known identification tools on the same set of photographs. None of them consistently gave a single correct answer.
          </p>
          <p>
            This article explains what the two studies measured, what they did
            not, and how to use these tools responsibly. Neither study tested
            Orangutany.
          </p>
        </section>

        <p role="note" className="mt-6 rounded-xl border-2 border-red-500/60 bg-red-500/10 p-4 text-base font-semibold text-foreground">
          Never eat a wild mushroom based on an app, a photo or an article.
        </p>

        <figure className="my-8">
          <img
            src="/articles/ai-mushroom-identification-apps/01.jpg"
            alt="A forager crouching in a misty forest examining wild mushrooms"
            className="w-full rounded-xl"
            loading="lazy"
          />
          <figcaption className="mt-2 text-center text-xs text-muted-foreground">
            A forager looks closely at mushrooms growing on a stump. Photo: Prirodnjak / <a href="https://commons.wikimedia.org/wiki/File:Mushroom_picking_01.jpg" target="_blank" rel="noopener noreferrer" className="text-primary hover:underline">Wikimedia Commons</a> (<a href="https://creativecommons.org/licenses/by-sa/4.0/" target="_blank" rel="noopener noreferrer" className="text-primary hover:underline">CC BY-SA 4.0</a>), resized
          </figcaption>
        </figure>

        {/* The 2026 study */}
        <section className="mt-10">
          <h2 className="font-[family-name:var(--font-heading)] text-xl font-semibold text-foreground sm:text-2xl">
            What the 2026 Study Measured
          </h2>
          <div className="mt-4 space-y-4 text-sm leading-relaxed text-foreground/80 sm:text-base sm:leading-relaxed">
            <p>
              Nik Kuznetsov and colleagues tested 12 tools on 103 photographs of nearly 60 species. The photographs were their own, taken in forests across Eurasia and at local markets. The tools included Picture Mushroom, iNaturalist, Seek, Google Lens,
              Mushroom Identificator and Copilot.
            </p>
            <p>
              Each answer got a score from 0 to 3: 0 if every suggestion was
              wrong, 1 if the right species was listed but not first, 2 if it
              was listed first, and 3 if it was the only answer given.
            </p>
            <p>
              Key findings:
            </p>
            <ul className="list-disc space-y-2 pl-6">
              <li>
                Picture Mushroom had the highest total score. It still failed
                to give a correct identification in almost 15% of cases. That
                is not the same as its first answer being right the other 85%
                of the time, because a correct name lower in the list also
                earned a point.
              </li>
              <li>
                Picture Mushroom gave one single, correct answer in only 6.8%
                of cases. This does not mean it was right only 6.8% of the time: a right name listed with others got a lower score.
              </li>
              <li>
                Young mushrooms were harder. Only 3 of the 12 tools put{" "}
                <Link
                href="/mushrooms/amanita-muscaria"
                className="text-primary underline hover:text-primary/80 transition"
              >
                fly agaric
              </Link>{" "}
                first when shown its young button stage. For the full-grown
                mushroom, 10 of 12 did.
              </li>
              <li>
                Mushrooms partly hidden by plants, and photos with more than
                one species, also caused mistakes.
              </li>
            </ul>
            <p>
              The authors concluded that the tools &ldquo;cannot be trusted for
              definitive life-or-death identification decisions.&rdquo;
            </p>
          </div>
        </section>

        {/* Earlier study */}
        <section className="mt-10">
          <h2 className="font-[family-name:var(--font-heading)] text-xl font-semibold text-foreground sm:text-2xl">
            What an Earlier Study Found
          </h2>
          <div className="mt-4 space-y-4 text-sm leading-relaxed text-foreground/80 sm:text-base sm:leading-relaxed">
            <p>
              A 2023 study in <a
                href="https://doi.org/10.1080/15563650.2022.2162917"
                className="text-primary underline hover:text-primary/80 transition"
                target="_blank"
                rel="noopener noreferrer"
              >
                <em>Clinical Toxicology</em>
              </a> by Sarah Hodgson and colleagues tested three
              apps on photographs of 78 specimens. They had been sent to the
              poisons information centre and the botanic gardens in Victoria,
              Australia, in 2020 and 2021. An expert mycologist confirmed what
              each one was.
            </p>
            <div className="rounded-xl border border-border bg-card p-5 space-y-4">
              <h3 className="text-base font-semibold text-foreground">
                Correct Identifications in the 2023 Study
              </h3>
              <ul className="list-disc space-y-2 pl-6">
                <li>
                  Picture Mushroom: 49% of all specimens, 44% of the poisonous
                  ones
                </li>
                <li>
                  iNaturalist: 35% of all specimens, 40% of the poisonous ones
                </li>
                <li>
                  Mushroom Identificator: 35% of all specimens, 30% of the
                  poisonous ones
                </li>
              </ul>
            </div>
            <p>
              For the{" "}
              <Link
                href="/mushrooms/amanita-phalloides"
                className="text-primary underline hover:text-primary/80 transition"
              >
                death cap
              </Link>
              , Mushroom Identificator was right 67% of the time, Picture
              Mushroom 60% and iNaturalist 27%. The authors said the apps are
              not reliable enough to rule out a poisonous mushroom when used
              alone.
            </p>
            <p>
              These numbers describe one set of mushrooms from one part of
              Australia, and the authors reported wide uncertainty around them.
              The two studies used different photos, species and scoring, so
              their percentages cannot be compared or averaged. Apps also
              change over time.
            </p>
          </div>
        </section>

        {/* Real-World Consequences */}
        <section className="mt-10">
          <h2 className="font-[family-name:var(--font-heading)] text-xl font-semibold text-foreground sm:text-2xl">
            Real-World Consequences
          </h2>
          <div className="mt-4 space-y-4 text-sm leading-relaxed text-foreground/80 sm:text-base sm:leading-relaxed">
            <p>
              The authors of the 2023 study wrote that they had seen more
              poisonings after apps wrongly identified poisonous species as
              edible.
            </p>
            <p>
              One case was <a
                href="https://abc7news.com/post/fungi-mushroom-food-poisoning-intoxication/14240694/"
                className="text-primary underline hover:text-primary/80 transition"
                target="_blank"
                rel="noopener noreferrer"
              >
                reported by CNN
              </a> in December 2023. A man in Ohio photographed mushrooms in his yard, and a plant identification app called them giant puffballs, an edible kind.
              The report says it appeared that he had eaten a destroying angel. It does not say that anyone confirmed the species. He was hospitalized with severe poisoning and survived.
            </p>
            <p>
              Several deadly white species share the name destroying angel. One example is <Link href="/mushrooms/amanita-virosa" className="text-primary underline hover:text-primary/80 transition"><em>Amanita virosa</em></Link>.
            </p>
            <figure className="my-8">
              <img
                src="/articles/ai-mushroom-identification-apps/02.jpg"
                alt="A collection of various wild foraged mushrooms in a cloth bag"
                className="w-full rounded-xl"
                loading="lazy"
              />
              <figcaption className="mt-2 text-center text-xs text-muted-foreground">
                Wild mushrooms gathered in a mixed alpine forest. Photo: Deodar16 / <a href="https://commons.wikimedia.org/wiki/File:Wild_Edible_Mushrooms.jpg" target="_blank" rel="noopener noreferrer" className="text-primary hover:underline">Wikimedia Commons</a> (<a href="https://creativecommons.org/licenses/by-sa/4.0/" target="_blank" rel="noopener noreferrer" className="text-primary hover:underline">CC BY-SA 4.0</a>), resized
              </figcaption>
            </figure>

            <p>
              An app can show a clear name and a good-looking photo and still be wrong.
            </p>
          </div>
        </section>

        {/* AI-Generated Foraging Books */}
        <section className="mt-10">
          <h2 className="font-[family-name:var(--font-heading)] text-xl font-semibold text-foreground sm:text-2xl">
            The AI Foraging Book Problem
          </h2>
          <div className="mt-4 space-y-4 text-sm leading-relaxed text-foreground/80 sm:text-base sm:leading-relaxed">
            <p>
              In August 2023, the New York Mycological Society warned that
              Amazon and other shops had been flooded with AI-written foraging
              and identification books. Buy only from known authors and
              foragers, it said, because &ldquo;it can literally mean life or
              death.&rdquo;
            </p>
            <p>
              After <a
                href="https://www.404media.co/ai-generated-mushroom-foraging-books-amazon/"
                className="text-primary underline hover:text-primary/80 transition"
                target="_blank"
                rel="noopener noreferrer"
              >
                404 Media
              </a> asked Amazon about several suspected AI-written books,
              Amazon deleted three of them.
            </p>
            <p>
              The same caution applies to chatbots. They can write text that
              sounds right without checking whether it is. Before you rely on a
              guide, check that the author is a real person with mushroom
              experience.
            </p>
          </div>
        </section>

        {/* Why AI Struggles */}
        <section className="mt-10">
          <h2 className="font-[family-name:var(--font-heading)] text-xl font-semibold text-foreground sm:text-2xl">
            Why AI Struggles With Mushrooms
          </h2>
          <div className="mt-4 space-y-4 text-sm leading-relaxed text-foreground/80 sm:text-base sm:leading-relaxed">
            <p>
              Mushrooms are hard to identify from a picture, partly because some of the most useful clues are not visible in one.
            </p>
            <div className="rounded-xl border border-border bg-card p-5 space-y-4">
              <h3 className="text-base font-semibold text-foreground">
                1. Sensory Limitations
              </h3>
              <p>
                A trained mycologist uses smell (does it smell like anise?
                radish? bleach?), touch (is it slimy? dry? brittle?), bruising
                reactions (does it turn blue? yellow? red?), and spore prints to identify a mushroom. A photo cannot carry smell, touch or a spore print.
              </p>

              <h3 className="text-base font-semibold text-foreground">
                2. Extreme Morphological Variation
              </h3>
              <p>
                A single species can look radically different depending on its
                age, environment, weather exposure, and genetic variation. A
                young{" "}
                <Link
                  href="/mushrooms/boletus-edulis"
                  className="text-primary underline hover:text-primary/80 transition"
                >
                  porcini (<em>Boletus edulis</em>)
                </Link>{" "}
                looks nothing like a mature one. A death cap in dry conditions
                may lack the greenish tint that makes it recognizable in
                field guides. In the 2026 study, young and unusual-looking specimens were often misidentified.
              </p>

              <h3 className="text-base font-semibold text-foreground">
                3. Dangerous Lookalike Pairs
              </h3>
              <p>
                Many of the most dangerous mushroom confusions involve species
                that are nearly identical visually.{" "}
                <Link
                  href="/mushrooms/galerina-marginata"
                  className="text-primary underline hover:text-primary/80 transition"
                >
                  <em>Galerina marginata</em>
                </Link>{" "}
                (deadly) and <em>Kuehneromyces mutabilis</em> (edible) can
                grow side by side on the same log and be virtually
                indistinguishable in photographs. The edible{" "}
                <Link
                  href="/mushrooms/agaricus-campestris"
                  className="text-primary underline hover:text-primary/80 transition"
                >
                  field mushroom
                </Link>{" "}
                and the toxic{" "}
                <Link
                  href="/mushrooms/amanita-phalloides"
                  className="text-primary underline hover:text-primary/80 transition"
                >
                  death cap
                </Link>{" "}
                look similar from above.
              </p>

              <h3 className="text-base font-semibold text-foreground">
                4. Training Data Bias
              </h3>
              <p>
                An app can only recognize species it has learned. The authors of the 2026 study noted that less popular species are often underrepresented in training photos. One mushroom sold in Asian markets, <em>Turbinellus matijun</em>, was not recognized by any of the 12 tools.
              </p>

              <h3 className="text-base font-semibold text-foreground">
                5. Missing Context
              </h3>
              <p>
                An experienced mycologist identifies mushrooms within a web of
                context: what trees are nearby, what elevation, what time of
                year, what the mushroom is growing on. Some apps use your location or the date to narrow down the suggestions. That can help, but a dangerous mushroom can also turn up where an app does not expect it.
              </p>
            </div>
          </div>
        </section>

        <figure className="my-8">
          <img
            src="/articles/ai-mushroom-identification-apps/03.jpg"
            alt="Amanita muscaria fly agaric mushroom with iconic red-orange cap and white stem on forest floor"
            className="w-full rounded-xl"
            loading="lazy"
          />
          <figcaption className="mt-2 text-center text-xs text-muted-foreground">
            A full-grown fly agaric (<em>Amanita muscaria</em>). Photo: Onderwijsgek / <a href="https://commons.wikimedia.org/wiki/File:Amanita_muscaria_qtl4.jpg" target="_blank" rel="noopener noreferrer" className="text-primary hover:underline">Wikimedia Commons</a> (CC BY-SA 3.0)
          </figcaption>
        </figure>

        {/* How to Use Apps Responsibly */}
        <section className="mt-10">
          <h2 className="font-[family-name:var(--font-heading)] text-xl font-semibold text-foreground sm:text-2xl">
            How to Use Identification Apps Responsibly
          </h2>
          <div className="mt-4 space-y-4 text-sm leading-relaxed text-foreground/80 sm:text-base sm:leading-relaxed">
            <p>
              Despite their limitations, mushroom ID apps are not useless. They can narrow down the possibilities and point you to the right section of a field guide.
            </p>
            <ul className="list-disc space-y-2 pl-6">
              
              <li>
                <strong>Let an app challenge you, not reassure you.</strong> If it suggests a different or dangerous species, stop and look again. If it agrees with you, that is still not proof.
              </li>
              <li>
                <strong>Photograph from multiple angles.</strong> Capture the cap from above, the gills from below, the stem, the base (including any volva or bulb), and a cross-section if possible. Some tools accept several photos of the same mushroom.
              </li>
              <li>
                <strong>Write down what the photo leaves out.</strong> Your notes help an expert or a field guide more than the picture alone.
              </li>
              <li>
                <strong>Cross-reference with field guides.</strong> Check the suggestion in a regional field guide by a credentialed mycologist.
              </li>
              <li>
                <strong>Join a local mycological society.</strong> There is no
                substitute for learning from experienced people in the field.
                Most local societies offer free or low-cost forays where you can
                learn to identify mushrooms hands-on.
              </li>
            </ul>
          </div>
        </section>

        {/* The Technology's Future */}
        <section className="mt-10">
          <h2 className="font-[family-name:var(--font-heading)] text-xl font-semibold text-foreground sm:text-2xl">
            Where the Technology Is Heading
          </h2>
          <div className="mt-4 space-y-4 text-sm leading-relaxed text-foreground/80 sm:text-base sm:leading-relaxed">
            
            
            <p>
              Community-powered platforms like{" "}
              <a
                href="https://www.inaturalist.org/"
                className="text-primary underline hover:text-primary/80 transition"
                target="_blank"
                rel="noopener noreferrer"
              >
                iNaturalist
              </a>{" "}
              combine AI suggestions with identifications from other people. Those people may or may not be experts, and an answer can take time.
            </p>
            <p>
              We think an app that cannot tell an edible species from a deadly look-alike should say so clearly, not present its best guess as a definite answer.
            </p>
            <p>
              At{" "}
              <a
                href="https://orangutany.com"
                className="text-primary underline hover:text-primary/80 transition"
                target="_blank"
                rel="noopener noreferrer"
              >
                Orangutany
              </a>
              , our AI scan is made for learning. It shows possible matches and links to species pages with look-alikes and toxicity information.
            </p>
          </div>
        </section>

        {/* Closing */}
        <section className="mt-10 space-y-4 text-sm leading-relaxed text-foreground/80 sm:text-base sm:leading-relaxed">
          
          <p>
            Learn from experienced people, check more than one source, and when in doubt, leave it in the ground.
          </p>
          <p>
            To practice telling species apart, compare the photos and look-alikes of <Link href="/mushrooms/armillaria-mellea" className="text-primary underline hover:text-primary/80 transition">honey fungus</Link>, <Link href="/mushrooms/cantharellus-cibarius" className="text-primary underline hover:text-primary/80 transition">golden chanterelle</Link> and <Link href="/mushrooms/chlorophyllum-molybdites" className="text-primary underline hover:text-primary/80 transition">green-spored parasol</Link>, or browse our{" "}
            <Link
              href="/mushrooms"
              className="text-primary underline hover:text-primary/80 transition"
            >
              species database
            </Link>
            .
          </p>
        </section>
      </article>
    </>
  );
}
