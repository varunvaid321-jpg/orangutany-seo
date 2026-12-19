// Ad slot placeholder for news articles. Switched OFF: renders nothing until Varun approves ads.
// Placement rule: never next to the species card, safety boxes or look-alike photos.
export const ADS_ENABLED = false;

export function AdSlot({ id }: { id: string }) {
  if (!ADS_ENABLED) return null;
  return <div data-ad-slot={id} className="my-10 min-h-[250px] rounded-xl border border-dashed border-border/40" aria-hidden="true" />;
}
