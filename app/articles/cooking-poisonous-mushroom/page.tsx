import { Metadata } from "next";
import Link from "next/link";

// Release candidate (Doof review) (SEO-ARTICLES-10 / 09).
const TITLE = "Does Cooking Make a Poisonous Mushroom Safe?";
const DESC =
  "No. Cooking does not make an unidentified wild mushroom safe. What poison centres say, and what to do if someone already ate a cooked wild mushroom.";
const SLUG = "/articles/cooking-poisonous-mushroom";
const HERO = `${SLUG}/death-cap.jpg`;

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
    </section>
  );
}

export default function CookingPoisonousMushroomPage() {
  return (
    <article className="mx-auto max-w-3xl px-5 py-10 sm:px-6">
      <header className="mb-6">
        <p className="text-xs font-semibold uppercase tracking-wider text-primary">Safety</p>
        <h1 className="mt-2 font-[family-name:var(--font-heading)] text-3xl font-bold leading-tight text-foreground sm:text-4xl">
          {TITLE}
        </h1>
        <p className="mt-3 text-lg leading-relaxed text-foreground/85">
          Cooking does not make an unidentified wild mushroom safe.
        </p>
        <p className="mt-3 text-xs text-muted-foreground">
          By <Link href="/authors/orangutany-team" className={link}>Orangutany Team</Link> · December 2026
        </p>
      </header>

      <div className="mb-6"><EmergencyBox /></div>

      <div className="space-y-6 text-[17px] leading-relaxed text-foreground/90">
        <p>
          Both poison centres we rely on say the same thing in plain words. The Ontario Poison Centre:
          &quot;Cooking outdoor mushrooms does NOT make them safe to eat.&quot; US Poison Control:
          &quot;Cooking doesn&apos;t make a poisonous mushroom safe.&quot;
        </p>

        <Photo
          narrow
          src="death-cap.jpg" w={1147} h={1400}
          alt="A pale greenish-white death cap mushroom with a white stem and a sac at the base, standing among fallen leaves"
          caption={<>A death cap (<em>Amanita phalloides</em>), one of the deadliest mushrooms, Van Cortlandt Park, New York, October 25, 2020. Five iNaturalist identifiers agree.</>}
          author="Sigrid Jakob" photo={101979122} obs={63534337} license="CC0"
        />

        <h2 className={h2}>Why &quot;I cooked it&quot; is not a safety check</h2>
        <p>
          US Poison Control warns that symptoms from eating poisonous mushrooms can be delayed for many hours, and
          that people can also be poisoned by breathing in the cooking fumes from some poisonous mushrooms. Feeling
          fine after a cooked meal does not mean the mushroom was safe.
        </p>
        <p>
          US Poison Control puts it simply: it is never safe to eat a wild mushroom unless a mushroom identification expert
          says so. Look-alikes can fool people, and knowledge from one region does not carry over to another.
        </p>

        <h2 className={h2}>If someone already ate a cooked wild mushroom</h2>
        <p>
          Call <a href="tel:911" className={tel}>911</a> first if they have collapsed, have trouble breathing, have had a
          seizure or cannot be woken. Otherwise call a poison centre right away, even if they feel well: Ontario{" "}
          <a href="tel:18002689017" className={tel}>1-800-268-9017</a>, US <a href="tel:18002221222" className={tel}>1-800-222-1222</a>.
          The Ontario Poison Centre says not to wait until the person feels sick. Do not delay the call to look for the
          mushroom. Poison Control&apos;s <a href="https://www.poison.org/first-aid-for-poisonings" {...ext} className={link}>first aid steps</a>{" "}
          explain what to do while you get help.
        </p>

        <section className="rounded-xl border border-primary/30 bg-primary/5 p-5">
          <p className="font-semibold text-foreground">Orangutany is for learning, not for deciding what to eat</p>
          <p className="mt-1 text-[15px] text-foreground/85">
            A photo match, an app result or this page cannot tell you a wild mushroom is safe to eat, cooked or raw.
            Read more on <Link href="/articles/how-to-identify-poisonous-mushrooms" className={link}>how poisonous mushrooms are identified</Link>{" "}
            and <Link href="/articles/mushrooms-that-can-kill-you" className={link}>the mushrooms that can kill you</Link>.
          </p>
        </section>

        <h2 className="pt-4 font-[family-name:var(--font-heading)] text-xl font-bold text-foreground">Sources</h2>
        <ul className="list-disc space-y-1 pl-6 text-sm text-muted-foreground">
          <li>Poison Control (National Capital Poison Center). <a href="https://www.poison.org/first-aid-for-poisonings" {...ext} className={link}>First aid: Act fast!</a>, checked December 20, 2026.</li>
          <li>Ontario Poison Centre. <a href="https://www.ontariopoisoncentre.ca/for-families/common-poisons/mushrooms/" {...ext} className={link}>Mushrooms</a>, checked December 20, 2026.</li>
          <li>Soloway, R. A. G. National Capital Poison Center. <a href="https://www.poison.org/articles/wild-mushroom-warning" {...ext} className={link}>Mushroom poisoning: Don&apos;t invite &quot;the death angel&quot; to dinner</a>, checked December 20, 2026.</li>
        </ul>
      </div>
    </article>
  );
}
