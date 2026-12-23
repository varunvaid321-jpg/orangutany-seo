import { Metadata } from "next";
import Link from "next/link";
import { articleSchema } from "@/lib/schema";
import { Breadcrumb, breadcrumbJsonLd } from "@/components/shared/breadcrumb";
import { RecipeCard } from "@/components/shared/recipe-photo";
import { ACTIVE_RECIPES } from "@/data/recipes";

const slug = "/articles/cooking-wild-mushrooms";
const title = "Wild Mushroom Recipes";
const description =
  "Chanterelle risotto, porcini pappardelle, a lion's mane sandwich, roasted maitake and more. Every recipe has photos, ingredients and simple steps.";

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
              { name: "Wild Mushroom Recipes", url: slug },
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
          { label: "Recipes" },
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

      <p className="mb-6 text-base leading-relaxed text-foreground/90 sm:text-lg">
        One dish for each mushroom, from a golden chanterelle risotto to crisp oyster mushroom katsu.
      </p>

      <div className="gap-5 sm:columns-2">
        {ACTIVE_RECIPES.map((recipe) => (
          <RecipeCard key={recipe.slug} recipe={recipe} className="mb-5 break-inside-avoid" />
        ))}
      </div>
    </article>
  );
}
