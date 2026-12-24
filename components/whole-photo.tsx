/** Tallest a photo gets on a wide screen. Phones are narrower, so there the width decides. */
const MAX_HEIGHT = 540;

/** A photo shown whole, never cropped and never larger than the file. Its size is known up front, so the page does not move while it loads. */
export function WholePhoto({ src, alt, size: [w, h], eager = false }: { src: string; alt: string; size: [number, number]; eager?: boolean }) {
  return (
    // The limit sits on the div: globals.css sets max-width on every img.
    <div className="mx-auto" style={{ maxWidth: Math.min(w, Math.round((MAX_HEIGHT * w) / h)) }}>
      <img src={src} alt={alt} width={w} height={h} className="h-auto w-full rounded-xl" loading={eager ? "eager" : "lazy"} />
    </div>
  );
}
