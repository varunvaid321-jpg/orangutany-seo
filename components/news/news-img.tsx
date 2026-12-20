import sizes from "./image-sizes.json";

type Entry = { w: number; h: number; variants: number[] };
const SIZES = sizes as Record<string, Entry>;

/** News photo with reserved space (width/height), phone-size copies and no upscaling. */
export function NewsImg({ src, alt, className, priority = false, sizes: sizesAttr }:
  { src: string; alt: string; className?: string; priority?: boolean; sizes?: string }) {
  const e = SIZES[src];
  const srcSet = e && e.variants.length
    ? [...e.variants.map((v) => `${src.replace(/\.jpe?g$/i, `-${v}w.jpg`)} ${v}w`), `${src} ${e.w}w`].join(", ")
    : undefined;
  return (
    <img src={src} alt={alt} className={className} width={e?.w} height={e?.h}
      srcSet={srcSet} sizes={srcSet ? (sizesAttr ?? "(max-width: 768px) 92vw, 720px") : undefined}
      loading={priority ? "eager" : "lazy"} decoding="async"
      {...(priority ? { fetchPriority: "high" as const } : {})} />
  );
}
