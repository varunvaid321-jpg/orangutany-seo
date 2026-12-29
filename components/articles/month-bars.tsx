import { MONTH_NAMES } from "@/lib/season-pages";

/** Twelve bars, one per month. The number stands beside each bar, so nothing depends on colour or length alone. */
export function MonthBars({ counts, label }: { counts: number[]; label: string }) {
  const max = Math.max(...counts);
  return (
    <table className="w-full text-sm">
      <caption className="pb-2 text-left text-sm text-muted-foreground">{label}</caption>
      <thead className="sr-only"><tr><th>Month</th><th>Sightings</th></tr></thead>
      <tbody>
        {counts.map((n, i) => (
          <tr key={MONTH_NAMES[i]}>
            <th scope="row" className="w-10 py-1 text-left font-normal text-foreground/80">{MONTH_NAMES[i]}</th>
            <td className="py-1">
              <div className="flex items-center gap-2">
                <div className="flex-1"><div aria-hidden className="h-3 rounded bg-primary/70" style={{ width: `${Math.max(1, Math.round((n / max) * 100))}%` }} /></div>
                <span className="w-14 text-right tabular-nums text-foreground/80">{n.toLocaleString("en")}</span>
              </div>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}
