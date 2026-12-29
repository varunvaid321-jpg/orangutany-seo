/** Wording approved by the owner. Change it here only. */
const PSYCHOACTIVE_LINE = "Psychoactive. Not safe to eat: deadly look-alikes.";

/** The whole warning for a psychoactive species with deadly look-alikes. It replaces the short labels, so each place says it once. */
export function fullWarning(s: { edibility: string; deadlyLookalikes?: boolean }): string | undefined {
  if (!s.deadlyLookalikes) return undefined;
  if (s.edibility === "psychoactive") return PSYCHOACTIVE_LINE;
  return `${s.edibility === "deadly" ? "Deadly" : "Toxic"}: poisonous. ${PSYCHOACTIVE_LINE}`;
}

/** The whole warning for a species: under its photos, and wherever its text is shared without its label. */
export function shareWarning(s: { edibility: string; deadlyLookalikes?: boolean; cautionLine?: string }): string | undefined {
  return fullWarning(s) ?? (s.cautionLine ? `Edible with caution: ${s.cautionLine}.` : undefined);
}

const styles: Record<string, { bg: string; text: string; label: string }> = {
  edible: { bg: "bg-green-900/50", text: "text-green-300", label: "Edible" },
  "edible-with-caution": { bg: "bg-yellow-900/50", text: "text-yellow-300", label: "Edible with Caution" },
  inedible: { bg: "bg-gray-800/50", text: "text-gray-300", label: "Inedible" },
  unknown: { bg: "bg-yellow-900/50", text: "text-yellow-300", label: "Edibility unknown" },
  toxic: { bg: "bg-orange-900/50", text: "text-orange-300", label: "Toxic" },
  deadly: { bg: "bg-red-900/50", text: "text-red-300", label: "Deadly" },
  psychoactive: { bg: "bg-purple-900/50", text: "text-purple-300", label: "Psychoactive" },
};

export function EdibilityBadge({ edibility, psychoactive, lookalikeWarning, deadlyLookalikes, cautionLine }: { edibility: string; psychoactive?: boolean; lookalikeWarning?: string; deadlyLookalikes?: boolean; cautionLine?: string }) {
  const warning = shareWarning({ edibility, deadlyLookalikes, cautionLine });
  if (warning) {
    const w = styles[edibility];
    return <span className={`inline-block max-w-full rounded-2xl px-[10px] py-1.5 text-sm font-semibold break-words ${w.bg} ${w.text}`}>{warning}</span>;
  }
  const s = lookalikeWarning ? { bg: "bg-amber-500", text: "text-black", label: "Deadly look-alike" } : styles[edibility] ?? { bg: "bg-gray-800/50", text: "text-gray-300", label: "Edibility Unknown" };
  const p = psychoactive && edibility !== "psychoactive" ? styles.psychoactive : null;
  return (
    <span className="inline-flex flex-wrap items-center gap-2 [overflow-wrap:anywhere]">
      <span className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-sm font-medium ${s.bg} ${s.text}`}>
        <span className="inline-block h-2 w-2 rounded-full bg-current" />
        {s.label}
      </span>
      {p && (
        <span className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-sm font-medium ${p.bg} ${p.text}`}>
          <span className="inline-block h-2 w-2 rounded-full bg-current" />
          {p.label}
        </span>
      )}
    </span>
  );
}
