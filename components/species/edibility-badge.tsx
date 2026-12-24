const styles: Record<string, { bg: string; text: string; label: string }> = {
  edible: { bg: "bg-green-900/50", text: "text-green-300", label: "Edible" },
  "edible-with-caution": { bg: "bg-yellow-900/50", text: "text-yellow-300", label: "Edible with Caution" },
  inedible: { bg: "bg-gray-800/50", text: "text-gray-300", label: "Inedible" },
  toxic: { bg: "bg-orange-900/50", text: "text-orange-300", label: "Toxic" },
  deadly: { bg: "bg-red-900/50", text: "text-red-300", label: "Deadly" },
  psychoactive: { bg: "bg-purple-900/50", text: "text-purple-300", label: "Psychoactive" },
};

export function EdibilityBadge({ edibility, psychoactive, lookalikeWarning, compact }: { edibility: string; psychoactive?: boolean; lookalikeWarning?: string; /** Smaller on phones, for two cards side by side */ compact?: boolean }) {
  const s = lookalikeWarning ? { bg: "bg-amber-500", text: "text-black", label: "Deadly look-alike" } : styles[edibility] ?? { bg: "bg-gray-800/50", text: "text-gray-300", label: "Edibility Unknown" };
  const p = psychoactive ? styles.psychoactive : null;
  const size = compact ? "px-2 text-xs sm:px-3 sm:text-sm" : "px-3 text-sm";
  return (
    <span className="inline-flex flex-wrap items-center gap-2">
      <span className={`inline-flex items-center gap-1.5 rounded-full ${size} py-1 font-medium ${s.bg} ${s.text}`}>
        <span className="inline-block h-2 w-2 shrink-0 rounded-full bg-current" />
        {s.label}
      </span>
      {p && (
        <span className={`inline-flex items-center gap-1.5 rounded-full ${size} py-1 font-medium ${p.bg} ${p.text}`}>
          <span className="inline-block h-2 w-2 shrink-0 rounded-full bg-current" />
          {p.label}
        </span>
      )}
    </span>
  );
}
