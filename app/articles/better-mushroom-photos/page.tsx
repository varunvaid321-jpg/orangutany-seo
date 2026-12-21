import { Metadata } from "next";
import Link from "next/link";

// DRAFT for Doof review (CONTENT-PHOTO-01). Not in the articles index or sitemap until approved.
const TITLE = "How to Take Better Mushroom Photos for Identification";
const DESC =
  "Which views of a mushroom help a field guide, an expert or an app compare it, how to take them without disturbing the mushroom, and why no photo can show a mushroom is safe to eat.";
const SLUG = "/articles/better-mushroom-photos";
const HERO = `${SLUG}/top-funeral-bell.jpg`;

export const metadata: Metadata = {
  title: TITLE,
  description: DESC,
  alternates: { canonical: SLUG },
  robots: { index: false, follow: false },
  openGraph: { title: TITLE, description: DESC, type: "article", url: SLUG, images: [{ url: HERO }] },
  twitter: { card: "summary_large_image", title: TITLE, description: DESC, images: [HERO] },
};

const DIR = SLUG;
const link = "text-primary underline-offset-2 hover:underline";
const ext = { target: "_blank", rel: "noopener noreferrer" } as const;
const h2 = "pt-4 font-[family-name:var(--font-heading)] text-2xl font-bold text-foreground";
const L = {
  "CC BY-SA 2.0": "https://creativecommons.org/licenses/by-sa/2.0/",
  "CC BY-SA 4.0": "https://creativecommons.org/licenses/by-sa/4.0/",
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

export default function BetterMushroomPhotosPage() {
  return (
    <article className="mx-auto max-w-3xl px-5 py-10 sm:px-6">
      <header className="mb-6">
        <p className="text-xs font-semibold uppercase tracking-wider text-primary">Field guide basics</p>
        <h1 className="mt-2 font-[family-name:var(--font-heading)] text-3xl font-bold leading-tight text-foreground sm:text-4xl">
          {TITLE}
        </h1>
        <p className="mt-3 text-lg leading-relaxed text-foreground/85">
          A single photo of a mushroom&apos;s cap, taken from above, hides most of what tells one mushroom from another.
          A few more angles give a field guide, an expert or an app much more to compare.
        </p>
        <p className="mt-3 text-xs text-muted-foreground">
          By <Link href="/authors/orangutany-team" className={link}>Orangutany Team</Link> · December 2026
        </p>
      </header>

      <section role="note" className="mb-6 rounded-xl border border-red-500/40 bg-red-500/10 p-4">
        <p className="text-sm font-semibold text-red-400">
          Better photos give a better comparison. They never show that a mushroom is safe. Never eat a wild mushroom
          based on a photo or an app.
        </p>
      </section>

      <Photo
        priority
        src="top-funeral-bell.jpg" w={1400} h={1120}
        alt="A cluster of orange-brown Funeral Bell caps growing on mossy wood, seen from slightly above"
        caption={<>A top view shows cap colour, shape and texture, and what the mushroom grows on. This cluster is the deadly Funeral Bell (<em>Galerina marginata</em>), as named by the photographer.</>}
        author="Ryan Hodnett" file="Funeral_Bell_(Galerina_marginata)_-_Gatineau_Park_01.jpg" license="CC BY-SA 4.0"
      />

      <div className="space-y-6 text-[17px] leading-relaxed text-foreground/90">
        <h2 className={h2}>Why one photo is not enough</h2>
        <p>
          Many features that separate look-alikes are underneath or low down: gills or ridges, a ring on the stem, the
          stem&apos;s texture. A photo from above shows none of them. Our look at{" "}
          <Link href="/articles/ai-mushroom-identification-apps" className={link}>how identification apps are tested</Link>{" "}
          found that they do worse when photos show only the cap.
        </p>

        <h2 className={h2}>Up to four useful views</h2>
        <p>
          Take whichever of these you can see <strong>without picking, digging or breaking</strong> the mushroom. You do not
          need all four. A view you cannot see is better left out than forced.
        </p>
        <ol className="list-decimal space-y-2 pl-6">
          <li><strong>Top.</strong> Cap colour, shape, texture, and any spots, scales or slime.</li>
          <li><strong>Underside.</strong> Crouch low and look up under the cap: gills, pores, ridges or teeth.</li>
          <li><strong>Side.</strong> The whole stem from cap to ground: a ring, its texture, its colour.</li>
          <li><strong>Surroundings.</strong> Wood, soil, grass or moss, and the trees nearby.</li>
        </ol>

        <Photo
          narrow
          src="underside-chanterelle.jpg" w={554} h={548} edit="not modified"
          alt="Underside of a chanterelle growing in moss, photographed from low down: blunt ridges run down onto the stem"
          caption={<>An underside view taken from low down, without picking: the blunt ridges of a chanterelle (<em>Cantharellus cibarius</em>), as named by the photographer.</>}
          author="Japonica" file="Cantharellus_cibarius_-hyménium_fausses_lamelles.jpg" license="CC BY-SA 4.0"
        />

        <Photo
          src="side-velvet-shank.jpg" w={1400} h={1018}
          alt="Velvet Shank cluster on wood seen from the side: orange caps, pale gills and dark velvety stems"
          caption={<>A side view shows gills and stems together. Velvet Shank (<em>Flammulina velutipes</em>), as named by the photographer.</>}
          author="Lukas from London" file="Flammulina_velutipes_(31018025743).jpg" license="CC BY-SA 2.0"
        />

        <h2 className={h2}>Light, focus and scale</h2>
        <ul className="list-disc space-y-2 pl-6">
          <li><strong>Daylight is best.</strong> A strong flash can wash out colour; shade gives softer, truer colour.</li>
          <li><strong>Tap to focus</strong> on the feature you want, such as the gills, rather than the background.</li>
          <li><strong>Hold still</strong> and take two or three of each view. One is usually sharper.</li>
          <li><strong>Show the size</strong> in one photo, with a coin, key or ruler placed beside the mushroom, not on it.</li>
        </ul>

        <h2 className={h2}>What photos cannot show</h2>
        <p>
          Smell, texture in the hand, spore colour and what is under the soil do not show up in a photo of an untouched
          mushroom. Look-alikes can match in every visible feature. That is why a photo, however good, is a way to learn
          and compare, never a test for eating.
        </p>

        <section className="rounded-xl border border-primary/30 bg-primary/5 p-5">
          <p className="font-semibold text-foreground">Compare your photos with Orangutany</p>
          <p className="mt-1 text-[15px] text-foreground/85">
            Orangutany takes up to four photos of one mushroom. Add the views you have. It helps you learn and compare. It
            cannot tell you a wild mushroom is safe to eat.
          </p>
          <Link href="/identify-a-mushroom" className="mt-3 inline-block rounded-lg bg-primary px-4 py-2 text-sm font-semibold text-background">How identification works</Link>
        </section>

        <p className="text-[15px] text-foreground/85">
          See the views side by side on our comparisons, such as{" "}
          <Link href="/compare/agaricus-campestris-vs-amanita-phalloides" className={link}>field mushroom vs death cap</Link> and{" "}
          <Link href="/compare/cantharellus-cibarius-vs-hygrophoropsis-aurantiaca" className={link}>chanterelle vs false chanterelle</Link>.
        </p>
      </div>
    </article>
  );
}
