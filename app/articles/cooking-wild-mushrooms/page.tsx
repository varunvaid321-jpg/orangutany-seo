import { Metadata } from "next";
import Link from "next/link";
import { allSpecies } from "@/data/species";
import { getCardImage } from "@/lib/card-image";
import { articleSchema } from "@/lib/schema";
import { Breadcrumb, breadcrumbJsonLd } from "@/components/shared/breadcrumb";
import { PoisonHelp } from "@/components/poison-help";
import { RecipeSafetyNote } from "@/components/shared/recipe-safety-note";
import { ACTIVE_RECIPES } from "@/data/recipes";

const slug = "/articles/cooking-wild-mushrooms";
const title = "Wild Mushroom Recipes, Made With Shop-Bought Mushrooms";
const description =
  "Chanterelle risotto, porcini pasta, lion's mane cakes and more. Ingredients, steps and allergens for wild mushroom varieties sold as food.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: slug },
  openGraph: { title, description },
};

export default function CookingWildMushroomsPage() {
  return (
    <article className="mx-auto max-w-4xl px-6 pt-3 pb-8 sm:py-10">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify([
            breadcrumbJsonLd([
              { name: "Articles", url: "/articles" },
              { name: "Cooking Wild Mushrooms", url: slug },
            ]),
            articleSchema({
              title,
              description,
              slug,
              author: "Varun Vaid",
              authorSlug: "varun-vaid",
            }),
          ]),
        }}
      />

      <Breadcrumb
        items={[
          { label: "Articles", href: "/articles" },
          { label: "Cooking Wild Mushrooms" },
        ]}
      />

      {/* Header */}
      <div className="mb-3 sm:mb-8">
        <h1 className="-mt-2 sm:mt-0 font-[family-name:var(--font-heading)] text-xl font-bold leading-snug text-foreground sm:text-3xl">
          {title}
        </h1>
        <p className="mt-1 text-xs text-muted-foreground sm:mt-2">
          By{" "}
          <Link href="/authors/varun-vaid" className="text-primary hover:underline">
            Varun Vaid
          </Link>{" "}
          &middot; Orangutany
        </p>
      </div>

      {/* Intro */}
      <div className="mb-10 space-y-3">
        <RecipeSafetyNote />
        <p className="text-base leading-relaxed text-foreground/90">
          Chanterelles, porcini, lion&apos;s mane, maitake, black trumpets and oyster mushrooms are all sold as food,
          fresh or dried. Here is one dish for each.
        </p>
      </div>

      <figure className="my-8">
        <img
          src="/articles/cooking-wild-mushrooms/01.jpg"
          alt="Golden chanterelle mushrooms sizzling in a frying pan"
          className="w-full rounded-xl"
          loading="lazy"
        />
        <figcaption className="mt-2 text-center text-xs text-muted-foreground">
          Chanterelles being fried in a pan — Photo: Poxnar / <a href="https://commons.wikimedia.org/wiki/File:Pan_fried_chanterelles.JPG" target="_blank" rel="noopener noreferrer" className="text-primary hover:underline">Wikimedia Commons</a> (Public domain)
        </figcaption>
      </figure>

      {/* Recipe grid — clickable cards */}
      <div className="grid gap-4 sm:grid-cols-2">
        {ACTIVE_RECIPES.map((recipe) => {
          const species = allSpecies.find((s) => s.slug === recipe.speciesSlug);
          if (!species) return null;
          const cardImage = getCardImage(species);
          const imgSrc = cardImage?.src ?? `/images/species/${species.slug}/${species.images[0]?.filename ?? "01-field.jpg"}`;

          return (
            <Link
              key={recipe.slug}
              href={`/articles/cooking-wild-mushrooms/${recipe.slug}`}
              className="group overflow-hidden rounded-xl border border-border bg-card transition hover:border-primary/40"
            >
              <div className="relative">
                <img
                  src={imgSrc}
                  alt={`${species.commonName} — ${recipe.recipeName}`}
                  className="aspect-[3/2] w-full object-contain bg-black/40 transition group-hover:scale-105"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent" />
                <div className="absolute bottom-0 left-0 right-0 p-4">
                  <p className="text-[10px] font-medium text-white/60 uppercase tracking-wider">
                    {species.commonName}
                  </p>
                  <h2 className="text-sm font-bold text-white leading-snug mt-0.5">
                    {recipe.recipeName}
                  </h2>
                  <div className="mt-1.5 flex gap-2 text-[10px] text-white/50">
                    <span>About {recipe.totalTime}</span>
                    <span>&middot;</span>
                    <span>Serves {recipe.servings}</span>
                  </div>
                </div>
              </div>
            </Link>
          );
        })}
      </div>

      <figure className="my-8">
        <img
          src="/articles/cooking-wild-mushrooms/02.jpg"
          alt="Fresh porcini mushroom (Boletus edulis) with its thick white stem and brown cap"
          className="w-full rounded-xl"
          loading="lazy"
        />
        <figcaption className="mt-2 text-center text-xs text-muted-foreground">
          Fresh porcini (Boletus edulis), a mushroom sold fresh and dried — Photo: Bff / <a href="https://commons.wikimedia.org/wiki/File:Boletus_edulis20130728_095.jpg" target="_blank" rel="noopener noreferrer" className="text-primary hover:underline">Wikimedia Commons</a> (CC BY-SA 3.0)
        </figcaption>
      </figure>

      <figure className="my-8">
        <img
          src="/articles/cooking-wild-mushrooms/03.jpg"
          alt="Pork chops simmering in chanterelle mushroom sauce with green onions and herbs"
          className="w-full rounded-xl"
          loading="lazy"
        />
        <figcaption className="mt-2 text-center text-xs text-muted-foreground">
          Pork chops in chanterelle sauce — Photo: Harvest / <a href="https://commons.wikimedia.org/wiki/File:Saute_and_sauce_pan.jpg" target="_blank" rel="noopener noreferrer" className="text-primary hover:underline">Wikimedia Commons</a> (CC BY-SA 4.0)
        </figcaption>
      </figure>

      {/* Closing safety rules */}
      <div className="mt-10 space-y-3">
        <h2 className="font-[family-name:var(--font-heading)] text-lg font-semibold text-foreground">
          Kitchen Rules
        </h2>
        <ul className="list-disc space-y-2 pl-5 text-sm leading-relaxed text-foreground/90">
          <li><strong>Buy them.</strong> Use mushrooms from a shop or market that sells them as food.</li>
          <li><strong>Cook them all the way through.</strong> Do not serve these mushrooms raw.</li>
          <li><strong>Keep them cold and dry.</strong> Store them in the fridge in their own packaging or a paper bag. Throw out any that are slimy or smell bad.</li>
          <li><strong>Cooking is not a safety test.</strong> It does not make a poisonous mushroom safe, and neither does trying a small piece.</li>
        </ul>
      </div>

      <div id="poison-help" className="mt-8 scroll-mt-4">
        <PoisonHelp />
      </div>
    </article>
  );
}
