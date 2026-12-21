import { Metadata } from "next";
import Link from "next/link";

// Release candidate (Doof review) (SEO-ARTICLES-10 / 10).
const TITLE = "Someone Ate a Mushroom From the Lawn: What to Do Now";
const DESC =
  "Someone ate a lawn mushroom? When to call 911, how to reach poison help and why you should not wait for symptoms.";
const SLUG = "/articles/ate-lawn-mushroom";
const HERO = `${SLUG}/green-spored-ring.jpg`;

export const metadata: Metadata = {
  title: TITLE,
  description: DESC,
  alternates: { canonical: SLUG },
  openGraph: { title: TITLE, description: DESC, type: "article", url: SLUG, images: [{ url: HERO }] },
  twitter: { card: "summary_large_image", title: TITLE, description: DESC, images: [HERO] },
};

const DIR = SLUG;
const link = "text-primary underline-offset-2 hover:underline";
const ext = { target: "_blank", rel: "noopener noreferrer" } as const;
const h2 = "pt-4 font-[family-name:var(--font-heading)] text-2xl font-bold text-foreground";
const L = {
  "CC0": "https://creativecommons.org/publicdomain/zero/1.0/",
  "CC BY 4.0": "https://creativecommons.org/licenses/by/4.0/",
} as const;
type Lic = keyof typeof L;

/** iNaturalist photos; credit links the exact photo, its observation and the licence deed, and states the edit. */
function Photo({
  src, w, h, alt, caption, author, photo, obs, license, edit = "resized", priority, narrow,
}: {
  src: string; w: number; h: number; alt: string; caption: React.ReactNode; author: string; photo: number; obs: number;
  license: Lic; edit?: string; priority?: boolean; narrow?: boolean;
}) {
  return (
    <figure className="my-8 mx-auto" style={narrow ? { maxWidth: 460 } : undefined}>
      <img
        src={`${DIR}/${src}`} width={w} height={h} alt={alt} className="h-auto w-full rounded-xl bg-black/40"
        loading={priority ? "eager" : "lazy"} {...(priority ? { fetchPriority: "high" as const } : {})}
      />
      <figcaption className="mt-2 text-sm leading-relaxed text-muted-foreground">
        {caption}{" "}
        <span className="text-xs">
          Photo: {author} /{" "}
          <a href={`https://www.inaturalist.org/photos/${photo}`} {...ext} className={link}>iNaturalist photo {photo}</a>, from{" "}
          <a href={`https://www.inaturalist.org/observations/${obs}`} {...ext} className={link}>observation {obs}</a>{" "}
          (<a href={L[license]} {...ext} className={link}>{license}</a>; {edit})
        </span>
      </figcaption>
    </figure>
  );
}

/** Emergency guidance first (Doof #243): 911 triggers, then poison help without waiting. Sources: Ontario Poison Centre first aid; poison.org. */
function EmergencyBox({ compact = false }: { compact?: boolean }) {
  const tel = "text-primary underline-offset-2 hover:underline whitespace-nowrap font-semibold";
  return (
    <section className={`rounded-xl border border-red-800/50 bg-red-950/30 ${compact ? "p-4" : "p-5"} text-[15px] leading-relaxed text-foreground/90`}>
      <p className="font-semibold text-red-300">If someone may have eaten a wild mushroom</p>
      <p className="mt-2">
        <strong>Call <a href="tel:911" className={tel}>911</a> now</strong> if they have collapsed, have trouble breathing, have had a
        seizure or cannot be woken.
      </p>
      <p className="mt-2">
        Otherwise <strong>call a poison centre right away</strong>, even if they feel fine. Do not wait for symptoms, and do not
        stop to find the mushroom or take photos first: follow the poison centre&apos;s directions.
      </p>
      <p className="mt-2">
        Ontario Poison Centre <a href="tel:18002689017" className={tel}>1-800-268-9017</a> · US Poison Help{" "}
        <a href="tel:18002221222" className={tel}>1-800-222-1222</a>
      </p>
      <p className="mt-2 text-sm">
        In the US, Poison Control&apos;s{" "}
        <a href="https://www.poison.org/first-aid-for-poisonings" target="_blank" rel="noopener noreferrer" className="font-semibold underline">first aid steps</a>{" "}
        explain what to do while you get help.
      </p>
    </section>
  );
}

export default function AteLawnMushroomPage() {
  return (
    <article className="mx-auto max-w-3xl px-5 py-10 sm:px-6">
      <header className="mb-6">
        <p className="text-xs font-semibold uppercase tracking-wider text-primary">Safety</p>
        <h1 className="mt-2 font-[family-name:var(--font-heading)] text-3xl font-bold leading-tight text-foreground sm:text-4xl">
          {TITLE}
        </h1>
        <p className="mt-3 text-lg leading-relaxed text-foreground/85">
          Do the call first. Everything else on this page can wait.
        </p>
        <p className="mt-3 text-xs text-muted-foreground">
          By <Link href="/authors/orangutany-team" className={link}>Orangutany Team</Link> · December 2026
        </p>
      </header>

      <div className="mb-6"><EmergencyBox /></div>

      <div className="space-y-6 text-[17px] leading-relaxed text-foreground/90">
        <p>
          The Ontario Poison Centre warns that after eating a poisonous mushroom, a person may not become ill for many
          hours, and says not to wait until they feel sick to call. Feeling fine is not a sign that the mushroom was safe.
        </p>
        <p>
          Nobody can tell from a photo, from this page or from an app that a mushroom someone has eaten is harmless.
          The poison centre will ask questions and tell you what to do next.
        </p>

        <h2 className={h2}>After the call: which lawn mushrooms cause trouble?</h2>
        <p>The rest of this page is background, not a way to decide whether to call.</p>
        <p>
          The green-spored parasol (<em>Chlorophyllum molybdites</em>) is a poisonous mushroom that commonly grows in
          lawns. University of Florida Extension describes it forming full or partial fairy rings in lawns and grassy
          areas, and says it causes severe stomach upset, including vomiting and diarrhea. Not seeing this mushroom
          does not mean a lawn mushroom was safe.
        </p>

        <Photo
          priority
          src="green-spored-ring.jpg" w={1400} h={1091}
          alt="Several large white mushrooms with brown scaly centres in short lawn grass, next to a shoe for scale"
          caption={<>Green-spored parasols in a lawn fairy ring, Baton Rouge, Louisiana, June 6, 2024. The observer&apos;s shoe is for scale. Two iNaturalist identifiers agree.</>}
          author="Amber M. King" photo={391392969} obs={221029764} license="CC BY 4.0"
        />

        <p>
          Its spore print is greyish green, which University of Florida Extension calls a rare feature among
          mushrooms. A spore print takes hours and is not a safety test, so it is never a reason to delay the call.
        </p>

        <Photo
          narrow
          src="green-spore-print.jpg" w={1400} h={1226}
          alt="A round grey-green spore print on white paper, left by a mushroom cap overnight"
          caption={<>Green spore print from a green-spored parasol found in a tree lawn, Ferndale, Michigan, July 20, 2023. Three identifiers agree.</>}
          author="Henry Van T. Cotter" photo={302314581} obs={174042033} license="CC BY 4.0"
        />

        <p>
          Small brown mushrooms are common in lawns too. MushroomExpert calls the lawnmower&apos;s mushroom
          (<em>Panaeolus foenisecii</em>) one of the most common lawn mushrooms in North America. Small brown lawn
          mushrooms are hard to tell apart from a photo.
        </p>

        <Photo
          src="lawnmowers-mushroom.jpg" w={1400} h={1050}
          alt="Several small brown bell-shaped mushrooms on thin pale stems among lawn grass"
          caption={<>Lawnmower&apos;s mushrooms in a lawn, Otago, New Zealand, May 1, 2021. Three identifiers agree.</>}
          author="David Orlovich" photo={124316743} obs={75977770} license="CC BY 4.0"
        />

        <p>
          A lawn can hold more than one kind of mushroom, and some are hard to tell apart even for experts. That is
          why the poison centre, not a guess about the mushroom, should decide what happens next.
        </p>

        <section className="rounded-xl border border-primary/30 bg-primary/5 p-5">
          <p className="font-semibold text-foreground">For next time</p>
          <ul className="mt-2 list-disc space-y-1.5 pl-5 text-[15px] text-foreground/85">
            <li>Save the poison centre number in your phone now.</li>
            <li>Check the lawn before small children play on it, especially after rain.</li>
            <li>Remove mushrooms you find, wearing gloves or using a bag, and put them in the trash.</li>
          </ul>
          <p className="mt-3 text-[15px] text-foreground/85">
            More on <Link href="/articles/mushrooms-in-your-yard" className={link}>mushrooms in your yard</Link> and, if
            a pet is involved, <Link href="/articles/dog-ate-mushroom" className={link}>what to do if your dog ate a mushroom</Link>.
          </p>
        </section>

        <h2 className="pt-4 font-[family-name:var(--font-heading)] text-xl font-bold text-foreground">Sources</h2>
        <ul className="list-disc space-y-1 pl-6 text-sm text-muted-foreground">
          <li>Espinoza, L. and Smith, M. E. University of Florida IFAS Extension. <a href="https://edis.ifas.ufl.edu/publication/PP324" {...ext} className={link}>PP324: The Green-Spore Poison Parasol Mushroom, Chlorophyllum molybdites</a>, checked December 20, 2026.</li>
          <li>Ontario Poison Centre. <a href="https://www.ontariopoisoncentre.ca/for-families/common-poisons/mushrooms/" {...ext} className={link}>Mushrooms</a>, checked December 20, 2026.</li>
          <li>Poison Control (National Capital Poison Center). <a href="https://www.poison.org/first-aid-for-poisonings" {...ext} className={link}>First aid: Act fast!</a>, checked December 20, 2026.</li>
          <li>Kuo, M. MushroomExpert.com: <a href="https://www.mushroomexpert.com/chlorophyllum_molybdites.html" {...ext} className={link}>Chlorophyllum molybdites</a> and <a href="https://www.mushroomexpert.com/panaeolus_foenisecii.html" {...ext} className={link}>Panaeolus foenisecii</a>, checked December 20, 2026.</li>
        </ul>
      </div>
    </article>
  );
}
