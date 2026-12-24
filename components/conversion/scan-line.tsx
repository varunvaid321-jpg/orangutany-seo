/** One quiet line that offers the web scanner inside a guide. Not for poisoning or emergency pages. */
export function ScanLine({ campaign, children }: { campaign: string; children: string }) {
  return (
    <p className="mt-4 text-base leading-relaxed text-foreground/80">
      {children}{" "}
      <a
        href={`https://orangutany.com/?utm_source=guide&utm_medium=scan_line&utm_campaign=${encodeURIComponent(campaign)}`}
        className="font-semibold text-primary underline hover:text-primary/80"
      >
        See possible matches for your photo
      </a>
      . A scan never shows that a mushroom is safe to eat.
    </p>
  );
}
