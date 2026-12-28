import type { SpeciesImage } from "@/lib/types";

const ORDER = ["full", "cap", "underside", "stem", "cut", "habitat"] as const;
const LABEL: Record<(typeof ORDER)[number], string> = {
  full: "Full specimen",
  cap: "Cap",
  underside: "Underside",
  stem: "Stem and base",
  cut: "Cut open",
  habitat: "Habitat",
};

/**
 * Verified field views. Only photos a person has tagged with a `view` appear here;
 * a view with no verified photo is left out rather than filled with a stand-in.
 */
export function FieldViews({ images, slug }: { images: SpeciesImage[]; slug: string }) {
  const views = ORDER.map((v) => ({ v, img: images.find((i) => i.view === v) })).filter((x) => x.img);
  if (views.length === 0) return null;
  const missing = ORDER.filter((v) => v !== "cut" && !views.some((x) => x.v === v));
  return (
    <section aria-labelledby="field-views">
      <h2 id="field-views" className="mb-3 font-[family-name:var(--font-heading)] text-lg font-semibold text-foreground">
        Field views
      </h2>
      <div className="grid gap-4 sm:grid-cols-2">
        {views.map(({ v, img }) => (
          <figure key={v} className="overflow-hidden rounded-lg border border-border bg-card">
            <img
              src={`/images/species/${slug}/${img!.filename}`}
              alt={`${LABEL[v]}: ${img!.alt}`}
              className="aspect-[4/3] w-full bg-[#1a1a1a] object-contain"
              loading="lazy"
            />
            <figcaption className="space-y-1 p-3">
              <p className="text-sm font-semibold text-foreground">{LABEL[v]}</p>
              {img!.note && <p className="text-sm leading-relaxed text-foreground/80">{img!.note}</p>}
              {img!.compare && (
                <p className="text-sm">
                  <a href={img!.compare.href} className="text-primary underline hover:no-underline">{img!.compare.label}</a>
                </p>
              )}
              <p className="text-xs text-muted-foreground">
                Photo: {img!.author} &middot;{" "}
                {img!.licenseUrl ? (
                  <a href={img!.licenseUrl} target="_blank" rel="noopener noreferrer" className="text-primary hover:underline">
                    {img!.license}
                  </a>
                ) : (
                  img!.license
                )}{" "}
                &middot;{" "}
                <a href={img!.sourceUrl} target="_blank" rel="noopener noreferrer" className="text-primary hover:underline">
                  {img!.source}
                </a>
              </p>
            </figcaption>
          </figure>
        ))}
      </div>
      {missing.length > 0 && (
        <p className="mt-2 text-xs text-muted-foreground">
          No verified photo yet for: {missing.map((m) => LABEL[m].toLowerCase()).join(", ")}.
        </p>
      )}
    </section>
  );
}
