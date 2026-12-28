import { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { allSpecies } from "@/data/species";
import { articleSchema } from "@/lib/schema";
import { Breadcrumb, breadcrumbJsonLd } from "@/components/shared/breadcrumb";
import { RecipeFigure, recipePhotoSrc } from "@/components/shared/recipe-photo";
import { ACTIVE_RECIPES, RECIPES, getRecipeBySlug } from "@/data/recipes";

/** "CC BY-SA 2.0" becomes the address of that licence. Pexels and public domain need none. */
const licenceUrl = (licence: string) => {
  const cc = licence.match(/^CC (BY(?:-SA)?) (\d\.\d)$/);
  return cc ? `https://creativecommons.org/licenses/${cc[1].toLowerCase()}/${cc[2]}/` : undefined;
};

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
      ...(recipe.photos?.dish && { images: [recipePhotoSrc(recipe.photos.dish)] }),
    },
  };
}

export default async function RecipePage({ params }: { params: Promise<{ recipe: string }> }) {
  const { recipe: recipeSlug } = await params;
  const recipe = getRecipeBySlug(recipeSlug);
  if (!recipe) notFound();

  const species = allSpecies.find((s) => s.slug === recipe.speciesSlug);
  if (!species) notFound();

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

  const { ingredient, cooking = [], dish } = recipe.photos ?? {};
  const credits = [ingredient, ...cooking, dish].filter((photo) => photo !== undefined);
  const url = `/articles/cooking-wild-mushrooms/${recipe.slug}`;

  return (
    <article className="mx-auto max-w-3xl px-6 pt-3 pb-8 sm:py-10">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify([
            breadcrumbJsonLd([
              { name: "Articles", url: "/articles" },
              { name: "Wild Mushroom Recipes", url: "/articles/cooking-wild-mushrooms" },
              { name: recipe.recipeName, url },
            ]),
            dish
              ? {
                  "@context": "https://schema.org",
                  "@type": "Recipe",
                  name: recipe.recipeName,
                  description: recipe.recipeIntro,
                  image: `https://guide.orangutany.com${recipePhotoSrc(dish)}`,
                  author: { "@type": "Organization", name: "Orangutany", url: "https://orangutany.com" },
                  totalTime: `PT${recipe.minutes}M`,
                  recipeYield: `${recipe.servings} servings`,
                  recipeIngredient: recipe.ingredients,
                  recipeInstructions: recipe.steps.map((text, i) => ({ "@type": "HowToStep", position: i + 1, text })),
                  keywords: `${recipe.recipeName}, ${species.commonName} recipe`,
                }
              : articleSchema({
                  title: recipe.recipeName,
                  description: recipe.recipeIntro.slice(0, 155),
                  slug: url,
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

      <h1 className="-mt-2 sm:mt-0 font-[family-name:var(--font-heading)] text-2xl font-bold leading-snug text-foreground sm:text-3xl">
        {recipe.recipeName}
      </h1>
      <p className="mt-1 mb-4 text-sm text-muted-foreground sm:mt-2 sm:text-base">
        About {recipe.totalTime} &middot; Serves {recipe.servings}
      </p>

      {ingredient && <RecipeFigure photo={ingredient} first />}

      <p className="mt-5 text-base leading-relaxed text-foreground/90 sm:text-lg">{recipe.recipeIntro}</p>

      <section className="mt-8">
        <h2 className="mb-4 font-[family-name:var(--font-heading)] text-xl font-semibold text-foreground">Ingredients</h2>
        <ul className="space-y-2.5">
          {recipe.ingredients.map((item) => (
            <li key={item} className="flex gap-3 text-base leading-snug text-foreground/90">
              <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-primary" />
              {item}
            </li>
          ))}
        </ul>
      </section>

      <section className="mt-10">
        <h2 className="mb-4 font-[family-name:var(--font-heading)] text-xl font-semibold text-foreground">Method</h2>
        <ol className="space-y-5">
          {recipe.steps.map((step, i) => (
            <li key={step} className="flex gap-3">
              <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-primary/15 text-sm font-bold text-primary">
                {i + 1}
              </span>
              <div className="min-w-0 flex-1">
                <p className="pt-0.5 text-base leading-relaxed text-foreground/90">{step}</p>
                {cooking
                  .filter((photo) => photo.step === i + 1)
                  .map((photo) => (
                    <div key={photo.file} className="mt-4">
                      <RecipeFigure photo={photo} />
                    </div>
                  ))}
              </div>
            </li>
          ))}
        </ol>
        {dish && (
          <div className="mt-8">
            <RecipeFigure photo={dish} />
          </div>
        )}
      </section>

      <p className="mt-8 rounded-xl border border-primary/20 bg-primary/5 p-4 text-base leading-relaxed text-foreground/90">
        <strong className="text-primary">Tip:</strong> {recipe.kitchenTip}
      </p>

      <p className="mt-8 text-xs leading-relaxed text-muted-foreground">
        {recipe.source && (
          <>
            Similar recipe:{" "}
            <a href={recipe.source.url} target="_blank" rel="noopener noreferrer" className="underline">
              {recipe.source.label}
            </a>
            .{" "}
          </>
        )}
        {credits.length > 0 && (
          <>
            Photos:{" "}
            {credits.map((photo, i) => (
              <span key={photo.file}>
                {i > 0 && ", "}
                <a href={photo.url} target="_blank" rel="noopener noreferrer" className="underline">
                  {photo.by}
                </a>{" "}
                ({licenceUrl(photo.licence) ? <a href={licenceUrl(photo.licence)} target="_blank" rel="noopener noreferrer" className="underline">{photo.licence}</a> : photo.licence})
              </span>
            ))}
            .
          </>
        )}
      </p>

      <div className="mt-6 flex items-start justify-between gap-6 border-t border-border pt-6">
        <Link href="/articles/cooking-wild-mushrooms" className="shrink-0 text-sm text-primary hover:underline">
          &larr; All recipes
        </Link>
        {next ? (
          <Link href={`/articles/cooking-wild-mushrooms/${next.slug}`} className="min-w-0 text-right text-sm text-primary hover:underline">
            Next: {next.recipeName}&nbsp;&rarr;
          </Link>
        ) : (
          <span />
        )}
      </div>
    </article>
  );
}
