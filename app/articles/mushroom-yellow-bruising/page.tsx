import { Metadata } from "next";
import Link from "next/link";

// Release candidate (Doof review) (SEO-ARTICLES-10 / 01). noindex, not in the article list or sitemap until approved.
export const metadata: Metadata = {
  title: "Why Do Mushrooms Turn Yellow When Bruised? The Yellow Stainer Test",
  description:
    "A white mushroom whose cut stem base turns bright yellow is a warning clue, not an identification. Why some mushrooms yellow, where to look, and why colour and smell can never decide whether a mushroom is safe.",
  alternates: { canonical: "/articles/mushroom-yellow-bruising" },
  openGraph: {
    title: "Why Do Mushrooms Turn Yellow When Bruised? The Yellow Stainer Test",
    description: "A white mushroom whose cut stem base turns bright yellow is a warning clue, not an identification. Why some mushrooms yellow, where to look, and why colour and smell can never decide whether a mushroom is safe.",
    type: "article",
    url: "/articles/mushroom-yellow-bruising",
    images: [{ url: "/articles/mushroom-yellow-bruising/field-mushroom-eye-level.jpg" }],
  },
  twitter: { card: "summary_large_image", title: "Why Do Mushrooms Turn Yellow When Bruised? The Yellow Stainer Test", description: "A white mushroom whose cut stem base turns bright yellow is a warning clue, not an identification. Why some mushrooms yellow, where to look, and why colour and smell can never decide whether a mushroom is safe.", images: ["/articles/mushroom-yellow-bruising/field-mushroom-eye-level.jpg"] },
};

const DIR = "/articles/mushroom-yellow-bruising";
const link = "text-primary underline-offset-2 hover:underline";
const ext = { target: "_blank", rel: "noopener noreferrer" } as const;
const L = {
  "CC0": "https://creativecommons.org/publicdomain/zero/1.0/",
  "CC BY 4.0": "https://creativecommons.org/licenses/by/4.0/",
  "CC BY 3.0": "https://creativecommons.org/licenses/by/3.0/",
  "CC BY-SA 4.0": "https://creativecommons.org/licenses/by-sa/4.0/",
  "CC BY-SA 3.0": "https://creativecommons.org/licenses/by-sa/3.0/",
} as const;
type Lic = keyof typeof L;

function Photo({ src, w, h, alt, caption, author, file, license, priority, edit }: { src: string; w: number; h: number; alt: string; caption: React.ReactNode; author: string; file: string; license: Lic; priority?: boolean; edit?: string }) {
  return (
    <figure className="my-8">
      <img src={`${DIR}/${src}`} width={w} height={h} alt={alt} className="h-auto w-full rounded-xl bg-black/40" loading={priority ? "eager" : "lazy"} {...(priority ? { fetchPriority: "high" as const } : {})} />
      <figcaption className="mt-2 text-sm leading-relaxed text-muted-foreground">
        {caption}{" "}
        <span className="text-xs">
          Photo: {author} / <a href={`https://commons.wikimedia.org/wiki/File:${file}`} {...ext} className={link}>Wikimedia Commons</a>{" "}
          (<a href={L[license]} {...ext} className={link}>{license}</a>; {edit ?? "resized"})
        </span>
      </figcaption>
    </figure>
  );
}

const h2 = "pt-4 font-[family-name:var(--font-heading)] text-2xl font-bold text-foreground";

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

export default function YellowBruisingPage() {
  return (
    <article className="mx-auto max-w-3xl px-5 py-10 sm:px-6">
      <header className="mb-6">
        <p className="text-xs font-semibold uppercase tracking-wider text-primary">Field guide basics</p>
        <h1 className="mt-2 font-[family-name:var(--font-heading)] text-3xl font-bold leading-tight text-foreground sm:text-4xl">
          Why Do Mushrooms Turn Yellow When Bruised?
        </h1>
        <p className="mt-3 text-lg leading-relaxed text-foreground/85">
          A white mushroom on the lawn, pink gills underneath, smells like nothing much. Field mushroom, or the
          yellow stainer, a look-alike that can make people ill? From here, you cannot tell.
        </p>
        <p className="mt-3 text-xs text-muted-foreground">
          By <Link href="/authors/orangutany-team" className={link}>Orangutany Team</Link> · December 2026
        </p>
      </header>

      <div className="mb-6"><EmergencyBox /></div>

      <Photo
        priority
        src="field-mushroom-eye-level.jpg" w={1400} h={933}
        alt="A plump white Agaricus mushroom at eye level in leaf litter, with a ring on its stem and green plants behind"
        caption={<>A field mushroom (<em>Agaricus campestris</em>). Its yellow-staining look-alike can look almost identical from this angle.</>}
        author="Beko" file="Agaricus_campestris_1.jpg" license="CC BY-SA 4.0"
      />

      <div className="space-y-6 text-[17px] leading-relaxed text-foreground/90">
        <p>
          One warning clue often shows up in a few seconds, at the very bottom of the stem: in the{" "}
          <Link href="/mushrooms/agaricus-xanthodermus" className={link}>yellow stainer</Link> (<em>Agaricus xanthodermus</em>),
          cut flesh there turns bright chrome yellow. It is a clue, not an identification: dozens of other <em>Agaricus</em>{" "}
          species also bruise yellow. First Nature describes the yellow stainer as one of the most commonly eaten poisonous
          mushrooms, and lists stomach cramps, nausea, vomiting, sweating and diarrhoea among the effects it can cause.
        </p>

        <Photo
          src="cut-stem-base-yellow.jpg" w={1400} h={1373}
          alt="Two white mushrooms cut in half lengthwise on dark wood chips, with bright yellow colour at the base of each stem, next to an uncut button"
          caption={<>A warning clue: yellow stainers sliced in half, with yellow flesh at the stem base. Los Angeles, iNaturalist observation 198250415 (research grade).</>}
          author="Kat" file="Agaricus_xanthodermus_349377743.jpg" license="CC0"
        />

        <h2 className={h2}>Why the colour changes</h2>
        <p>
          Cutting or rubbing a mushroom breaks its cells open, and chemicals in the flesh react, a little like a cut apple
          turning brown. In some species that reaction is strong and fast and the colour is distinctive. In the yellow
          stainer it is a bright chrome yellow, strongest at the stem base and in young, fresh mushrooms, and it fades to
          brownish later.
        </p>

        <div className="grid gap-4 sm:grid-cols-2">
          <Photo
            src="yellow-flash-in-place.jpg" w={882} h={1400}
            alt="A young white yellow stainer in wood chips with a band of yellow at the edge of the cap where it was handled"
            caption={<>Yellow at the cap edge, where it was touched (same observation).</>}
            author="Kat" file="Agaricus_xanthodermus_349377756.jpg" license="CC0"
          />
          <Photo
            src="bruised-cap-in-hand.jpg" w={1400} h={1050}
            alt="A white mushroom cap held in a hand, with smudges of yellow where fingers pressed it"
            caption={<>Rubbed cap turning yellow. San Francisco, iNaturalist observation 139397529 (research grade).</>}
            author="Cricket Raspet" file="Agaricus_xanthodermus_238413815.jpg" license="CC BY 4.0"
          />
        </div>

        <p className="rounded-lg border border-amber-700/40 bg-amber-950/20 p-4 text-[15px]">
          <strong className="text-amber-200">Colour and smell are learning clues only.</strong> Never use yellowing, the
          lack of it, or a smell to decide that a mushroom is safe to eat.
        </p>

        <h2 className={h2}>Where to look</h2>
        <ul className="list-disc space-y-2 pl-6">
          <li><strong>The base of the stem.</strong> Slice it, or scratch it with a fingernail. This is where the yellow is strongest and fastest.</li>
          <li><strong>The edge of the cap.</strong> Rub it gently. Yellow stainers usually yellow here too.</li>
          <li><strong>The smell.</strong> Often described as ink, phenol or iodine, strongest at the cut stem base, and stronger still when the mushroom is heated.</li>
        </ul>

        <Photo
          src="yellow-base-pink-gills.jpg" w={1313} h={1400}
          alt="An upturned yellow stainer showing pink gills, a white ring and a stem with a yellow base"
          caption={<>Pink gills and a ring, like a field mushroom, but a yellow stem base.</>}
          author="reago" file="Agaricus_xanthoderma_ground.jpg" license="CC BY 4.0"
        />

        <h2 className={h2}>Why yellow on its own is not enough</h2>
        <p>
          This is the part most quick guides leave out. MushroomExpert notes that there are dozens of <em>Agaricus</em>{" "}
          species that bruise yellow, and First Nature notes that a few of the edible ones bruise slightly yellow too.
        </p>
        <p>
          The best-known example is the <Link href="/mushrooms/agaricus-arvensis" className={link}>horse mushroom</Link>{" "}
          (<em>Agaricus arvensis</em>). Its cap turns yellowish where bruised, but more slowly and faintly, its cut stem base
          does not flash bright yellow, and it smells of aniseed rather than ink.
        </p>

        <div className="grid gap-4 sm:grid-cols-2">
          <Photo
            src="horse-mushroom.jpg" w={1400} h={1050}
            alt="Large creamy horse mushrooms among fallen oak leaves"
            caption={<>Horse mushrooms (<em>Agaricus arvensis</em>) in California.</>}
            author="Sarah Stierch" file="Agaricus_arvensis_-_December_2024_-_Sarah_Stierch_02.jpg" license="CC0"
          />
          <Photo
            src="horse-mushroom-cogwheel.jpg" w={462} h={489}
            alt="The underside of a horse mushroom ring showing a cogwheel pattern"
            caption={<>Horse mushroom from below: the ring&apos;s underside carries a cogwheel pattern of patches (cropped to one specimen).</>}
            author="Frank Gardiner (Luridiformis)" file="A._arvensis_showing_cogwheel.jpg" license="CC BY 3.0" edit="cropped and resized"
          />
        </div>

        <p>
          Smell has limits as well: the odour is sometimes faint, and MushroomExpert&apos;s author describes himself as
          unable to smell it. So treat yellowing as a strong warning sign and a reason to check everything else, not as
          proof in either direction.
        </p>

        <section className="rounded-xl border border-amber-700/40 bg-amber-950/20 p-5">
          <p className="font-semibold text-amber-200">One more trap: white gills</p>
          <p className="mt-1 text-[15px] text-foreground/90">
            A white mushroom with <strong>white</strong> gills that never turn pink or brown is a different story. Deadly
            destroying angels look like this. See <Link href="/articles/mushroom-cup-volva" className={link}>what the cup at the base of a mushroom means</Link>{" "}
            and the <Link href="/compare/agaricus-campestris-vs-amanita-phalloides" className={link}>field mushroom vs death cap comparison</Link>.
          </p>
        </section>

        <h2 className={h2}>What to record</h2>
        <p>For learning and identification only, when nobody has eaten anything:</p>
        <ol className="list-decimal space-y-2 pl-6">
          <li>A photo of the whole mushroom where it grows, including the stem base.</li>
          <li>The gills: their colour now (pink, brown, white).</li>
          <li>Cut the stem base lengthwise and photograph it straight away, then again after a minute.</li>
          <li>Rub the cap edge and photograph any colour change.</li>
          <li>Note the smell of the cut base: ink, aniseed, or nothing.</li>
        </ol>
        <p>
          Compare your notes with the <Link href="/compare/agaricus-campestris-vs-agaricus-xanthodermus" className={link}>field mushroom vs yellow stainer</Link>{" "}
          and <Link href="/compare/agaricus-arvensis-vs-agaricus-xanthodermus" className={link}>horse mushroom vs yellow stainer</Link> comparisons.
        </p>

        <section className="rounded-xl border border-primary/30 bg-primary/5 p-5">
          <p className="font-semibold text-foreground">Check your photos with Orangutany</p>
          <p className="mt-1 text-[15px] text-foreground/85">
            Add the cut stem base and the gills to your photos: it gives the identification far more to go on. Orangutany
            helps you learn and compare. It cannot tell you a wild mushroom is safe to eat.
          </p>
          <a href="https://orangutany.com" className="mt-3 inline-block rounded-lg bg-primary px-4 py-2 text-sm font-semibold text-background">Try a photo</a>
        </section>

        <h2 className="pt-4 font-[family-name:var(--font-heading)] text-xl font-bold text-foreground">Sources</h2>
        <ul className="list-disc space-y-1 pl-6 text-sm text-muted-foreground">
          <li>Kuo, M. <a href="https://www.mushroomexpert.com/agaricus_xanthodermus.html" {...ext} className={link}>Agaricus xanthodermus</a>, MushroomExpert.com.</li>
          <li>First Nature. <a href="https://www.first-nature.com/fungi/agaricus-xanthodermus.php" {...ext} className={link}>Agaricus xanthodermus, Yellow Stainer</a> and <a href="https://www.first-nature.com/fungi/agaricus-arvensis.php" {...ext} className={link}>Agaricus arvensis, Horse Mushroom</a>.</li>
          <li>Ontario Poison Centre. <a href="https://www.ontariopoisoncentre.ca/for-families/first-aid/" {...ext} className={link}>First aid</a>, checked December 20, 2026.</li>
        </ul>
      </div>
    </article>
  );
}
