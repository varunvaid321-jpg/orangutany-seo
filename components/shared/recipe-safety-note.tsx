/** Short safety note at the top of the recipe pages. The full poison box sits lower down at #poison-help. */
export function RecipeSafetyNote() {
  return (
    <div className="mb-6 rounded-lg border border-amber-500/20 bg-amber-500/5 p-3 text-sm leading-relaxed text-foreground/90">
      <p>
        <strong className="text-amber-300">Use mushrooms sold as food by a shop or market.</strong> Never use
        this guide, a photo or a scan to decide that a mushroom you found is safe to eat. Cooking does not make a poisonous mushroom safe.
      </p>
      <p className="mt-1">
        Someone may have eaten a poisonous or unknown mushroom?{" "}
        <a href="#poison-help" className="underline">Call a poison centre right away</a>.
      </p>
    </div>
  );
}
