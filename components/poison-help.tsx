const link = "underline whitespace-nowrap";

/** One compact box: what to do if someone may have eaten a poisonous mushroom. */
export function PoisonHelp({ australia = false, className = "mt-3" }: { australia?: boolean; className?: string }) {
  return (
    <div className={`${className} rounded-xl border border-border bg-card p-3 text-sm leading-relaxed text-foreground/90`}>
      <p>
        <strong>If someone may have eaten a poisonous or unknown mushroom, call a poison centre right away.</strong>{" "}
        Do not wait for symptoms or scan the mushroom first.
      </p>
      {australia && (
        <p className="mt-1">
          Australia: <a href="tel:131126" className={link}>13 11 26</a>. If they are unwell, call <a href="tel:000" className={link}>000</a>.
        </p>
      )}
      <p className="mt-1">
        US: <a href="tel:+18002221222" className={link}>1-800-222-1222</a>. Canada: <a href="tel:+18447647669" className={link}>1-844-764-7669</a> (Quebec: <a href="tel:+18004635060" className={link}>1-800-463-5060</a>).
        In the US or Canada, call <a href="tel:911" className={link}>911</a> if the person collapses, has a seizure, has trouble breathing or cannot be woken.
      </p>
      <p className="mt-1">
        {australia ? "Anywhere else" : "Outside the US and Canada"}, call your local poison centre or emergency number.
      </p>
      <p className="mt-1 text-xs text-muted-foreground">
        Sources: <a href="https://www.poison.org/articles/wild-mushroom-warning" target="_blank" rel="noopener noreferrer" className={link}>Poison Control</a> and its <a href="https://www.poison.org/first-aid-for-poisonings" target="_blank" rel="noopener noreferrer" className={link}>first aid steps</a>, <a href="https://www.canada.ca/en/health-canada/news/2023/03/canada-launches-new-toll-free-1-844-poison-x-number-for-poison-centres.html" target="_blank" rel="noopener noreferrer" className={link}>Health Canada</a>{australia && (
          <>, <a href="https://www.health.vic.gov.au/health-advisories/poisonous-mushrooms-growing-in-victoria" target="_blank" rel="noopener noreferrer" className={link}>Victoria Department of Health</a></>
        )}.
      </p>
    </div>
  );
}
