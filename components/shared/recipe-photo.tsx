import Link from "next/link";
import type { RecipeEntry, RecipePhoto } from "@/data/recipes";

const folder = "/articles/cooking-wild-mushrooms/";

export const recipePhotoSrc = (photo: RecipePhoto) => folder + photo.file;

/** A recipe photo, always whole. Tall photos stay narrow enough to fit on one screen. */
export function RecipeFigure({ photo, first }: { photo: RecipePhoto; first?: boolean }) {
  return (
    <figure className={photo.height > photo.width ? "mx-auto max-w-[27rem]" : undefined}>
      <img
        src={recipePhotoSrc(photo)}
        width={photo.width}
        height={photo.height}
        alt={photo.alt}
        className="h-auto w-full rounded-xl"
        loading={first ? "eager" : "lazy"}
        fetchPriority={first ? "high" : undefined}
      />
      {photo.caption && <figcaption className="mt-2 text-sm text-muted-foreground">{photo.caption}</figcaption>}
    </figure>
  );
}

/** Finished plate on top, whole, in a frame that is the same on every card. Name and time underneath. */
export function RecipeCard({ recipe, heading: Heading = "h2", small, className = "" }: { recipe: RecipeEntry; heading?: "h2" | "h3"; small?: boolean; className?: string }) {
  const photo = recipe.photos?.dish;
  return (
    <Link
      href={`/articles/cooking-wild-mushrooms/${recipe.slug}`}
      className={`flex flex-col overflow-hidden rounded-xl border border-border bg-card transition hover:border-primary/50 ${className}`}
    >
      {photo && (
        <img src={recipePhotoSrc(photo)} width={photo.width} height={photo.height} alt={photo.alt} className="aspect-[4/3] w-full bg-black/30 object-contain" loading="lazy" />
      )}
      <div className={small ? "p-3" : "p-4"}>
        <Heading className={`${small ? "text-sm" : "text-base"} font-bold leading-snug text-foreground`}>{recipe.recipeName}</Heading>
        <p className={`mt-1 ${small ? "text-xs" : "text-sm"} text-muted-foreground`}>
          About {recipe.totalTime} &middot; Serves {recipe.servings}
        </p>
      </div>
    </Link>
  );
}
