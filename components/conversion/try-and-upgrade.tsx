/**
 * End-of-page conversion block for guide pages: free scan first, then Pro.
 * Claims stay within what the app does: possible matches, never a safety verdict.
 */
export function TryAndUpgrade({ campaign }: { campaign: string }) {
  const utm = (medium: string) =>
    `utm_source=guide&utm_medium=${medium}&utm_campaign=${encodeURIComponent(campaign)}`;
  return (
    <section className="mt-10 overflow-hidden rounded-2xl border border-primary/30 bg-card">
      <div className="grid gap-0 sm:grid-cols-2">
        <div className="p-5 sm:p-6">
          <p className="text-xs font-semibold uppercase tracking-wider text-primary">Free to try</p>
          <h2 className="mt-1 font-[family-name:var(--font-heading)] text-xl font-semibold text-foreground">Know what you&apos;re looking at</h2>
          <p className="mt-2 text-sm text-foreground/80">
            Snap a few photos of your find and Orangutany Mushroom ID shows possible matches with their look-alikes,
            range maps and seasons. No account needed for your first scans.
          </p>
          <a href={`https://orangutany.com/?${utm("cta_scan")}`} className="mt-4 inline-flex min-h-[44px] items-center rounded-full bg-primary px-5 text-sm font-semibold text-background hover:bg-primary/90">
            Try a free scan
          </a>
        </div>
        <div className="border-t border-border bg-primary/5 p-5 sm:border-l sm:border-t-0 sm:p-6">
          <p className="text-xs font-semibold uppercase tracking-wider text-primary">Orangutany Mushroom ID Pro</p>
          <h2 className="mt-1 font-[family-name:var(--font-heading)] text-xl font-semibold text-foreground">Scan as much as you forage</h2>
          <ul className="mt-2 space-y-1 text-sm text-foreground/80">
            <li>✓ Scan freely all season</li>
            <li>✓ Full look-alike details on every match</li>
            <li>✓ Your scan history, saved</li>
          </ul>
          <p className="mt-3 text-sm text-foreground">
            <span className="font-semibold">Pro Monthly</span> US$7.99/month, or <span className="font-semibold">Pro Lifetime</span> US$49.99 once.
          </p>
          <a href={`https://orangutany.com/upgrade?${utm("cta_pro")}`} className="mt-4 inline-flex min-h-[44px] items-center rounded-full border border-primary px-5 text-sm font-semibold text-primary hover:bg-primary/10">
            See Pro plans
          </a>
        </div>
      </div>
      <p className="border-t border-border px-5 py-3 text-xs text-muted-foreground">
        A scan suggests possible matches. It never tells you a wild mushroom is safe to eat.
      </p>
    </section>
  );
}
