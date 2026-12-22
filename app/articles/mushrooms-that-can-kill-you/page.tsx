import { Metadata } from "next";
import Link from "next/link";
import { PoisonHelp } from "@/components/poison-help";

const title = "Mushrooms That Can Kill You";
const description =
  "Deadly mushrooms to know about: Death Cap, Destroying Angel, Funeral Bell, False Morel and Deadly Webcap. What each poison does and who to call for help.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/articles/mushrooms-that-can-kill-you" },
  openGraph: { title, description },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Article",
  headline: title,
  description,
  author: { "@type": "Organization", name: "Orangutany Team" },
  publisher: { "@type": "Organization", name: "Orangutany", url: "https://orangutany.com" },
  mainEntityOfPage: {
    "@type": "WebPage",
    "@id": "https://guide.orangutany.com/articles/mushrooms-that-can-kill-you",
  },
};

export default function MushroomsThatCanKillYouPage() {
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
          <PoisonHelp />
        </header>

        <section className="mt-8 space-y-4 text-sm leading-relaxed text-foreground/80 sm:text-base sm:leading-relaxed">
          <p>A few wild mushrooms can cause fatal poisoning. Several look plain, and some look like mushrooms people eat. This page covers five of them and what their poisons do.</p>
          <p>Do not use this page, a photo or an app to decide whether a mushroom is safe to eat.</p>
        </section>

        <section className="mt-10">
          <h2 className="font-[family-name:var(--font-heading)] text-xl font-semibold text-foreground sm:text-2xl">Death Cap</h2>
          <div className="mt-4 space-y-4 text-sm leading-relaxed text-foreground/80 sm:text-base sm:leading-relaxed">
            <figure className="my-6"><img src="/images/species/amanita-phalloides/04-mature.jpg" alt="Two Death Cap mushrooms at different growth stages in woodland" className="w-full rounded-xl" loading="lazy" /><figcaption className="mt-2 text-center text-xs text-muted-foreground">Death Caps at two growth stages. Photo: Holger Krisp / <a href="https://commons.wikimedia.org/wiki/File:Gr%C3%BCne_Gift-Wulstling_Amanita_phalloides.jpg" target="_blank" rel="noopener noreferrer" className="text-primary hover:underline">Wikimedia Commons</a> (<a href="https://creativecommons.org/licenses/by-sa/4.0" target="_blank" rel="noopener noreferrer" className="hover:underline">CC BY-SA 4.0</a>)</figcaption></figure>
            <p>The Death Cap (<em>Amanita phalloides</em>) contains amatoxins, which damage the liver and kidneys (<a href="https://pubmed.ncbi.nlm.nih.gov/14505933/" className="text-primary underline hover:text-primary/80 transition" target="_blank" rel="noopener noreferrer">review of toxic fungi</a>). Cooking does not remove them.</p>
            <p>Symptoms usually start 6 to 24 hours after eating. They can settle while the liver is still being damaged (<a href="https://www.health.vic.gov.au/health-advisories/poisonous-mushrooms-growing-victoria" className="text-primary underline hover:text-primary/80 transition" target="_blank" rel="noopener noreferrer">Victoria Department of Health</a>).</p>
            <p><Link href="/mushrooms/amanita-phalloides" className="text-primary underline hover:text-primary/80 transition">See the Death Cap page</Link>.</p>
          </div>
        </section>

        <section className="mt-10">
          <h2 className="font-[family-name:var(--font-heading)] text-xl font-semibold text-foreground sm:text-2xl">Destroying Angel</h2>
          <div className="mt-4 space-y-4 text-sm leading-relaxed text-foreground/80 sm:text-base sm:leading-relaxed">
            <figure className="my-6"><img src="/images/species/amanita-virosa/02-forest.jpg" alt="White Destroying Angel mushroom showing its gills, ring and stem" className="w-full rounded-xl" loading="lazy" /><figcaption className="mt-2 text-center text-xs text-muted-foreground">A Destroying Angel. Photo: Pieria / <a href="https://commons.wikimedia.org/wiki/File:Amanita_virosa-04.jpg" target="_blank" rel="noopener noreferrer" className="text-primary hover:underline">Wikimedia Commons</a> (Public domain)</figcaption></figure>
            <p>Destroying Angels are white relatives of the Death Cap. They include <em>Amanita virosa</em> in Europe and <em>Amanita bisporigera</em> in eastern North America. They also contain amatoxins.</p>
            <p><Link href="/mushrooms/amanita-virosa" className="text-primary underline hover:text-primary/80 transition">See the Destroying Angel page</Link>.</p>
          </div>
        </section>

        <section className="mt-10">
          <h2 className="font-[family-name:var(--font-heading)] text-xl font-semibold text-foreground sm:text-2xl">Funeral Bell</h2>
          <div className="mt-4 space-y-4 text-sm leading-relaxed text-foreground/80 sm:text-base sm:leading-relaxed">
            <figure className="my-6"><img src="/images/species/galerina-marginata/01-field.jpg" alt="Funeral Bell mushrooms growing on decaying wood" className="w-full rounded-xl" loading="lazy" /><figcaption className="mt-2 text-center text-xs text-muted-foreground">Funeral Bells on decaying wood. Photo: Saschotter / <a href="https://commons.wikimedia.org/wiki/File:GalerinaMarginata.jpg" target="_blank" rel="noopener noreferrer" className="text-primary hover:underline">Wikimedia Commons</a> (<a href="https://creativecommons.org/licenses/by-sa/4.0" target="_blank" rel="noopener noreferrer" className="hover:underline">CC BY-SA 4.0</a>)</figcaption></figure>
            <p>The Funeral Bell (<em>Galerina marginata</em>) is a small brown mushroom that grows on rotting wood. It contains amatoxins too, and it can look almost identical to the <Link href="/mushrooms/kuehneromyces-mutabilis" className="text-primary underline hover:text-primary/80 transition">Sheathed Woodtuft</Link>.</p>
            <p><Link href="/mushrooms/galerina-marginata" className="text-primary underline hover:text-primary/80 transition">See the Funeral Bell page</Link>.</p>
          </div>
        </section>

        <section className="mt-10">
          <h2 className="font-[family-name:var(--font-heading)] text-xl font-semibold text-foreground sm:text-2xl">False Morel</h2>
          <div className="mt-4 space-y-4 text-sm leading-relaxed text-foreground/80 sm:text-base sm:leading-relaxed">
            <figure className="my-6"><img src="/images/species/gyromitra-esculenta/01-brain-cap.jpg" alt="False Morel with a wrinkled, brain-like cap" className="w-full rounded-xl" loading="lazy" /><figcaption className="mt-2 text-center text-xs text-muted-foreground">A False Morel. Photo: Toffel / <a href="https://commons.wikimedia.org/wiki/File:Gyromitra_esculenta_2011-04-17.JPG" target="_blank" rel="noopener noreferrer" className="text-primary hover:underline">Wikimedia Commons</a> (<a href="https://creativecommons.org/licenses/by-sa/3.0" target="_blank" rel="noopener noreferrer" className="hover:underline">CC BY-SA 3.0</a>)</figcaption></figure>
            <p>The False Morel (<em>Gyromitra esculenta</em>) contains gyromitrin. In 19 years of cases reported to a Michigan poison centre, people who became ill most often had stomach symptoms. Some had nerve symptoms or liver damage (<a href="https://pubmed.ncbi.nlm.nih.gov/38908526/" className="text-primary underline hover:text-primary/80 transition" target="_blank" rel="noopener noreferrer">case series</a>). It can be confused with true morels.</p>
            <p>Its Latin name means edible, and it is eaten in some places. That does not make it safe.</p>
            <p><Link href="/mushrooms/gyromitra-esculenta" className="text-primary underline hover:text-primary/80 transition">See the False Morel page</Link>.</p>
          </div>
        </section>

        <section className="mt-10">
          <h2 className="font-[family-name:var(--font-heading)] text-xl font-semibold text-foreground sm:text-2xl">Deadly Webcap</h2>
          <div className="mt-4 space-y-4 text-sm leading-relaxed text-foreground/80 sm:text-base sm:leading-relaxed">
            <p>Some webcaps, such as the <Link href="/mushrooms/cortinarius-rubellus" className="text-primary underline hover:text-primary/80 transition">Deadly Webcap (<em>Cortinarius rubellus</em>)</Link>, contain orellanine, which damages the kidneys. Symptoms can be delayed for days or weeks, so people may not connect them with the mushroom (<a href="https://pubmed.ncbi.nlm.nih.gov/26553321/" className="text-primary underline hover:text-primary/80 transition" target="_blank" rel="noopener noreferrer">review of orellanine</a>).</p>
          </div>
        </section>

        <section className="mt-10">
          <h2 className="font-[family-name:var(--font-heading)] text-xl font-semibold text-foreground sm:text-2xl">What to Remember</h2>
          <div className="mt-4 space-y-4 text-sm leading-relaxed text-foreground/80 sm:text-base sm:leading-relaxed">
            <ul className="list-disc space-y-2 pl-6"><li>Feeling fine after eating a wild mushroom does not mean it was safe.</li><li>Cooking does not make a poisonous mushroom safe.</li><li>Experience does not rule out a mistake. Deadly and edible species can look alike and grow in the same places.</li></ul>
          </div>
        </section>

      </article>
    </>
  );
}
