import { Metadata } from "next";
import Link from "next/link";
import { allSpecies, getSpeciesBySlug } from "@/data/species";
import { getCardImage } from "@/lib/card-image";
import { poisonousLookAlikes } from "@/lib/poison-lookalikes";
import { PoisonHelp } from "@/components/poison-help";
import type { SpeciesRecord } from "@/lib/types";

export const metadata: Metadata = {
  title: "Best Edible Wild Mushrooms, A Forager's Guide",
  description:
    "Ten wild mushrooms people love to eat, from chanterelles to matsutake, and the poisonous ones each of them gets mixed up with.",
  alternates: { canonical: "/articles/best-edible-mushrooms" },
  openGraph: {
    title: "Best Edible Wild Mushrooms, A Forager's Guide",
    description:
      "Ten wild mushrooms people love to eat, from chanterelles to matsutake, and the poisonous ones each of them gets mixed up with.",
  },
};

const EDIBLE_SLUGS = [
  "cantharellus-cibarius",
  "morchella-esculenta",
  "boletus-edulis",
  "hericium-erinaceus",
  "laetiporus-sulphureus",
  "pleurotus-ostreatus",
  "craterellus-tubaeformis",
  "agaricus-campestris",
  "macrolepiota-procera",
  "tricholoma-matsutake",
];

/** "Death Cap (deadly), Yellow Stainer (poisonous) and others". Falls back to harmless look-alikes when no poisonous one is known to us. */
function mixedUpWith(species: SpeciesRecord): string {
  const bad = poisonousLookAlikes(species);
  const short = (name: string) => name.replace(/\s*(\(.*\)|\/.*| Mushroom)$/, "");
  if (!bad.length) return species.lookAlikes.slice(0, 2).map((l) => short((l.slug && getSpeciesBySlug(l.slug)?.commonName) || l.name)).join(", ");
  const names = bad.slice(0, 3).map((b) => (b.name.startsWith("Deadly") ? b.name : `${short(b.name)} (${b.deadly ? "deadly" : "poisonous"})`));
  return names.join(", ") + (bad.length > 3 ? " and others" : "");
}

export default function BestEdiblePage() {
  const edible = EDIBLE_SLUGS
    .map((slug) => allSpecies.find((s) => s.slug === slug))
    .filter(Boolean);

  return (
    <div className="mx-auto max-w-5xl px-6 py-8">
      <h1 className="font-[family-name:var(--font-heading)] text-2xl font-bold text-foreground sm:text-3xl">
        Best Edible Wild Mushrooms
      </h1>
      <p className="mt-2 text-xs text-muted-foreground">
        By{" "}
        <Link href="/authors/varun-vaid" className="text-primary hover:underline">
          Varun Vaid
        </Link>{" "}
        &middot; Orangutany
      </p>
      <p className="mt-3 text-sm leading-relaxed text-foreground/80">
        People in many countries eat these ten wild mushrooms, and some cost a lot of money. But they
        have look-alikes, and some of those are poisonous or deadly. Eat a wild mushroom only if an expert
        has looked at that very mushroom and named it, and cook it well. Our{" "}
        <Link href="/guides/edible-wild-mushrooms-trail" className="text-primary underline hover:text-primary/80">
          trail guide
        </Link>{" "}
        shows what to look for.
      </p>

      <PoisonHelp />

      <figure className="mx-auto my-8 sm:max-w-md">
        <img
          src="/articles/best-edible-mushrooms/01.jpg"
          alt="Golden chanterelle mushrooms (Cantharellus cibarius) growing on a forest floor"
          width={1280}
          height={1920}
          className="h-auto w-full rounded-xl"
          loading="lazy"
        />
        <figcaption className="mt-2 text-center text-xs text-muted-foreground">
          Golden chanterelles (Cantharellus cibarius) — one of the most prized edible wild mushrooms worldwide — Photo: Michel Langeveld / <a href="https://commons.wikimedia.org/wiki/File:Cantharellus_cibarius_152635310.jpg" target="_blank" rel="noopener noreferrer" className="text-primary hover:underline">Wikimedia Commons</a> (CC BY-SA 4.0)
        </figcaption>
      </figure>

      <div className="mt-8 space-y-6">
        {edible.map((species, i) => (
          <Link
            key={species!.slug}
            href={`/mushrooms/${species!.slug}`}
            className="group flex gap-4 overflow-hidden rounded-xl border border-border bg-card transition hover:border-primary/50"
          >
            {species!.images.length > 0 && (
              <img
                src={getCardImage(species!)?.src ?? ""}
                alt={getCardImage(species!)?.alt ?? ""}
                className="h-auto w-32 flex-shrink-0 object-contain sm:w-44"
                loading="lazy"
              />
            )}
            <div className="flex flex-col justify-center py-4 pr-4">
              <span className="text-xs font-bold text-green-400">#{i + 1}</span>
              <h2 className="text-lg font-semibold text-foreground group-hover:text-primary transition">
                {species!.commonName}
              </h2>
              <p className="text-sm italic text-muted-foreground">{species!.scientificName}</p>
              <p className="mt-1 line-clamp-2 text-sm text-foreground/70">{species!.summary}</p>
              <p className="mt-2 text-sm text-foreground">
                <strong>Mixed up with:</strong> {mixedUpWith(species!)}
              </p>
            </div>
          </Link>
        ))}

        <figure className="my-8">
          <img
            src="/articles/best-edible-mushrooms/02.jpg"
            alt="Porcini mushroom (Boletus edulis) growing in a Bavarian forest"
            width={1280}
            height={853}
            className="h-auto w-full rounded-xl"
            loading="lazy"
          />
          <figcaption className="mt-2 text-center text-xs text-muted-foreground">
            A porcini (Boletus edulis) in its natural forest habitat — Photo: Holger Krisp / <a href="https://commons.wikimedia.org/wiki/File:(Gemeine_Steinpilz)_Boletus_edulis.jpg" target="_blank" rel="noopener noreferrer" className="text-primary hover:underline">Wikimedia Commons</a> (CC BY 3.0)
          </figcaption>
        </figure>

        {EDIBLE_SLUGS.length > edible.length && (
          <p className="text-sm text-muted-foreground">
            More species coming soon. We&apos;re building detailed guides for all {EDIBLE_SLUGS.length} species.
          </p>
        )}
      </div>

      <figure className="my-8">
        <img
          src="/articles/best-edible-mushrooms/03.jpg"
          alt="Morel mushroom (Morchella esculenta) with its distinctive honeycomb cap"
          width={1280}
          height={943}
          className="h-auto w-full rounded-xl"
          loading="lazy"
        />
        <figcaption className="mt-2 text-center text-xs text-muted-foreground">
          A morel (Morchella esculenta) — highly sought after by foragers for its distinctive honeycomb texture and rich flavor — Photo: Holger Krisp / <a href="https://commons.wikimedia.org/wiki/File:Speise_Morchel_Morchella_esculenta.jpg" target="_blank" rel="noopener noreferrer" className="text-primary hover:underline">Wikimedia Commons</a> (CC BY 3.0)
        </figcaption>
      </figure>

      <section className="mt-12 rounded-xl border border-border bg-card p-6 text-center">
        <p className="text-sm text-foreground/70">
          Found something you can&apos;t name?{" "}
          <a href="https://orangutany.com" className="text-primary hover:underline">
            Orangutany
          </a>{" "}
          can suggest possible matches from a photo. A scan never tells you a mushroom is safe to eat.
        </p>
      </section>
    </div>
  );
}
