/** Scan entry point on guide pages. Keeps people on Orangutany's own web scanner. */
export function ScanLink({ campaign, compact = false }: { campaign: string; compact?: boolean }) {
  const href = `https://orangutany.com/?utm_source=guide&utm_medium=scan_link&utm_campaign=${encodeURIComponent(campaign)}`;
  if (compact) {
    return (
      <a href={href} className="inline-flex min-h-[44px] items-center rounded-full bg-primary px-4 text-sm font-semibold text-background hover:bg-primary/90">
        Scan a photo
      </a>
    );
  }
  return (
    <section className="rounded-xl border border-border bg-card p-4">
      <h2 className="font-[family-name:var(--font-heading)] text-base font-semibold text-foreground">Found one? Scan a photo</h2>
      <p className="mt-1 text-sm text-foreground/75">
        Upload a photo to see possible matches, then compare them with the look-alikes on this page.
        A scan suggests possible matches only. It never confirms that a mushroom is safe to eat.
      </p>
      <a href={href} className="mt-3 inline-flex min-h-[44px] items-center rounded-full bg-primary px-5 text-sm font-semibold text-background hover:bg-primary/90">
        Scan a photo
      </a>
    </section>
  );
}
