const tel = "whitespace-nowrap font-semibold underline";

/** Short safety note at the top of the recipe pages, with numbers to tap. The full poison box sits lower down at #poison-help. */
export function RecipeSafetyNote() {
  return (
    <div className="mb-6 rounded-lg border border-amber-500/20 bg-amber-500/5 p-3 text-sm leading-relaxed text-foreground/90">
      <p>
        <strong className="text-amber-300">Use mushrooms sold as food by a shop or market.</strong> Never use
        this guide, a photo or a scan to decide that a mushroom you found is safe to eat. Cooking does not make a poisonous one safe.
      </p>
      <p className="mt-1">
        <strong>Someone may have eaten a wild mushroom?</strong> If they collapse, have a seizure or cannot breathe well, call{" "}
        <a href="tel:911" className={tel}>911</a> (US/Canada). If not, call a poison centre now, even if they feel fine: US{" "}
        <a href="tel:+18002221222" className={tel}>1-800-222-1222</a>, Canada{" "}
        <a href="tel:+18447647669" className={tel}>1-844-764-7669</a>, Quebec{" "}
        <a href="tel:+18004635060" className={tel}>1-800-463-5060</a>. <a href="#poison-help" className="whitespace-nowrap underline">More help</a>
      </p>
    </div>
  );
}
