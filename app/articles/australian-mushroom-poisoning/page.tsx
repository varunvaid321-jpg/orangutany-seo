import { Metadata } from "next";
import Link from "next/link";
import { PoisonHelp } from "@/components/poison-help";

const title = "Death Caps in Australia: What to Know";
const description =
  "Where Death Cap mushrooms grow in Australia, why feeling fine does not mean someone is safe, and who to call if a poisonous mushroom may have been eaten.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/articles/australian-mushroom-poisoning" },
  openGraph: { title, description },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Article",
  headline: title,
  description,
  author: { "@type": "Organization", name: "Orangutany Team" },
  publisher: { "@type": "Organization", name: "Orangutany", url: "https://orangutany.com" },
  datePublished: "2025-01-15",
  dateModified: "2026-12-22",
  mainEntityOfPage: {
    "@type": "WebPage",
    "@id": "https://guide.orangutany.com/articles/australian-mushroom-poisoning",
  },
};

export default function AustralianMushroomPoisoningPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      <article className="mx-auto max-w-4xl px-6 py-10">
        <header>
          <h1 className="font-[family-name:var(--font-heading)] text-2xl font-bold text-foreground sm:text-3xl md:text-4xl leading-tight">
            {title}
          </h1>
          <p className="mt-2 text-xs text-muted-foreground">
            By{" "}
            <Link href="/authors/orangutany-team" className="text-primary hover:underline">
              Orangutany Team
            </Link>{" "}
            &middot; Orangutany
          </p>
          <PoisonHelp australia />
        </header>

        <section className="mt-8 space-y-4 text-sm leading-relaxed text-foreground/80 sm:text-base sm:leading-relaxed">
          <p>The <Link href="/mushrooms/amanita-phalloides" className="text-primary underline hover:text-primary/80 transition">Death Cap (<em>Amanita phalloides</em>)</Link> grows in parts of Australia and can be fatal. It can look like an ordinary mushroom, and cooking does not make it safe.</p>
          <p>Many people heard of it after a lunch in Leongatha, Victoria, in July 2023. Three people died and one survived. In 2025 a jury found that the poisoning was deliberate (<a href="https://www.abc.net.au/news/2025-09-08/mushroom-murderer-erin-patterson-sentenced-to-life-in-prison/105735360" className="text-primary underline hover:text-primary/80 transition" target="_blank" rel="noopener noreferrer">ABC News</a>). This page is about the mushroom and how to stay safe.</p>
        </section>

        <figure className="my-6"><img src="/articles/australian-mushroom-poisoning/01.jpg" alt="Death Cap mushroom growing on a forest floor" className="w-full rounded-xl" loading="lazy" /><figcaption className="mt-2 text-center text-xs text-muted-foreground">A Death Cap in woodland. Photo: _Alicja_ / <a href="https://commons.wikimedia.org/wiki/File:Amanita-Phalloides-Forest-2802335.jpg" target="_blank" rel="noopener noreferrer" className="text-primary hover:underline">Wikimedia Commons</a> (CC0)</figcaption></figure>

        <section className="mt-10">
          <h2 className="font-[family-name:var(--font-heading)] text-xl font-semibold text-foreground sm:text-2xl">Where and When It Grows</h2>
          <div className="mt-4 space-y-4 text-sm leading-relaxed text-foreground/80 sm:text-base sm:leading-relaxed">
            <p>Victoria&apos;s Department of Health says Death Caps usually grow under oak trees and appear in autumn, when the weather turns wetter and cooler (<a href="https://www.health.vic.gov.au/health-advisories/poisonous-mushrooms-growing-in-victoria" className="text-primary underline hover:text-primary/80 transition" target="_blank" rel="noopener noreferrer">health advisory</a>).</p>
            <p>The species came to Australia with European trees. It lives in partnership with tree roots, so it can appear in parks, gardens and streets where oaks are planted.</p>
          </div>
        </section>

        <section className="mt-10">
          <h2 className="font-[family-name:var(--font-heading)] text-xl font-semibold text-foreground sm:text-2xl">Why Feeling Fine Does Not Mean Safe</h2>
          <div className="mt-4 space-y-4 text-sm leading-relaxed text-foreground/80 sm:text-base sm:leading-relaxed">
            <p>Symptoms usually start 6 to 24 hours after eating, according to the department. They can then settle, while the liver is still being damaged. Severe liver failure can follow 2 to 4 days after eating.</p>
            <p>That is why a poison centre should be called straight away, even if the person feels well.</p>
          </div>
        </section>

        <section className="mt-10">
          <h2 className="font-[family-name:var(--font-heading)] text-xl font-semibold text-foreground sm:text-2xl">What Does Not Make a Mushroom Safe</h2>
          <div className="mt-4 space-y-4 text-sm leading-relaxed text-foreground/80 sm:text-base sm:leading-relaxed">
            <ul className="list-disc space-y-2 pl-6"><li>Cooking, peeling or drying does not remove the poison.</li><li>There is no home test that separates safe mushrooms from poisonous ones.</li><li>A photo, an app or a guide like this one cannot tell you that a mushroom is safe to eat.</li></ul>
          </div>
        </section>

        <section className="mt-10">
          <h2 className="font-[family-name:var(--font-heading)] text-xl font-semibold text-foreground sm:text-2xl">Why It Gets Mistaken for Food</h2>
          <div className="mt-4 space-y-4 text-sm leading-relaxed text-foreground/80 sm:text-base sm:leading-relaxed">
            <figure className="my-6"><img src="/articles/australian-mushroom-poisoning/02.jpg" alt="Paddy straw mushrooms, an edible species that can look like a Death Cap" className="w-full rounded-xl" loading="lazy" /><figcaption className="mt-2 text-center text-xs text-muted-foreground">Paddy straw mushrooms, an edible species that can look like a young Death Cap. Photo: Fumikas Sagisavas / <a href="https://commons.wikimedia.org/wiki/File:Straw_mushrooms.jpg" target="_blank" rel="noopener noreferrer" className="text-primary hover:underline">Wikimedia Commons</a> (CC0)</figcaption></figure>
            <p>Death Caps can look like edible mushrooms, including the paddy straw mushroom used in Asian cooking. Knowing the mushrooms of one country does not make it safe to pick them in another.</p>
          </div>
        </section>

        <section className="mt-10">
          <h2 className="font-[family-name:var(--font-heading)] text-xl font-semibold text-foreground sm:text-2xl">What a Death Cap Can Look Like</h2>
          <div className="mt-4 space-y-4 text-sm leading-relaxed text-foreground/80 sm:text-base sm:leading-relaxed">
            <ul className="list-disc space-y-2 pl-6"><li><strong>Cap:</strong> often pale green to olive or yellowish, sometimes almost white.</li><li><strong>Gills:</strong> white.</li><li><strong>Ring:</strong> a thin skirt on the upper stem. It can fall off.</li><li><strong>Base:</strong> a cup-shaped sac, often hidden in the soil.</li></ul>
            <p>Any of these can be missing or hard to see, so not seeing them does not rule out a Death Cap. See the <Link href="/mushrooms/amanita-phalloides" className="text-primary underline hover:text-primary/80 transition">Death Cap page</Link> for photos and look-alikes.</p>
          </div>
        </section>

      </article>
    </>
  );
}
