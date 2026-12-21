import { Metadata } from "next";
import Link from "next/link";

// Release candidate (Doof review) (SEO-ARTICLES-10 / 08).
const TITLE = "Can a Mushroom Grow After Frost, or Is It Left Over From Fall?";
const DESC =
  "Some fungi make fresh, soft mushrooms in the cold. Others are woody brackets that last for months or years. How to tell a new winter mushroom from one left over since fall, with dated photos.";
const SLUG = "/articles/frost-fresh-or-old";
const HERO = `${SLUG}/tinder-fungus-snow.jpg`;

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

export default function FrostFreshOrOldPage() {
  return (
    <article className="mx-auto max-w-3xl px-5 py-10 sm:px-6">
      <header className="mb-6">
        <p className="text-xs font-semibold uppercase tracking-wider text-primary">Field guide basics</p>
        <h1 className="mt-2 font-[family-name:var(--font-heading)] text-3xl font-bold leading-tight text-foreground sm:text-4xl">
          {TITLE}
        </h1>
        <p className="mt-3 text-lg leading-relaxed text-foreground/85">
          There is snow on the ground and a fungus on the tree. Did it grow this week, or has it been sitting there
          since October? Often the answer is in how it feels and how it is built.
        </p>
        <p className="mt-3 text-xs text-muted-foreground">
          By <Link href="/authors/orangutany-team" className={link}>Orangutany Team</Link> · December 2026
        </p>
      </header>

      <Photo
        priority narrow
        src="tinder-fungus-snow.jpg" w={1400} h={1400}
        alt="A grey hoof-shaped bracket fungus on a birch trunk, with snow piled on top of it and on the ground"
        caption={<>Tinder fungus (<em>Fomes fomentarius</em>) under snow, Bashkortostan, Russia, January 6, 2026. Two iNaturalist identifiers agree. Brackets like this are not new: they last through the winter.</>}
        author="Полина Полежанкина" photo={606104087} obs={333832156} license="CC BY 4.0"
      />

      <div className="space-y-6 text-[17px] leading-relaxed text-foreground/90">
        <p>
          Winter fungi come in two very different kinds. Some are <strong>fresh mushrooms</strong>, soft and newly
          grown, from species that fruit in cold weather. Others are <strong>woody brackets</strong> that grew months
          or even years ago and simply have not gone anywhere. Telling them apart matters, because a fresh mushroom
          in December is unusual and worth a closer look.
        </p>

        <h2 className={h2}>Fresh: mushrooms that fruit in the cold</h2>
        <p>
          A few species actually prefer the cold. MushroomExpert describes the velvet shank (<em>Flammulina velutipes</em>)
          as fond of cold weather, often appearing in late fall or winter, with a sticky, almost rubbery cap and a stem
          that turns velvety and dark from the base up. Wikipedia gives its European season as October to February.
        </p>

        <Photo
          src="velvet-shank-january.jpg" w={1400} h={1050}
          alt="A single orange, shiny velvet shank cap on a short stem growing from a fallen log, with a grey winter sky behind"
          caption={<>A fresh velvet shank in Prospect Park, New York, January 28, 2023. The observer noted the cap was &quot;very sticky and kinda rubbery&quot;. Four identifiers agree.</>}
          author="W Rao" photo={253983747} obs={147585951} license="CC BY 4.0"
        />

        <p>
          Oyster mushrooms (<em>Pleurotus ostreatus</em>) are another cold-season fruiter: MushroomExpert says they appear
          between October and early April across North America.
        </p>

        <Photo
          narrow
          src="oysters-january.jpg" w={1050} h={1400}
          alt="A tight cluster of pale tan oyster mushrooms with soft, rounded caps growing on a tree trunk"
          caption={<>Oyster mushrooms on a trunk in Hesse, Germany, January 13, 2020. Soft, plump caps like these grew recently. Two identifiers agree.</>}
          author="T. Pedro Hafermann" photo={59557064} obs={37553832} license="CC0"
        />

        <p>
          Velvet shank has a deadly look-alike that also grows on wood, the funeral bell. Read{" "}
          <Link href="/articles/funeral-bell-buried-wood" className={link}>where funeral bells grow</Link> and the{" "}
          <Link href="/mushrooms/flammulina-velutipes" className={link}>velvet shank species guide</Link> before you trust
          any identification.
        </p>

        <h2 className={h2}>Left over: brackets that last for years</h2>
        <p>
          Tough, woody shelf fungi are a different story. MushroomExpert calls the artist&apos;s conk
          (<em>Ganoderma applanatum</em>) perennial: one individual can keep growing for many years, adding a new layer
          of spore tubes each year. First Nature describes the tinder fungus (<em>Fomes fomentarius</em>) as present all
          year round, and says brackets can stay attached to a dead trunk for a year or more after the tree dies.
          Wikipedia notes that some perennial polypores on living trees can be over 80 years old.
        </p>

        <Photo
          narrow
          src="artists-conk-layers.jpg" w={1050} h={1400}
          alt="A large flat grey-brown bracket on the base of a tree, its edge showing several stacked growth bands"
          caption={<>Artist&apos;s conk on a trunk in Pennsylvania, February 15, 2018. A hard, woody bracket of a species that MushroomExpert calls perennial. Two identifiers agree.</>}
          author="bdhimes" photo={13520765} obs={9867445} license="CC0"
        />

        <h2 className={h2}>In between: turkey tail</h2>
        <p>
          Turkey tail (<em>Trametes versicolor</em>) is annual, but MushroomExpert lists it as found year-round: its caps are
          flexible when fresh with tough, leathery flesh, so last season&apos;s caps are still easy to find in January.
          Our <Link href="/news/toronto-winter-fungi" className={link}>Toronto winter walk</Link> shows how to check one.
        </p>

        <Photo
          src="turkey-tail-january.jpg" w={1400} h={1050}
          alt="Overlapping brown, cream and grey banded turkey tail caps stacked on a dark log"
          caption={<>Turkey tail in El Cerrito, California, January 4, 2026. Four identifiers agree. A date alone cannot tell you when these caps grew.</>}
          author="Annette Herz" photo={605588104} obs={333554152} license="CC BY 4.0"
        />

        <section className="rounded-xl border border-primary/30 bg-primary/5 p-5">
          <p className="font-semibold text-foreground">Fresh or left over? Five clues</p>
          <ul className="mt-2 list-disc space-y-1.5 pl-5 text-[15px] text-foreground/85">
            <li><strong>Feel:</strong> soft, rubbery or sticky suggests fresh. Hard and woody suggests a long-lived bracket.</li>
            <li><strong>Shape:</strong> a soft cap on a stem with gills suggests recent growth. A hoof or shelf stuck to wood may be years old.</li>
            <li><strong>Layers:</strong> perennial brackets add a new tube layer each year, so a cut or broken one can show stacked layers.</li>
            <li><strong>Pore colour:</strong> MushroomExpert notes the artist&apos;s conk underside turns dirty brown with age.</li>
            <li><strong>Date it yourself:</strong> photograph it now and again in a week or two. A soft mushroom is likely to change or decay; a woody bracket will look much the same.</li>
          </ul>
        </section>

        <p>
          These are clues, not proof: together they suggest whether a fungus is new or left over, but none gives its exact age. None of them says whether a fungus is safe to eat.
        </p>

        <section className="rounded-xl border border-primary/30 bg-primary/5 p-5">
          <p className="font-semibold text-foreground">Check your photos with Orangutany</p>
          <p className="mt-1 text-[15px] text-foreground/85">
            Orangutany helps you learn and compare what you find. It cannot tell you a wild mushroom is safe to eat.
          </p>
          <a href="https://orangutany.com" className="mt-3 inline-block rounded-lg bg-primary px-4 py-2 text-sm font-semibold text-background">Try a photo</a>
        </section>

        <h2 className="pt-4 font-[family-name:var(--font-heading)] text-xl font-bold text-foreground">Sources</h2>
        <ul className="list-disc space-y-1 pl-6 text-sm text-muted-foreground">
          <li>Kuo, M. MushroomExpert.com: <a href="https://www.mushroomexpert.com/flammulina_velutipes.html" {...ext} className={link}>Flammulina velutipes</a>, <a href="https://www.mushroomexpert.com/pleurotus_ostreatus.html" {...ext} className={link}>Pleurotus ostreatus</a>, <a href="https://www.mushroomexpert.com/ganoderma_applanatum.html" {...ext} className={link}>Ganoderma applanatum</a>, <a href="https://www.mushroomexpert.com/trametes_versicolor.html" {...ext} className={link}>Trametes versicolor</a>, checked December 20, 2026.</li>
          <li>First Nature. <a href="https://www.first-nature.com/fungi/fomes-fomentarius.php" {...ext} className={link}>Fomes fomentarius, Tinder Fungus</a>, checked December 20, 2026.</li>
          <li>Wikipedia. <a href="https://en.wikipedia.org/wiki/Flammulina_velutipes" {...ext} className={link}>Flammulina velutipes</a> and <a href="https://en.wikipedia.org/wiki/Polypore" {...ext} className={link}>Polypore</a>, checked December 20, 2026.</li>
        </ul>
      </div>
    </article>
  );
}
