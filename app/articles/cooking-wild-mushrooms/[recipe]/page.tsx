import { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { allSpecies } from "@/data/species";
import { getCardImage } from "@/lib/card-image";
import { articleSchema } from "@/lib/schema";
import { Breadcrumb, breadcrumbJsonLd } from "@/components/shared/breadcrumb";
import { PoisonHelp } from "@/components/poison-help";
import { RecipeSafetyNote } from "@/components/shared/recipe-safety-note";
import { ACTIVE_RECIPES, RECIPES, getRecipeBySlug } from "@/data/recipes";

export function generateStaticParams() {
  return RECIPES.map((r) => ({ recipe: r.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ recipe: string }> }): Promise<Metadata> {
  const { recipe: recipeSlug } = await params;
  const recipe = getRecipeBySlug(recipeSlug);
  if (!recipe) return {};
  if (recipe.hold) {
    return {
      title: `${recipe.recipeName}: Recipe Taken Down`,
      description: "We took this recipe down for safety. Here is why, with sources.",
      alternates: { canonical: `/articles/cooking-wild-mushrooms/${recipe.slug}` },
      robots: { index: false, follow: true },
    };
  }
  const species = allSpecies.find((s) => s.slug === recipe.speciesSlug);
  const speciesName = species ? ` (${species.commonName})` : "";
  return {
    title: `${recipe.recipeName}: Recipe`,
    description: recipe.recipeIntro.length > 155 ? `${recipe.recipeIntro.slice(0, recipe.recipeIntro.lastIndexOf(" ", 152))}...` : recipe.recipeIntro,
    alternates: { canonical: `/articles/cooking-wild-mushrooms/${recipe.slug}` },
    openGraph: {
      title: `${recipe.recipeName}${speciesName}`,
      description: recipe.tasteNote,
    },
  };
}

export default async function RecipePage({ params }: { params: Promise<{ recipe: string }> }) {
  const { recipe: recipeSlug } = await params;
  const recipe = getRecipeBySlug(recipeSlug);
  if (!recipe) notFound();

  const species = allSpecies.find((s) => s.slug === recipe.speciesSlug);
  if (!species) notFound();

  const cardImage = getCardImage(species);
  const heroSrc = cardImage?.src ?? `/images/species/${species.slug}/${species.images[0]?.filename ?? "01-field.jpg"}`;
  const speciesPhoto = species.images.find((img) => heroSrc.endsWith(`/${img.filename}`)) ?? species.images[0];
  const activeIndex = ACTIVE_RECIPES.findIndex((r) => r.slug === recipe.slug);
  const next = activeIndex >= 0 ? ACTIVE_RECIPES[activeIndex + 1] : undefined;

  if (recipe.hold) {
    return (
      <article className="mx-auto max-w-3xl px-6 pt-3 pb-8 sm:py-10">
        <Breadcrumb
          items={[
            { label: "Articles", href: "/articles" },
            { label: "Recipes", href: "/articles/cooking-wild-mushrooms" },
            { label: species.commonName },
          ]}
        />
        <h1 className="-mt-2 sm:mt-0 font-[family-name:var(--font-heading)] text-xl font-bold leading-snug text-foreground sm:text-3xl">
          {recipe.recipeName}
        </h1>
        <p className="mt-2 text-base sm:mt-4 leading-relaxed text-foreground/90">
          <strong>We took this recipe down for safety.</strong> The earlier version gave safety advice that was wrong.
          Please do not follow a saved copy.
        </p>
        <PoisonHelp />
        <h2 className="mt-8 font-[family-name:var(--font-heading)] text-lg font-semibold text-foreground">Why</h2>
        <ul className="mt-3 list-disc space-y-3 pl-5 text-sm leading-relaxed text-foreground/90">
          {recipe.hold.reasons.map((reason) => (
            <li key={reason.text}>
              {reason.text}
              {reason.source && (
                <>
                  {" "}
                  <a href={reason.source.url} target="_blank" rel="noopener noreferrer" className="text-primary underline">
                    {reason.source.label}
                  </a>
                </>
              )}
            </li>
          ))}
        </ul>
        <p className="mt-8 border-t border-border pt-6">
          <Link href="/articles/cooking-wild-mushrooms" className="text-sm text-primary hover:underline">
            &larr; All recipes
          </Link>
        </p>
      </article>
    );
  }

  return (
    <article className="mx-auto max-w-3xl px-6 pt-3 pb-8 sm:py-10">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify([
            breadcrumbJsonLd([
              { name: "Articles", url: "/articles" },
              { name: "Cooking Wild Mushrooms", url: "/articles/cooking-wild-mushrooms" },
              { name: recipe.recipeName, url: `/articles/cooking-wild-mushrooms/${recipe.slug}` },
            ]),
            articleSchema({
              title: recipe.recipeName,
              description: recipe.recipeIntro.slice(0, 155),
              slug: `/articles/cooking-wild-mushrooms/${recipe.slug}`,
              author: "Varun Vaid",
              authorSlug: "varun-vaid",
            }),
          ]),
        }}
      />

      <Breadcrumb
        items={[
          { label: "Articles", href: "/articles" },
          { label: "Recipes", href: "/articles/cooking-wild-mushrooms" },
          { label: species.commonName },
        ]}
      />

      <h1 className="-mt-2 sm:mt-0 font-[family-name:var(--font-heading)] text-xl font-bold leading-snug text-foreground sm:text-3xl">
        {recipe.recipeName}
      </h1>
      <p className="mt-1 mb-3 text-sm sm:mt-2 sm:mb-5 text-muted-foreground">
        About {recipe.totalTime} &middot; Serves {recipe.servings}
      </p>

      <RecipeSafetyNote />

      {/* Intro */}
      <p className="text-base leading-relaxed text-foreground/85 mb-8">
        {recipe.recipeIntro}
      </p>

      {/* Ingredients */}
      <section className="mb-8">
        <h2 className="text-xs font-semibold uppercase tracking-wider text-primary mb-3">
          Ingredients
        </h2>
        <div className="rounded-xl border border-border bg-card p-4">
          <ul className="space-y-2">
            {recipe.ingredients.map((item, i) => (
              <li key={i} className="text-sm text-foreground/80 flex gap-2.5">
                <span className="shrink-0 mt-1 h-1.5 w-1.5 rounded-full bg-primary/40" />
                {item}
              </li>
            ))}
          </ul>
        </div>
        <p className="mt-3 text-sm leading-relaxed text-foreground/80">
          <strong>Allergens:</strong> {recipe.allergens}
        </p>
      </section>

      {/* Method */}
      <section className="mb-8">
        <h2 className="text-xs font-semibold uppercase tracking-wider text-primary mb-3">
          Method
        </h2>
        <ol className="space-y-4">
          {recipe.steps.map((step, i) => (
            <li key={i} className="flex gap-3">
              <span className="shrink-0 flex h-7 w-7 items-center justify-center rounded-full bg-primary/10 text-xs font-bold text-primary">
                {i + 1}
              </span>
              <p className="text-sm text-foreground/80 leading-relaxed pt-1">{step}</p>
            </li>
          ))}
        </ol>
      </section>

      {/* Kitchen tip */}
      <div className="rounded-xl border border-primary/15 bg-primary/5 p-4 mb-6">
        <p className="text-xs font-semibold text-primary mb-1">Kitchen tip</p>
        <p className="text-sm text-foreground/70 leading-relaxed">{recipe.kitchenTip}</p>
      </div>

      {/* What it tastes like */}
      <div className="flex gap-3 items-start rounded-xl border border-border bg-muted/30 p-4 mb-8">
        <span className="shrink-0 flex h-8 w-8 items-center justify-center rounded-full bg-amber-500/15 text-sm font-bold text-amber-400">
          T
        </span>
        <div>
          <p className="text-xs font-semibold text-foreground mb-0.5">What it tastes like</p>
          <p className="text-sm text-foreground/70 leading-relaxed">{recipe.tasteNote}</p>
        </div>
      </div>

      <p className="mb-8 text-sm leading-relaxed text-foreground/80">
        We have not tested this recipe in a kitchen, so the time is an estimate.
        {recipe.source && (
          <>
            {" "}For a similar published recipe or method, see{" "}
            <a href={recipe.source.url} target="_blank" rel="noopener noreferrer" className="text-primary underline">
              {recipe.source.label}
            </a>.
          </>
        )}
      </p>

      {/* About the mushroom, after the recipe */}
      <section className="mb-8">
        <h2 className="mb-3 font-[family-name:var(--font-heading)] text-lg font-semibold text-foreground">
          About {species.commonName}
        </h2>
        <figure>
          <img
            src={heroSrc}
            alt={`${species.commonName} (${species.scientificName})`}
            className="aspect-[3/2] w-full rounded-xl bg-black/40 object-contain"
            loading="lazy"
          />
          <figcaption className="mt-2 text-xs leading-relaxed text-muted-foreground">
            {species.scientificName}. This is not the cooked dish, and a photo cannot show that a mushroom you found is safe.
            {speciesPhoto && (
              <>
                {" "}Photo: {speciesPhoto.author} /{" "}
                <a href={speciesPhoto.sourceUrl} target="_blank" rel="noopener noreferrer" className="text-primary hover:underline">
                  source
                </a>{" "}
                ({speciesPhoto.license})
              </>
            )}
          </figcaption>
        </figure>
        <p className="mt-3 text-sm">
          <Link href={`/mushrooms/${species.slug}`} className="text-primary hover:underline">
            Read about {species.commonName} and its look-alikes &rarr;
          </Link>
        </p>
      </section>

      <div id="poison-help" className="mb-8 scroll-mt-4">
        <PoisonHelp />
      </div>

      {/* Navigation */}
      <div className="flex items-start justify-between gap-6 border-t border-border pt-6">
        <Link
          href="/articles/cooking-wild-mushrooms"
          className="shrink-0 text-sm text-primary hover:underline"
        >
          &larr; All recipes
        </Link>
        {next ? (
          <Link
            href={`/articles/cooking-wild-mushrooms/${next.slug}`}
            className="text-right text-sm text-primary hover:underline"
          >
            Next: {next.recipeName} &rarr;
          </Link>
        ) : (
          <span />
        )}
      </div>

    </article>
  );
}
