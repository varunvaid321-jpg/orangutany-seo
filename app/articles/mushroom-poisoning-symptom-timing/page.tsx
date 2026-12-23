import { Metadata } from "next";
import Link from "next/link";

const TITLE = "How Long Until Mushroom Poisoning Symptoms Start?";
const DESC =
  "Some mushrooms make people ill within minutes. The Death Cap can take a day, the Deadly Webcap almost three weeks. Why feeling fine is no reason to wait.";
const SLUG = "/articles/mushroom-poisoning-symptom-timing";
const HERO = `${SLUG}/death-cap.jpg`;

export const metadata: Metadata = {
  title: TITLE,
  description: DESC,
  alternates: { canonical: SLUG },
  openGraph: { title: TITLE, description: DESC, type: "article", url: SLUG, images: [{ url: HERO }] },
  twitter: { card: "summary_large_image", title: TITLE, description: DESC, images: [HERO] },
};

const link = "text-primary underline-offset-2 hover:underline";
const ext = { target: "_blank", rel: "noopener noreferrer" } as const;
const h2 = "pt-4 font-[family-name:var(--font-heading)] text-2xl font-bold text-foreground";
const h3 = "font-[family-name:var(--font-heading)] text-xl font-semibold text-foreground";
const CC0 = { name: "CC0", url: "https://creativecommons.org/publicdomain/zero/1.0/" };
const CCBY = { name: "CC BY 4.0", url: "https://creativecommons.org/licenses/by/4.0/" };

type Credit = { photo: number; obs: number } | { gbif: number };

/** A photo shown whole, at most 540 px tall. The credit links the exact photo, its record and the licence, and says what was edited. */
function Photo({ src, w, h, alt, caption, author, from, license, eager }: {
  src: string; w: number; h: number; alt: string; caption: React.ReactNode; author: string; from: Credit;
  license: { name: string; url: string }; eager?: boolean;
}) {
  return (
    <figure className="my-6">
      <div className="mx-auto" style={{ maxWidth: Math.round((540 * w) / h) }}>
        <img
          src={`${SLUG}/${src}`} width={w} height={h} alt={alt} className="h-auto w-full rounded-xl"
          loading={eager ? "eager" : "lazy"} {...(eager ? { fetchPriority: "high" as const } : {})}
        />
      </div>
      <figcaption className="mt-2 text-sm leading-relaxed text-muted-foreground">
        {caption}{" "}
        <span className="text-xs">
          Photo: {author} /{" "}
          {"gbif" in from ? (
            <a href={`https://www.gbif.org/occurrence/${from.gbif}`} {...ext} className={link}>Norwegian Species Observation Service</a>
          ) : (
            <>
              <a href={`https://www.inaturalist.org/photos/${from.photo}`} {...ext} className={link}>iNaturalist photo {from.photo}</a>, from{" "}
              <a href={`https://www.inaturalist.org/observations/${from.obs}`} {...ext} className={link}>observation {from.obs}</a>
            </>
          )}{" "}
          (<a href={license.url} {...ext} className={link}>{license.name}</a>; resized)
        </span>
      </figcaption>
    </figure>
  );
}

function EmergencyBox() {
  const tel = "text-primary underline-offset-2 hover:underline whitespace-nowrap font-semibold";
  return (
    <section className="rounded-xl border border-red-800/50 bg-red-950/30 p-5 text-[15px] leading-relaxed text-foreground/90">
      <p className="font-semibold text-red-300">If someone may have eaten a wild mushroom</p>
      <p className="mt-2">
        <strong>Call <a href="tel:911" className={tel}>911</a> now</strong> if they have collapsed, have a seizure, have trouble
        breathing or cannot be woken.
      </p>
      <p className="mt-2">
        Otherwise <strong>call a poison centre right away</strong>, even if they feel fine. Do not wait until they feel sick.
      </p>
      <ul className="mt-2 space-y-1">
        <li>US: <a href="tel:+18002221222" className={tel}>1-800-222-1222</a></li>
        <li>Canada: <a href="tel:+18447647669" className={tel}>1-844-764-7669</a></li>
        <li>Quebec: <a href="tel:+18004635060" className={tel}>1-800-463-5060</a></li>
        <li>Anywhere else: your local poison centre or emergency number</li>
      </ul>
      <p className="mt-2">
        <strong>Go to the emergency room now</strong>, even if they feel fine, when it may be a Death Cap or when nobody
        answers the phone. Do not make anyone vomit. Take any leftover mushroom with you, but do not go looking for one.
      </p>
    </section>
  );
}

// Hours after the meal.
const CLOCKS = [
  { name: "Deadly Fibrecap", time: "15 minutes to 2 hours", from: 0.25, to: 2 },
  { name: "Green-spored Parasol", time: "1 to 3 hours", from: 1, to: 3 },
  { name: "Death Cap", time: "6 to 24 hours", from: 6, to: 24 },
  { name: "Deadly Webcap", time: "1 to 20 days", from: 24, to: 480 },
];
// Every bar starts with the meal and ends after three weeks. The later the hour, the tighter it is drawn: [hour, % of the bar].
const SCALE = [[0, 0], [1, 22], [6, 42], [24, 62], [168, 84], [504, 100]];
const at = (hour: number) => {
  const i = Math.max(1, SCALE.findIndex(([h]) => hour <= h));
  const [h0, p0] = SCALE[i - 1], [h1, p1] = SCALE[i];
  return p0 + ((hour - h0) / (h1 - h0)) * (p1 - p0);
};

function Clocks() {
  return (
    <figure className="rounded-xl border border-border bg-card p-4 sm:p-5">
      <ul className="space-y-4">
        {CLOCKS.map((c) => (
          <li key={c.name}>
            <p className="flex flex-wrap justify-between gap-x-3 text-[15px]">
              <span>{c.name}</span> <strong className="text-foreground">{c.time}</strong>
            </p>
            <div aria-hidden="true" className="relative mt-1.5 h-3 overflow-hidden rounded-full bg-foreground/10">
              <div className="absolute inset-y-0 rounded-full bg-red-500" style={{ left: `${at(c.from)}%`, width: `${at(c.to) - at(c.from)}%` }} />
            </div>
          </li>
        ))}
      </ul>
      <div aria-hidden="true" className="relative mt-2 h-5 text-xs text-muted-foreground">
        <span className="absolute left-0">Meal</span>
        {([["1 hour", 1], ["6 hours", 6], ["1 day", 24], ["1 week", 168]] as const).map(([label, hours]) => (
          <span key={label} className="absolute -translate-x-1/2 whitespace-nowrap" style={{ left: `${at(hours)}%` }}>{label}</span>
        ))}
      </div>
      <figcaption className="mt-2 text-sm leading-relaxed text-muted-foreground">
        Every bar starts with the meal. Red shows when people usually get sick. The part before it is the quiet time. Long
        times are drawn tighter, so that they fit.
      </figcaption>
    </figure>
  );
}

export default function SymptomTimingPage() {
  return (
    <article className="mx-auto max-w-3xl px-5 py-10 sm:px-6">
      <header className="mb-6">
        <p className="text-xs font-semibold uppercase tracking-wider text-primary">Safety</p>
        <h1 className="mt-2 font-[family-name:var(--font-heading)] text-3xl font-bold leading-tight text-foreground sm:text-4xl">
          {TITLE}
        </h1>
        <p className="mt-3 text-lg leading-relaxed text-foreground/85">
          Some mushrooms make people ill within the hour. The Death Cap can wait a whole day, and a webcap almost three
          weeks. So call for help now, not when it hurts.
        </p>
        <p className="mt-3 text-xs text-muted-foreground">
          By <Link href="/authors/orangutany-team" className={link}>Orangutany Team</Link> · December 2026
        </p>
      </header>

      <div className="mb-6"><EmergencyBox /></div>

      <div className="space-y-6 text-[17px] leading-relaxed text-foreground/90">
        <p>
          A 50-year-old woman picked wild mushrooms and ate them for lunch. For about twelve hours, nothing happened. Then
          she was sick all night. Two days later nobody could wake her. Two weeks after that lunch, she died.{" "}
          <a href="https://www.poison.org/articles/wild-mushroom-warning" {...ext} className={link}>Poison Control</a>, a US
          poison centre, tells her story. The mushrooms were Death Caps.
        </p>

        <Photo
          eager src="death-cap.jpg" w={1200} h={1600}
          alt="A grown Death Cap with a wide pale yellow-green cap, a torn ring on the stem and a white cup at its foot, among dry leaves"
          caption="Death Cap, deadly. Los Angeles, California, January 23, 2024. Three other iNaturalist members named it."
          author="Andy Kleinhesselink" from={{ photo: 347794788, obs: 197463930 }} license={CC0}
        />

        <p>
          Those quiet hours are the trap. Feeling well does not mean that no poison got in. And when the sickness starts a
          day or two later, many people no longer think of the mushrooms.
        </p>

        <h2 className={h2}>Four mushrooms, four clocks</h2>
        <p>This is how long it usually takes from the meal until people get sick.</p>
        <Clocks />
        <p>
          Some people get sick sooner or later than this. <strong>Never use these times to decide that a mushroom was safe.</strong>
        </p>

        <h3 className={h3}>Deadly Fibrecap: 15 minutes to 2 hours</h3>
        <p>
          The <Link href="/mushrooms/inocybe-erubescens" className={link}>Deadly Fibrecap</Link> makes people vomit and
          drool. Their eyes water and their heart slows down. In bad cases it gets hard to breathe. That can kill, above all
          children and older people.
        </p>
        <Photo
          src="deadly-fibrecap.jpg" w={1400} h={1049}
          alt="Two white bell-shaped mushrooms with split edges and orange-red stains, growing among fallen leaves, with a small one in front"
          caption="Deadly Fibrecaps. Near Cheltenham, England, May 27, 2026. The photographer and one other iNaturalist member agree on the name."
          author="Sara Scorey" from={{ photo: 667678432, obs: 365686049 }} license={CC0}
        />

        <h3 className={h3}>Green-spored Parasol: 1 to 3 hours</h3>
        <p>
          The <Link href="/mushrooms/chlorophyllum-molybdites" className={link}>Green-spored Parasol</Link> grows in lawns.
          It causes vomiting and diarrhea. In bad cases, people lose so much water that their blood pressure drops.
        </p>
        <Photo
          src="green-spored-parasol.jpg" w={1400} h={1050}
          alt="Three wide white mushrooms with brown flakes on top, growing on a lawn in front of an apartment building, with more behind them"
          caption="Green-spored Parasols, poisonous, on a lawn by an apartment building. College Station, Texas, July 27, 2024. The photographer and three other iNaturalist members agree on the name."
          author="skelico" from={{ photo: 412158152, obs: 232020125 }} license={CCBY}
        />

        <h3 className={h3}>Death Cap: 6 to 24 hours</h3>
        <p>
          The <Link href="/mushrooms/amanita-phalloides" className={link}>Death Cap</Link> attacks the liver. It also plays
          a cruel trick. More about that below.
        </p>

        <h3 className={h3}>Deadly Webcap: 1 to 20 days</h3>
        <p>
          The <Link href="/mushrooms/cortinarius-rubellus" className={link}>Deadly Webcap</Link> can destroy the kidneys. Some
          people feel sick the next day. Others feel fine for almost three weeks.
        </p>
        <p>
          In 1979, <a href="https://pubmed.ncbi.nlm.nih.gov/6107589/" {...ext} className={link}>three young people in
          Scotland</a> ate it. A day and a half later, their stomachs were upset. Two of them went to hospital only after ten
          days. Their kidneys never worked again, and both needed a kidney transplant. The third got well.
        </p>
        <Photo
          src="deadly-webcap.jpg" w={1400} h={1050}
          alt="A rusty orange mushroom with a pointed cap and a thick stem with pale bands, growing in moss and pine needles"
          caption="Deadly Webcap. Stavanger, Norway, August 14, 2025. Norway's species service has confirmed the name."
          author="Bjørn Eidhammer" from={{ gbif: 5287685388 }} license={CCBY}
        />

        <h2 className={h2}>The cruel trick: feeling better</h2>
        <p>Death Cap poisoning often comes in three steps:</p>
        <ol className="list-decimal space-y-2 pl-6">
          <li><strong>6 to 24 hours after the meal:</strong> bad vomiting and diarrhea start.</li>
          <li><strong>Then the person may feel better,</strong> sometimes for up to three days. The liver is still being hurt.</li>
          <li><strong>3 to 5 days after the meal, sometimes sooner:</strong> the liver and other organs can stop working.</li>
        </ol>
        <p>
          The US health agency CDC warns that people seen early may be sent home, and come back with a failing liver. Of
          every 100 people with this poisoning, 10 to 20 die. So tell the doctor about the mushrooms, even if the sickness
          has stopped.
        </p>

        <h2 className={h2}>Getting sick fast does not mean it is harmless</h2>
        <p>
          Doctors use six hours as a clue. Sickness that starts later often means a poison that attacks the liver or the
          kidneys. But getting sick fast does not mean you are safe. The Deadly Fibrecap usually works within two hours. Smith&apos;s
          Amanita, from the Pacific Northwest, can upset the stomach within an hour and harm the kidneys later. And one meal
          can hold a fast poison and a slow one.
        </p>

        <h2 className={h2}>What to tell the poison centre</h2>
        <ul className="list-disc space-y-1.5 pl-6">
          <li>When the meal was, and how much was eaten.</li>
          <li>Everyone who shared it, and how old they are.</li>
          <li>How each person feels, even if the answer is &quot;fine&quot;.</li>
          <li>Where the mushrooms grew.</li>
        </ul>
        <p>
          Was it cooked? Call anyway.{" "}
          <Link href="/articles/cooking-poisonous-mushroom" className={link}>Cooking does not make a poisonous mushroom safe</Link>.
        </p>
        <p>
          More help: <Link href="/articles/ate-lawn-mushroom" className={link}>someone ate a mushroom from the lawn</Link>, or{" "}
          <Link href="/articles/dog-ate-mushroom" className={link}>your dog ate one</Link>.
        </p>

        <p className="rounded-xl border border-primary/30 bg-primary/5 p-5 font-semibold text-foreground">
          Never eat a wild mushroom based on an app, a photo or an article.
        </p>

        <h2 className="pt-4 font-[family-name:var(--font-heading)] text-xl font-bold text-foreground">Sources</h2>
        <ul className="list-disc space-y-1 pl-6 text-sm text-muted-foreground">
          <li>Poison Control (National Capital Poison Center). <a href="https://www.poison.org/articles/wild-mushroom-warning" {...ext} className={link}>Wild mushroom warning</a>, with the woman&apos;s story, and <a href="https://www.poison.org/first-aid-for-poisonings" {...ext} className={link}>First aid for poisonings</a>: do not make anyone vomit.</li>
          <li>BC Centre for Disease Control. <a href="https://www.bccdc.ca/health-info/prevention-public-health/death-cap-mushrooms" {...ext} className={link}>Death cap mushrooms</a>: go to the emergency room, take the mushroom with you, and people may feel fine for up to 72 hours.</li>
          <li>CDC, 2017. <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC5657817/" {...ext} className={link}>Amanita phalloides Mushroom Poisonings, Northern California, December 2016</a>: the times and the deaths for the Death Cap.</li>
          <li><a href="https://pubmed.ncbi.nlm.nih.gov/19566380/" {...ext} className={link}>Poisoning by fibrecaps</a>, 2009: 15 minutes to 2 hours. It uses an old name for the Deadly Fibrecap, Inocybe patouillardii.</li>
          <li><a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC11774429/" {...ext} className={link}>Mushroom poisoning: An updated review</a>, 2025: the time for the Green-spored Parasol, the six-hour clue, and Smith&apos;s Amanita.</li>
          <li>University of Florida IFAS Extension. <a href="https://edis.ifas.ufl.edu/publication/PP324" {...ext} className={link}>The Green-Spore Poison Parasol Mushroom</a>.</li>
          <li>Deadly Webcap: <a href="https://pubmed.ncbi.nlm.nih.gov/6107589/" {...ext} className={link}>the three people in Scotland</a>, 1980. <a href="https://www.thenakedscientists.com/articles/interviews/nicholas-evans-poisonous-mistake" {...ext} className={link}>Nicholas Evans</a>, a writer who was sick the next day. <a href="https://pubmed.ncbi.nlm.nih.gov/19473617/" {...ext} className={link}>Four people with kidney failure</a>, 2009: 3 to 20 days for webcaps.</li>
          <li><a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC13211627/" {...ext} className={link}>Amatoxin Intoxication and Wild Mushroom Poisoning</a>, 2026: why feeling well proves nothing, and why quick sickness can be dangerous too.</li>
          <li><a href="https://pubmed.ncbi.nlm.nih.gov/9715243/" {...ext} className={link}>Kidney failure after mushrooms like Smith&apos;s Amanita</a>, 1998: four people.</li>
          <li>Phone numbers: <a href="https://www.poison.org/" {...ext} className={link}>Poison Control</a> and <a href="https://infopoison.ca/" {...ext} className={link}>Canada&apos;s poison centres</a>.</li>
        </ul>
        <p className="text-sm text-muted-foreground">All checked December 23, 2026.</p>
      </div>
    </article>
  );
}
