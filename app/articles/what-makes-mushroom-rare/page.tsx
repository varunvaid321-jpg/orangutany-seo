import { Metadata } from "next";
import Link from "next/link";

// Release candidate (Doof review) (SEO-ARTICLES-10 / 05).
const TITLE = "What Makes a Mushroom Rare?";
const DESC =
  "Rare can mean hard to see, rare in one country, or threatened worldwide. How fungi end up on the IUCN Red List, why a mushroom can be rare in Britain and common in France, and why fungi are hard to count.";
const SLUG = "/articles/what-makes-mushroom-rare";
const HERO = `${SLUG}/hedgehog-fungus-hampshire.jpg`;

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
const CC_BY = "https://creativecommons.org/licenses/by/4.0/";
const h2 = "pt-4 font-[family-name:var(--font-heading)] text-2xl font-bold text-foreground";
const IUCN_2025 = "https://www.iucn.org/press-release/202503/first-1000-fungi-iucn-red-list-reveal-growing-threats-iucn-red-list";
const WCA_SCHED8 = "https://www.legislation.gov.uk/ukpga/1981/69/schedule/8";
const WCA_S13 = "https://www.legislation.gov.uk/ukpga/1981/69/section/13";
const FN_HERICIUM = "https://www.first-nature.com/fungi/hericium-erinaceus.php";

/** iNaturalist photos under CC BY 4.0; credit links the exact photo, its observation and the licence deed. */
function Photo({
  src, w, h, alt, caption, author, photo, obs, edit = "resized", priority, narrow,
}: {
  src: string; w: number; h: number; alt: string; caption: React.ReactNode; author: string; photo: number; obs: number;
  edit?: string; priority?: boolean; narrow?: boolean;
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
          (<a href={CC_BY} {...ext} className={link}>CC BY 4.0</a>; {edit})
        </span>
      </figcaption>
    </figure>
  );
}

export default function WhatMakesMushroomRarePage() {
  return (
    <article className="mx-auto max-w-3xl px-5 py-10 sm:px-6">
      <header className="mb-6">
        <p className="text-xs font-semibold uppercase tracking-wider text-primary">Field guide basics</p>
        <h1 className="mt-2 font-[family-name:var(--font-heading)] text-3xl font-bold leading-tight text-foreground sm:text-4xl">
          {TITLE}
        </h1>
        <p className="mt-3 text-lg leading-relaxed text-foreground/85">
          The same shaggy white fungus can be a protected rarity in an English beech wood and a fairly ordinary find in
          France. &quot;Rare&quot; means different things, and for fungi it is surprisingly hard to measure.
        </p>
        <p className="mt-3 text-xs text-muted-foreground">
          By <Link href="/authors/orangutany-team" className={link}>Orangutany Team</Link> · December 2026
        </p>
      </header>

      <Photo
        priority narrow
        src="hedgehog-fungus-hampshire.jpg" w={1050} h={1400}
        alt="A shaggy white fungus made of hanging icicle-like spines, growing from the underside of a dark fallen tree, photographed from below"
        caption={<>Hedgehog fungus (<em>Hericium erinaceus</em>) on a fallen tree in Hampshire, England, November 2026. Two iNaturalist identifiers agree. The small brown caps at the top are a different fungus.</>}
        author="Simon Colenutt" photo={758345631} obs={412161700}
      />

      <div className="space-y-6 text-[17px] leading-relaxed text-foreground/90">
        <p>
          When people call a mushroom rare, they usually mean one of three things: it is <strong>hard to see</strong>,
          it is <strong>rare in one place</strong>, or it is <strong>threatened</strong> across its whole range. They
          overlap, but they are not the same, and mixing them up is how a mushroom ends up described as
          &quot;one of the rarest in the world&quot; when it is common two countries away.
        </p>

        <h2 className={h2}>1. Hard to see</h2>
        <p>
          A mushroom is only the fruiting body. The fungus itself is a network of threads that, in the words of an
          IUCN press release, &quot;mainly live hidden underground and inside wood&quot;. It can be alive and well for
          years in a log or in soil while producing nothing anyone can see.
        </p>
        <p>
          So a fungus can only be recorded when someone happens to be in the right place while it is fruiting, and
          recognises it. A species that seems rare may simply be rarely seen. That is a real limit on every count of
          fungi, and the reason absence from a map is weak evidence that a fungus is absent from a wood.
        </p>

        <h2 className={h2}>2. Rare in one place</h2>
        <p>
          The hedgehog fungus in the photo above is a clear example. In Britain, First Nature describes it as a
          very rare sight, found mainly in southern England and eastern Wales, and it is listed in{" "}
          <a href={WCA_SCHED8} {...ext} className={link}>Schedule 8 of the Wildlife and Countryside Act 1981</a>, the
          protected-plants list for England, Wales and Scotland, which includes a few fungi.{" "}
          <a href={WCA_S13} {...ext} className={link}>Section 13 of the Act</a> sets out the protection for species on
          that list, so if you find one, leave it where it is. Yet the same site describes it as particularly widespread and abundant in central
          and southern France.
        </p>

        <Photo
          narrow
          src="hedgehog-fungus-england.jpg" w={1050} h={1400}
          alt="A rounded white spiny fungus growing low on the side of a dark tree trunk"
          caption={<>Another protected British record: hedgehog fungus on a tree in England, November 2025. Four identifiers agree.</>}
          author="ionafraser" photo={595634371} obs={328676346}
        />

        <p>
          Local rarity is real and matters: it decides what is protected where you live. But it does not make a
          species globally threatened, so check which kind of rarity a claim is about.
        </p>

        <h2 className={h2}>3. Threatened: the IUCN Red List</h2>
        <p>
          The IUCN Red List is the global standard for whether a species is at risk of extinction. Fungi joined it
          late. In March 2025 the IUCN announced that{" "}
          <a href={IUCN_2025} {...ext} className={link}>482 newly assessed fungi</a> brought the total to 1,300, of which
          at least 411 are at risk of extinction. It named the main threats as farmland and towns replacing habitat,
          nitrogen and ammonia pollution, logging and forest clearance, and changing fire patterns.
        </p>

        <Photo
          src="fibrous-waxcap-stirling.jpg" w={1400} h={1049}
          alt="A bright orange waxcap with a fibrous cap and pale gills, half hidden in long grass"
          caption={<>Fibrous waxcap (<em>Hygrocybe intermedia</em>) in grassland near Stirling, Scotland, July 2024. Two identifiers agree.</>}
          author="james_ferns_etc" photo={410254625} obs={231018750}
        />

        <p>
          A Red List category measures risk of extinction, not how rare a mushroom is. A species can be threatened
          while still being locally common, because its numbers or habitat are shrinking, and a species can be
          scarce without being assessed at all. What a Red List category adds is a global assessment against
          published criteria across the species&apos; whole range. Even so, the uncertainty from section 1 never
          goes away: assessors work from records, and fungi are under-recorded.
        </p>

        <section className="rounded-xl border border-primary/30 bg-primary/5 p-5">
          <p className="font-semibold text-foreground">Three questions to ask about any &quot;rare mushroom&quot;</p>
          <ul className="mt-2 list-disc space-y-1.5 pl-5 text-[15px] text-foreground/85">
            <li><strong>Rare where?</strong> One county, one country, or worldwide?</li>
            <li><strong>Rare or rarely seen?</strong> Does it fruit briefly or hide in wood and soil?</li>
            <li><strong>Assessed by whom?</strong> Is there a Red List category or a legal listing behind the claim?</li>
          </ul>
        </section>

        <h2 className={h2}>If you think you have found one</h2>
        <ol className="list-decimal space-y-2 pl-6">
          <li>Leave protected fungi where you find them. In Britain, check Schedule 8 and Section 13 of the Wildlife and Countryside Act.</li>
          <li>Photograph it from several sides, with the tree or ground it grows on, and note the date and place.</li>
          <li>Share the record with a recording scheme or iNaturalist so it counts.</li>
        </ol>
        <p>
          For the record-breakers, see our list of the{" "}
          <Link href="/articles/rarest-mushrooms-in-the-world" className={link}>10 rarest mushrooms in the world</Link>, or the{" "}
          <Link href="/mushrooms/hericium-erinaceus" className={link}>hedgehog fungus species guide</Link>.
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
          <li>IUCN (27 March 2025). <a href={IUCN_2025} {...ext} className={link}>First 1,000 fungi on IUCN Red List reveal growing threats</a>, press release, checked December 20, 2026.</li>
          <li>UK legislation. <a href={WCA_S13} {...ext} className={link}>Wildlife and Countryside Act 1981, Section 13</a> (protection of wild plants), checked December 20, 2026.</li>
          <li>UK legislation. <a href={WCA_SCHED8} {...ext} className={link}>Wildlife and Countryside Act 1981, Schedule 8</a> (Fungus, Hedgehog, <em>Hericium erinaceum</em>), checked December 20, 2026.</li>
          <li>First Nature. <a href={FN_HERICIUM} {...ext} className={link}>Hericium erinaceus, Bearded Tooth</a>, checked December 20, 2026.</li>
        </ul>
      </div>
    </article>
  );
}
