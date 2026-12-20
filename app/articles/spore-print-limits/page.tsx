import { Metadata } from "next";
import Link from "next/link";

// Release candidate (Doof review) (SEO-ARTICLES-10 / 06).
const TITLE = "Can a Mushroom's Spore Print Prove What It Is?";
const DESC =
  "A spore print shows the colour of a mushroom's spores, which narrows down the group it belongs to. What it can and cannot tell you, how prints mislead, and why no print can show a mushroom is safe.";
const SLUG = "/articles/spore-print-limits";
const HERO = `${SLUG}/pink-print-volvariella.jpg`;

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
  "CC BY 2.0": "https://creativecommons.org/licenses/by/2.0/",
  "CC BY-SA 2.0": "https://creativecommons.org/licenses/by-sa/2.0/",
  "CC BY-SA 3.0": "https://creativecommons.org/licenses/by-sa/3.0/",
} as const;
type Lic = keyof typeof L;

/** Wikimedia Commons photos; credit links the exact file page and the licence deed, and states the edit. */
function Photo({
  src, w, h, alt, caption, author, file, license, edit = "resized", priority, narrow,
}: {
  src: string; w: number; h: number; alt: string; caption: React.ReactNode; author: string; file: string;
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
          <a href={`https://commons.wikimedia.org/wiki/File:${file}`} {...ext} className={link}>Wikimedia Commons</a>{" "}
          (<a href={L[license]} {...ext} className={link}>{license}</a>; {edit})
        </span>
      </figcaption>
    </figure>
  );
}

export default function SporePrintLimitsPage() {
  return (
    <article className="mx-auto max-w-3xl px-5 py-10 sm:px-6">
      <header className="mb-6">
        <p className="text-xs font-semibold uppercase tracking-wider text-primary">Field guide basics</p>
        <h1 className="mt-2 font-[family-name:var(--font-heading)] text-3xl font-bold leading-tight text-foreground sm:text-4xl">
          {TITLE}
        </h1>
        <p className="mt-3 text-lg leading-relaxed text-foreground/85">
          Leave a mushroom cap on paper overnight and you get a ghostly print of its gills, drawn in its own spores.
          It is one of the oldest tricks in mushroom identification. It is also often expected to do more than it can.
        </p>
        <p className="mt-3 text-xs text-muted-foreground">
          By <Link href="/authors/orangutany-team" className={link}>Orangutany Team</Link> · December 2026
        </p>
      </header>

      <Photo
        priority
        src="pink-print-volvariella.jpg" w={1400} h={1050}
        alt="A pinkish-brown ring-shaped spore print on white paper beside the pale grey-brown cap that made it"
        caption={<>A pinkish spore print beside the cap of <em>Volvariella gloiocephala</em>, the species named by the photographer.</>}
        author="OlliH" file="Volvariella_gloiocephala_cap_and_print.jpg" license="CC BY-SA 3.0"
      />

      <div className="space-y-6 text-[17px] leading-relaxed text-foreground/90">
        <p>
          The short answer is <strong>no</strong>. Wikipedia&apos;s spore print article puts it plainly: a mushroom cannot
          be identified from its spore print alone. The print is one characteristic among many. But it is a useful
          one, as long as you know what it can and cannot do.
        </p>

        <h2 className={h2}>What a spore print can tell you</h2>
        <p>
          Spores are too small to see one by one, but millions of them together have a colour. Prints are usually white
          to cream, black, or shades of red, purple or brown. That colour sorts a mushroom into a broad group, and it can
          separate look-alikes that differ in spore colour.
        </p>

        <section className="rounded-xl border border-primary/30 bg-primary/5 p-5">
          <p className="font-semibold text-foreground">Three species, three colours (MushroomExpert)</p>
          <ul className="mt-2 list-disc space-y-1.5 pl-5 text-[15px] text-foreground/85">
            <li><Link href="/mushrooms/amanita-phalloides" className={link}>Death cap</Link> (<em>Amanita phalloides</em>): <strong>white</strong>.</li>
            <li><Link href="/mushrooms/galerina-marginata" className={link}>Funeral bell</Link> (<em>Galerina marginata</em>): <strong>rusty brown</strong>.</li>
            <li><Link href="/mushrooms/agaricus-campestris" className={link}>Field mushroom</Link> (<em>Agaricus campestris</em>): <strong>dark brown</strong>.</li>
          </ul>
          <p className="mt-2 text-[15px] text-foreground/85">
            So a white print from a white-gilled mushroom is a reason to rule <em>out</em> a field mushroom, never a
            reason to rule one in. See the <Link href="/compare/agaricus-campestris-vs-amanita-phalloides" className={link}>field mushroom vs death cap comparison</Link>.
          </p>
        </section>

        <Photo
          src="white-print-fly-agaric.jpg" w={1400} h={698}
          alt="Left, a red fly agaric cap with white spots; right, a white spore print showing clearly on black paper"
          caption={<>A white print from a fly agaric (<em>Amanita muscaria</em>) cap, made on dark paper so the white shows.</>}
          author="Daniel Neal" file="Amanita_Muscaria_Spore_Print_(11378036753).jpg" license="CC BY 2.0"
        />

        <Photo
          src="brown-print-agrocybe.jpg" w={1400} h={1050}
          alt="A thick, even brown spore print in a ring shape on white paper"
          caption={<>A brown print from <em>Agrocybe cylindrica</em>, as recorded by the photographer on Mushroom Observer.</>}
          author="zaca (Mushroom Observer)" file="2010-10-22_Agrocybe_cylindrica_(DC_1815_-_Fr.)_Maire_1938_113927.jpg" license="CC BY-SA 3.0"
        />

        <Photo
          src="green-print-false-parasol.jpg" w={1400} h={933}
          alt="Two overlapping fan-shaped spore prints in grey-green on white paper"
          caption={<>A rare colour: the poisonous false parasol (<em>Chlorophyllum molybdites</em>) leaves a green print, as the photographer recorded.</>}
          author="Björn S..." file="Sporeprint_of_False_Parasol_-_Chlorophyllum_molybdites_(42339690444).jpg" license="CC BY-SA 2.0"
        />

        <h2 className={h2}>How a print can mislead you</h2>
        <ul className="list-disc space-y-2 pl-6">
          <li>
            <strong>Too young or too old.</strong> Some mushrooms are too young or too old to drop spores at all, so a
            blank sheet does not mean white spores.
          </li>
          <li>
            <strong>Thin deposits look paler.</strong> Wikipedia gives <em>Lactarius</em> as an example: a thin deposit
            looks white, a thick one cream to yellow.
          </li>
          <li>
            <strong>The paper hides white.</strong> A white print barely shows on white paper. Printing on half dark,
            half white paper, or on clear plastic you can move, makes the colour easier to judge.
          </li>
          <li>
            <strong>Gill colour is not spore colour.</strong> You cannot reliably read the print colour from the gills.
          </li>
        </ul>

        <Photo
          src="thin-black-prints-panaeolus.jpg" w={1400} h={1050}
          alt="Two faint, sparse grey-black spore prints on white paper, with gaps between the gill lines"
          caption={<>Thin prints from <em>Panaeolus cinctulus</em> in New Hampshire. Sparse deposits like these read lighter than a full print would.</>}
          author="John Carl Jacobs" file="Panaeolus-cinctulus-spore-prints.jpg" license="CC BY-SA 3.0"
        />

        <Photo
          narrow
          src="failed-print.jpg" w={1400} h={1400}
          alt="A ring of brown mushroom residue on dark plastic with many small white larvae across it, and no clear spore print"
          caption={<>A failed print: the cap rotted and small larvae crawled across the sheet. An old or damaged specimen may give no usable print at all.</>}
          author="AJC1" file="Spore_print_fail!_(37393394591).jpg" license="CC BY-SA 2.0"
        />

        <h2 className={h2}>Why a print can never show a mushroom is safe</h2>
        <p>
          Spore colour narrows the group. It does not name the species: each colour is shared by many different
          mushrooms, harmless and dangerous alike. The deadly death cap&apos;s print is white, and so is the print of
          the fly agaric above. A print is a step in learning, never a test for eating.
        </p>

        <h2 className={h2}>How to take a spore print</h2>
        <p>For learning only.</p>
        <ol className="list-decimal space-y-2 pl-6">
          <li>Cut the stem off a mature, fresh cap.</li>
          <li>Lay the cap gills-down on paper that is half white and half dark, or on clear plastic.</li>
          <li>Cover it with a glass or bowl so air does not blow the spores away.</li>
          <li>Leave it several hours, often overnight, then lift the cap carefully.</li>
          <li>Photograph the print on both backgrounds, along with the whole mushroom, and wash your hands.</li>
        </ol>

        <section className="rounded-xl border border-primary/30 bg-primary/5 p-5">
          <p className="font-semibold text-foreground">Check your photos with Orangutany</p>
          <p className="mt-1 text-[15px] text-foreground/85">
            Add a photo of your spore print to your mushroom photos. Orangutany helps you learn and compare. It cannot
            tell you a wild mushroom is safe to eat.
          </p>
          <a href="https://orangutany.com" className="mt-3 inline-block rounded-lg bg-primary px-4 py-2 text-sm font-semibold text-background">Try a photo</a>
        </section>

        <h2 className="pt-4 font-[family-name:var(--font-heading)] text-xl font-bold text-foreground">Sources</h2>
        <ul className="list-disc space-y-1 pl-6 text-sm text-muted-foreground">
          <li>Wikipedia. <a href="https://en.wikipedia.org/wiki/Spore_print" {...ext} className={link}>Spore print</a>, checked December 20, 2026.</li>
          <li>Kuo, M. MushroomExpert.com: <a href="https://www.mushroomexpert.com/amanita_phalloides.html" {...ext} className={link}>Amanita phalloides</a>, <a href="https://www.mushroomexpert.com/galerina_marginata.html" {...ext} className={link}>Galerina marginata</a>, <a href="https://www.mushroomexpert.com/agaricus_campestris.html" {...ext} className={link}>Agaricus campestris</a>, checked December 20, 2026.</li>
        </ul>
      </div>
    </article>
  );
}
