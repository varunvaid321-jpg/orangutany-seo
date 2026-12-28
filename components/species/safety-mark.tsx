import type { SpeciesRecord } from "@/lib/types";
import { PSYCHOACTIVE_LINE } from "./edibility-badge";

type Edibility = SpeciesRecord["edibility"] | undefined;

const MARK: Record<string, { icon: string; label: string; cls: string }> = {
  // No tick for edible: a label is never an eating verdict.
  edible: { icon: "", label: "Edible species", cls: "bg-zinc-800 text-foreground/85" },
  "edible-with-caution": { icon: "!", label: "Edible with caution", cls: "bg-amber-500 text-black" },
  inedible: { icon: "", label: "Not edible", cls: "bg-zinc-700 text-white" },
  psychoactive: { icon: "!", label: "Psychoactive: not safe to eat", cls: "bg-purple-800 text-white" },
  toxic: { icon: "⚠", label: "Toxic: poisonous", cls: "bg-red-600 text-white" },
  deadly: { icon: "⚠", label: "Deadly: poisonous", cls: "bg-red-700 text-white" },
};

/** The label for one species record. A danger label is kept, and "psychoactive" is added to it. */
export function markFor(s?: SpeciesRecord): { edibility: Edibility; label?: string } {
  if (!s) return { edibility: undefined };
  if (s.lookalikeWarning) return { edibility: "edible-with-caution", label: "Deadly look-alike" };
  if (s.edibility === "psychoactive") return { edibility: s.edibility, label: s.deadlyLookalikes ? PSYCHOACTIVE_LINE : undefined };
  if (s.deadlyLookalikes) return { edibility: s.edibility, label: `${MARK[s.edibility].label}. ${PSYCHOACTIVE_LINE}` };
  return { edibility: s.edibility, label: s.psychoactive ? `${MARK[s.edibility].label}, psychoactive` : undefined };
}

/**
 * Edibility label shown BELOW a photo (never over it), so the whole mushroom
 * stays visible. Comes only from our species records; a look-alike we have not
 * rated shows no label at all rather than a guess.
 */
export function SafetyMark({ edibility, label, className = "" }: { edibility: Edibility; label?: string; className?: string }) {
  const m = edibility ? MARK[edibility] : undefined;
  if (!m) return null;
  return (
    <p className={`m-0 flex items-center gap-1.5 px-2.5 py-1 text-xs font-semibold ${m.cls} ${className}`}>
      {m.icon && <span aria-hidden="true" className="text-sm leading-none">{m.icon}</span>}
      {label ?? m.label}
    </p>
  );
}

/** A comparison photo (full frame) with its label underneath. */
export function MarkedPhoto({ src, alt, edibility, label, className = "" }: { src?: string; alt: string; edibility: Edibility; label?: string; className?: string }) {
  return (
    <div className="overflow-hidden bg-[#1a1a1a]">
      <div className={`relative ${className}`}>
        {src ? (
          <img src={src} alt={alt} className="h-full w-full object-contain bg-black/40" loading="lazy" />
        ) : (
          <div className="flex h-full min-h-[8rem] w-full items-center justify-center p-3 text-center text-xs text-muted-foreground">
            No verified photo yet
          </div>
        )}
      </div>
      <SafetyMark edibility={edibility} label={label} />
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
