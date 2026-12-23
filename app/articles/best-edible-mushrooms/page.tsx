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
    "Ten wild mushrooms people eat, from chanterelles to matsutake, and the poisonous ones they get mixed up with.",
  alternates: { canonical: "/articles/best-edible-mushrooms" },
  openGraph: {
    title: "Best Edible Wild Mushrooms, A Forager's Guide",
    description:
      "Ten wild mushrooms people eat, from chanterelles to matsutake, and the poisonous ones they get mixed up with.",
  },
};

/** One short line about its looks, and its own danger if it has one. Never cut off, so keep both short. */
const EDIBLE: { slug: string; looks: string; careful?: string }[] = [
  { slug: "cantharellus-cibarius", looks: "Golden, with blunt ridges under the cap." },
  { slug: "morchella-esculenta", looks: "Honeycomb cap, hollow inside.", careful: "it can make you very ill, above all raw." },
  { slug: "boletus-edulis", looks: "Brown cap with pores, thick stem." },
  { slug: "hericium-erinaceus", looks: "White and shaggy, on trees." },
  { slug: "laetiporus-sulphureus", looks: "Orange and yellow shelves on trees.", careful: "it can make you ill, even cooked." },
  { slug: "pleurotus-ostreatus", looks: "Fan-shaped shelves on dead trees." },
  { slug: "craterellus-tubaeformis", looks: "Small brown funnels in mossy woods." },
  { slug: "agaricus-campestris", looks: "White, in pastures and lawns." },
  { slug: "macrolepiota-procera", looks: "Tall, with a wide scaly cap." },
  { slug: "tricholoma-matsutake", looks: "Thick, with a spicy smell. Grows with pines." },
];

/** What a look-alike can do, where "poisonous" alone says too little. */
const HARM: Record<string, string> = { "False Morel": "can kill", "Smith's Amanita": "can badly harm the kidneys" };

/** "Death Cap (deadly), Yellow Stainer (poisonous) and others". Falls back to harmless look-alikes when no poisonous one is known to us. */
function mixedUpWith(species: SpeciesRecord): string {
  const bad = poisonousLookAlikes(species);
  const short = (name: string) => name.replace(/\s*(\(.*\)|\/.*| Mushroom)$/, "");
  if (!bad.length) return species.lookAlikes.slice(0, 2).map((l) => short((l.slug && getSpeciesBySlug(l.slug)?.commonName) || l.name)).join(", ");
  const names = bad.slice(0, 3).map((b) => `${short(b.name)} (${HARM[short(b.name)] ?? (b.deadly ? "deadly" : "poisonous")})`);
  return names.join(", ") + (bad.length > 3 ? " and others" : "");
}

export default function BestEdiblePage() {
  const edible = EDIBLE.flatMap((e) => {
    const species = allSpecies.find((s) => s.slug === e.slug);
    return species ? [{ ...e, species }] : [];
  });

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
        People in many countries eat these ten wild mushrooms. But they have look-alikes, and some of those are
        deadly. Eat a wild mushroom only if an expert has looked at that very mushroom and named it. Not sure?
        Buy mushrooms in a good shop instead. Our{" "}
        <Link href="/guides/edible-wild-mushrooms-trail" className="text-primary underline hover:text-primary/80">
          trail guide
        </Link>{" "}
        shows what to look for.
      </p>
      <p className="mt-3 text-sm leading-relaxed text-foreground/80">
        Always cook them well, but cooking does not take away every risk. In 2023, 51 people became ill and two
        died after eating at one restaurant in Montana. The illness was{" "}
        <a href="https://www.cdc.gov/mmwr/volumes/73/wr/mm7310a1.htm" target="_blank" rel="noopener noreferrer" className="text-primary underline hover:text-primary/80">
          linked to morels
        </a>
        , most strongly to raw ones. Those morels came from a farm.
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
          Golden chanterelles (Cantharellus cibarius). Photo: Michel Langeveld / <a href="https://commons.wikimedia.org/wiki/File:Cantharellus_cibarius_152635310.jpg" target="_blank" rel="noopener noreferrer" className="text-primary hover:underline">Wikimedia Commons</a> (CC BY-SA 4.0)
        </figcaption>
      </figure>

      <div className="mt-8 space-y-6">
        {edible.map(({ species, looks, careful }, i) => (
          <Link
            key={species.slug}
            href={`/mushrooms/${species.slug}`}
            className="group flex gap-4 overflow-hidden rounded-xl border border-border bg-card transition hover:border-primary/50"
          >
            {species.images.length > 0 && (
              <img
                src={getCardImage(species)?.src ?? ""}
                alt={getCardImage(species)?.alt ?? ""}
                className="h-auto w-28 flex-shrink-0 object-contain sm:w-44"
                loading="lazy"
              />
            )}
            <div className="flex flex-col justify-center py-4 pr-4">
              <span className="text-xs font-bold text-green-400">#{i + 1}</span>
              <h2 className="text-lg font-semibold text-foreground group-hover:text-primary transition">
                {species.commonName}
              </h2>
              <p className="text-sm italic text-muted-foreground">{species.scientificName}</p>
              <p className="mt-1 text-sm text-foreground/70">{looks}</p>
              {careful && (
                <p className="mt-2 text-sm text-foreground">
                  <strong>Careful:</strong> {careful}
                </p>
              )}
              <p className="mt-2 text-sm text-foreground">
                <strong>Mixed up with:</strong> {mixedUpWith(species)}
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
            A porcini (Boletus edulis) in a forest in Bavaria. Photo: Holger Krisp / <a href="https://commons.wikimedia.org/wiki/File:(Gemeine_Steinpilz)_Boletus_edulis.jpg" target="_blank" rel="noopener noreferrer" className="text-primary hover:underline">Wikimedia Commons</a> (CC BY 3.0)
          </figcaption>
        </figure>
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
          A morel (Morchella esculenta). Photo: Holger Krisp / <a href="https://commons.wikimedia.org/wiki/File:Speise_Morchel_Morchella_esculenta.jpg" target="_blank" rel="noopener noreferrer" className="text-primary hover:underline">Wikimedia Commons</a> (CC BY 3.0)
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
