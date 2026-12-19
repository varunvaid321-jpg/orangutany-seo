import type { SpeciesRecord } from "@/lib/types";

type Edibility = SpeciesRecord["edibility"] | undefined;

const MARK: Record<string, { icon: string; label: string; cls: string }> = {
  edible: { icon: "✓", label: "Edible", cls: "bg-green-600 text-white" },
  "edible-with-caution": { icon: "!", label: "Edible with caution", cls: "bg-amber-500 text-black" },
  inedible: { icon: "–", label: "Not edible", cls: "bg-zinc-600 text-white" },
  toxic: { icon: "⚠", label: "Toxic: poisonous", cls: "bg-red-600 text-white" },
  deadly: { icon: "⚠", label: "Deadly: poisonous", cls: "bg-red-700 text-white" },
};

/**
 * Tick / cross overlay for comparison photos. Edibility comes only from our
 * species records; a look-alike we have not rated says so instead of guessing.
 */
export function SafetyMark({ edibility, className = "" }: { edibility: Edibility; className?: string }) {
  const m = edibility ? MARK[edibility] : { icon: "?", label: "Not rated in our guide", cls: "bg-zinc-800/90 text-white" };
  return (
    <span
      className={`pointer-events-none absolute left-2 top-2 inline-flex items-center gap-1.5 rounded-full px-2 py-1 text-xs font-bold shadow ${m.cls} ${className}`}
      aria-label={m.label}
    >
      <span aria-hidden="true" className="text-sm leading-none">{m.icon}</span>
      {m.label}
    </span>
  );
}

/** A comparison photo with its tick/cross mark. */
export function MarkedPhoto({ src, alt, edibility, className = "" }: { src?: string; alt: string; edibility: Edibility; className?: string }) {
  return (
    <div className={`relative overflow-hidden bg-[#1a1a1a] ${className}`}>
      {src ? (
        <img src={src} alt={alt} className="h-full w-full object-cover" loading="lazy" />
      ) : (
        <div className="flex h-full min-h-[8rem] w-full items-center justify-center p-3 text-center text-xs text-muted-foreground">
          No verified photo yet
        </div>
      )}
      <SafetyMark edibility={edibility} />
    </div>
  );
}

/** Shown directly above every photo comparison. */
export function ComparisonDisclaimer({ className = "" }: { className?: string }) {
  return (
    <p className={`mb-3 rounded-lg border border-red-900/50 bg-red-950/30 px-3 py-2 text-xs font-medium text-foreground/90 ${className}`}>
      <span aria-hidden="true">⚠ </span>Reference photos only. Do not use this comparison to decide whether to eat a wild mushroom.
    </p>
  );
}
