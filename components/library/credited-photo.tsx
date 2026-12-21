import { getSpeciesBySlug } from "@/data/species";
import { SafetyMark } from "@/components/species/safety-mark";

/** A species photo with its edibility mark and per-photo credit, straight from the species record. */
export function CreditedPhoto({ slug, file, caption, mark = true }: { slug: string; file?: string; caption?: string; mark?: boolean }) {
  const s = getSpeciesBySlug(slug);
  if (!s) return null;
  const img = (file ? s.images.find((i) => i.filename === file) : undefined) ?? s.images[0];
  if (!img) return null;
  return (
    <figure className="min-w-0">
      <div className="relative overflow-hidden rounded-xl border border-border/40">
        <img src={`/images/species/${s.slug}/${img.filename}`} alt={img.alt} className="aspect-[4/3] w-full object-contain bg-black/40" loading="lazy" />
        {mark && <SafetyMark edibility={s.lookalikeWarning ? "edible-with-caution" : s.edibility} label={s.lookalikeWarning ? "Deadly look-alike" : undefined} />}
      </div>
      <figcaption className="mt-1.5 text-xs text-muted-foreground">
        {caption && <span className="block text-sm text-foreground/85">{caption}</span>}
        Photo: {img.author} · {img.licenseUrl ? <a href={img.licenseUrl} className="underline" target="_blank" rel="noopener noreferrer">{img.license}</a> : img.license}
        {img.sourceUrl && <> · <a href={img.sourceUrl} className="underline" target="_blank" rel="noopener noreferrer">source</a></>}
      </figcaption>
    </figure>
  );
}
