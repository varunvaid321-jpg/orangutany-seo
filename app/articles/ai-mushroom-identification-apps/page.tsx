import { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title:
    "Can AI Apps Really Identify Mushrooms? The Science Says Not Yet",
  description:
    "In a 2026 test of 12 mushroom ID tools, the top scorer gave only the correct species in 6.8% of cases and no correct suggestion in almost 15%. How to use an app without trusting it with your life.",
  alternates: { canonical: "/articles/ai-mushroom-identification-apps" },
  openGraph: {
    title:
      "Can AI Apps Really Identify Mushrooms? The Science Says Not Yet",
    description:
      "In a 2026 test of 12 mushroom ID tools, the top scorer gave only the correct species in 6.8% of cases and no correct suggestion in almost 15%. How to use an app without trusting it with your life.",
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Article",
  headline:
    "Can AI Apps Really Identify Mushrooms? The Science Says Not Yet",
  description:
    "In a 2026 test of 12 mushroom ID tools, the top scorer gave only the correct species in 6.8% of cases and no correct suggestion in almost 15%. How to use an app without trusting it with your life.",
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
            In a 2026 test of 12 mushroom identification tools, the
            highest-scoring one named the correct species, and nothing else,
            in just 6.8% of cases.
          </p>
          <p>
            The study, published in <a href="https://doi.org/10.1038/s41538-026-00752-4" className="text-primary underline hover:text-primary/80 transition" target="_blank" rel="noopener noreferrer"><em>npj Science of Food</em></a>, ran the same photographs through well-known apps and websites. None of them consistently gave a single correct answer.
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
            src="/articles/ai-mushroom-identification-apps/death-caps.jpg"
            alt="Two death caps in leaf litter: a younger one with a domed olive-brown cap and a white sac at its base, and an older one with a wide, pale, open cap and a hanging ring"
            width={1600}
            height={1067}
            className="h-auto w-full rounded-xl"
            loading="lazy"
          />
          <figcaption className="mt-2 text-center text-xs text-muted-foreground">
            Death caps (<em>Amanita phalloides</em>) at two ages. Deadly. Photo: Holger Krisp / <a href="https://commons.wikimedia.org/wiki/File:Gr%C3%BCne_Gift-Wulstling_Amanita_phalloides.jpg" target="_blank" rel="noopener noreferrer" className="text-primary hover:underline">Wikimedia Commons</a> (<a href="https://creativecommons.org/licenses/by-sa/4.0/" target="_blank" rel="noopener noreferrer" className="text-primary hover:underline">CC BY-SA 4.0</a>), resized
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
                Picture Mushroom had the highest total score. It still gave no
                correct suggestion in almost 15% of cases. That does not mean
                its first answer was right the other 85% of the time.
              </li>
              <li>
                Picture Mushroom gave the correct species as its only answer in
                6.8% of cases. A Chinese app with a lower total score did so in
                just over 18%.
              </li>
              <li>
                Young mushrooms were harder. Only 3 of the 12 tools put{" "}
                <Link
                href="/mushrooms/amanita-muscaria"
                className="text-primary underline hover:text-primary/80 transition"
              >
                fly agaric
              </Link>{" "}
                first when shown its young button stage. Ten of the 12
                correctly identified the full-grown mushroom.
              </li>
              <li>
                Mushrooms partly hidden by plants, and photos with more than
                one species, also caused mistakes.
              </li>
            </ul>
            <figure className="mx-auto my-8 max-w-md">
              <img
                src="/articles/ai-mushroom-identification-apps/young-fly-agaric.jpg"
                alt="A young fly agaric with a closed cap almost covered in cream-coloured warts, a short white stem and a swollen base"
                width={1200}
                height={1600}
                className="h-auto w-full rounded-xl"
                loading="lazy"
              />
              <figcaption className="mt-2 text-center text-xs text-muted-foreground">
                A young fly agaric (<em>Amanita muscaria</em>), its red cap still mostly covered. Toxic. Photo: Bff / <a href="https://commons.wikimedia.org/wiki/File:Amanita_muscaria20100914_294.jpg" target="_blank" rel="noopener noreferrer" className="text-primary hover:underline">Wikimedia Commons</a> (<a href="https://creativecommons.org/licenses/by-sa/3.0/" target="_blank" rel="noopener noreferrer" className="text-primary hover:underline">CC BY-SA 3.0</a>), resized
              </figcaption>
            </figure>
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
                Share of Specimens Each App Named Correctly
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
              The authors of the 2023 study, most of them at a poisons centre,
              wrote that they had seen more poisonings after apps wrongly
              identified poisonous species as edible. The study&apos;s summary
              gives no figures for this.
            </p>
            <p>
              One case happened in Windham, Ohio, in September 2022. A man photographed mushrooms growing in a yard, and an app identified them as giant puffballs, <a href="https://abc7news.com/post/fungi-mushroom-food-poisoning-intoxication/14240694/" className="text-primary underline hover:text-primary/80 transition" target="_blank" rel="noopener noreferrer">CNN reported</a>. He ate them and was hospitalized with <a href="https://www.insideedition.com/ohio-man-survives-after-eating-poisonous-mushrooms-from-parents-yard-85788" className="text-primary underline hover:text-primary/80 transition" target="_blank" rel="noopener noreferrer">amatoxin poisoning, according to Inside Edition</a>. He survived. Both reports name a destroying angel, but neither says that a specialist examined the mushrooms, so the species remains unconfirmed.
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
              In August 2023, the New York Mycological Society warned that Amazon and other shops had been &ldquo;inundated with AI foraging and identification books.&rdquo; Buy only from known authors and foragers, it said, because &ldquo;it can literally mean life or death.&rdquo; The post is reproduced by <a href="https://www.404media.co/ai-generated-mushroom-foraging-books-amazon/" className="text-primary underline hover:text-primary/80 transition" target="_blank" rel="noopener noreferrer">404 Media</a>, and the society later <a href="https://www.newyorkmyc.org/ai-generated-mushroom-books-life-and-death/" className="text-primary underline hover:text-primary/80 transition" target="_blank" rel="noopener noreferrer">explained the warning</a>.
            </p>
            <p>
              After 404 Media sent Amazon links to suspected AI-written books, Amazon deleted three of them.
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
              The 2026 study describes several reasons. The death cap and funeral bell examples are ours.
            </p>
            <div className="rounded-xl border border-border bg-card p-5 space-y-4">
              <h3 className="text-base font-semibold text-foreground">
                1. A Photo Leaves Things Out
              </h3>
              <p>
                Smell and texture do not show in a picture. Neither, often, do the season, the region and what the mushroom is growing on. Experienced people use all of these.
              </p>

              <h3 className="text-base font-semibold text-foreground">
                2. One Species Can Look Very Different
              </h3>
              <p>
                Death caps show why this matters. Their caps can be greenish, yellow, pale brown or <a href="https://www.rbg.vic.gov.au/science/herbarium/death-cap/" className="text-primary underline hover:text-primary/80 transition" target="_blank" rel="noopener noreferrer">almost white, especially before they open</a>. A cap that is not green does not rule out a death cap.
              </p>

              <h3 className="text-base font-semibold text-foreground">
                3. Different Species Can Look Alike
              </h3>
              <p>
                The deadly <Link href="/mushrooms/galerina-marginata" className="text-primary underline hover:text-primary/80 transition">funeral bell</Link> (<em>Galerina marginata</em>) and the sheathed woodtuft (<em>Kuehneromyces mutabilis</em>) can grow side by side on the same log. The study notes that many fungi cannot be reliably identified by appearance alone and need a DNA test.
              </p>

              <h3 className="text-base font-semibold text-foreground">
                4. The Background Matters
              </h3>
              <p>
                The tools did better with a <Link href="/mushrooms/boletus-edulis" className="text-primary underline hover:text-primary/80 transition">porcini</Link> photographed by flash against a dark background than with one on a colored newspaper under artificial light. Even Picture Mushroom and iNaturalist missed the one on the newspaper.
              </p>

              <h3 className="text-base font-semibold text-foreground">
                5. Some Species Are Missing From the Training Photos
              </h3>
              <p>
                Less popular species are often underrepresented. One mushroom sold in Asian markets, <em>Turbinellus matijun</em>, was not recognized by any of the 12 tools.
              </p>
            </div>
          </div>
        </section>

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
                <strong>Join a local mycological society.</strong> Learn from experienced people in the field. The North American Mycological Association has a <a href="https://namyco.org/clubs/" className="text-primary underline hover:text-primary/80 transition" target="_blank" rel="noopener noreferrer">list of clubs</a>.
              </li>
            </ul>
          </div>
        </section>

        {/* Closing */}
        <section className="mt-10 space-y-4 text-sm leading-relaxed text-foreground/80 sm:text-base sm:leading-relaxed">
          <p>
            <a href="https://orangutany.com" className="text-primary underline hover:text-primary/80 transition" target="_blank" rel="noopener noreferrer">Orangutany</a> has an AI scan too. It is made for learning: it shows possible matches and links to species pages with look-alikes and toxicity information. Treat its answers with the same caution.
          </p>
          <p>
            To practice telling species apart, compare the photos and look-alikes of the <Link href="/mushrooms/agaricus-campestris" className="text-primary underline hover:text-primary/80 transition">field mushroom</Link>, the <Link href="/mushrooms/amanita-virosa" className="text-primary underline hover:text-primary/80 transition">European destroying angel</Link>, <Link href="/mushrooms/armillaria-mellea" className="text-primary underline hover:text-primary/80 transition">honey fungus</Link>, the <Link href="/mushrooms/cantharellus-cibarius" className="text-primary underline hover:text-primary/80 transition">golden chanterelle</Link> and the <Link href="/mushrooms/chlorophyllum-molybdites" className="text-primary underline hover:text-primary/80 transition">green-spored parasol</Link>, or browse our <Link href="/mushrooms" className="text-primary underline hover:text-primary/80 transition">species database</Link>.
          </p>
        </section>
      </article>
    </>
  );
}
