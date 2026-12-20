import { Metadata } from "next";
import Link from "next/link";

// Release candidate (Doof review) (SEO-ARTICLES-10 / 04).
export const metadata: Metadata = {
  title: "Green Wood or Green Cups? How the Green Elfcup Leaves Its Mark",
  description:
    "Blue-green stained wood is the most common hint of elfcup fungi, and the tiny turquoise cups are the rarer sight. What each tells you, and why the stain alone cannot name the species.",
  alternates: { canonical: "/articles/green-elfcup-stain" },
  openGraph: {
    title: "Green Wood or Green Cups? How the Green Elfcup Leaves Its Mark",
    description: "Blue-green stained wood is the most common hint of elfcup fungi, and the tiny turquoise cups are the rarer sight. What each tells you, and why the stain alone cannot name the species.",
    type: "article",
    url: "/articles/green-elfcup-stain",
    images: [{ url: "/articles/green-elfcup-stain/elfcups-eye-level.jpg" }],
  },
  twitter: { card: "summary_large_image", title: "Green Wood or Green Cups? How the Green Elfcup Leaves Its Mark", description: "Blue-green stained wood is the most common hint of elfcup fungi, and the tiny turquoise cups are the rarer sight. What each tells you, and why the stain alone cannot name the species.", images: ["/articles/green-elfcup-stain/elfcups-eye-level.jpg"] },
};

const DIR = "/articles/green-elfcup-stain";
const link = "text-primary underline-offset-2 hover:underline";
const ext = { target: "_blank", rel: "noopener noreferrer" } as const;
const CC_BY = "https://creativecommons.org/licenses/by/4.0/";
const h2 = "pt-4 font-[family-name:var(--font-heading)] text-2xl font-bold text-foreground";

/** Every photo is an iNaturalist observation photo under CC BY 4.0; credit links the exact photo, its observation and the licence deed. */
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

export default function GreenElfcupStainPage() {
  return (
    <article className="mx-auto max-w-3xl px-5 py-10 sm:px-6">
      <header className="mb-6">
        <p className="text-xs font-semibold uppercase tracking-wider text-primary">Field guide basics</p>
        <h1 className="mt-2 font-[family-name:var(--font-heading)] text-3xl font-bold leading-tight text-foreground sm:text-4xl">
          Green Wood or Green Cups? How the Green Elfcup Leaves Its Mark
        </h1>
        <p className="mt-3 text-lg leading-relaxed text-foreground/85">
          You snap open a rotten branch and the inside is a startling blue-green, as if someone painted it. No mushroom
          in sight. Most likely you are looking at the work of a fungus that lives inside the wood.
        </p>
        <p className="mt-3 text-xs text-muted-foreground">
          By <Link href="/authors/orangutany-team" className={link}>Orangutany Team</Link> · December 2026
        </p>
      </header>

      <Photo
        priority
        src="elfcups-eye-level.jpg" w={1400} h={1044}
        alt="Tiny turquoise cup fungi on short stalks at eye level on a rotting log, some cups tilted to show their paler insides"
        caption={<>Green elfcups (<em>Chlorociboria aeruginascens</em>) on well-rotted hardwood, West Virginia, October 2022. Six iNaturalist identifiers agree, and the observer measured the spores.</>}
        author="Alan Rockefeller" photo={235423584} obs={137807557}
      />

      <div className="space-y-6 text-[17px] leading-relaxed text-foreground/90">
        <p>
          The <Link href="/mushrooms/chlorociboria-aeruginascens" className={link}>green elfcup</Link> and its close
          relatives in the genus <em>Chlorociboria</em> produce a blue-green pigment called xylindein as they grow
          through dead wood. The wood takes on the colour. The fungus only sometimes produces its tiny cups on the
          surface, so the stained wood is by far the more common sight. First Nature puts it plainly: both common
          species are more often seen as green-stained wood than as fruitbodies. A blue-green stain is a strong
          hint that an elfcup fungus is or was in the wood, not proof: it cannot be confirmed without the fungus
          itself, and it never names the species.
        </p>

        <h2 className={h2}>The stain: wood with no cups</h2>
        <p>
          Stained wood turns up on fallen, rotting branches and logs, usually once the bark has come off. Break a
          soft branch open on a woodland walk and you may find patches, streaks or whole sections of blue-green.
         The kind of wood matters too: in laboratory tests by Robinson and Laks (2010), how quickly
          <em> Chlorociboria</em> colonized wood depended on the wood species.
        </p>

        <Photo
          src="stained-wood-no-cups.jpg" w={1400} h={1050}
          alt="A broken, pale rotting branch lying on wet dark soil, its split inside stained bright blue-green, with moss on one end"
          caption={<>Stain only. The observer saw no cups on this fallen wood, probably elder, in County Durham, England, March 2024. Identifiers placed it in the genus <em>Chlorociboria</em>, not a species.</>}
          author="Marney Harris" photo={358267953} obs={202827024}
        />

        <Photo
          narrow
          src="stained-beech-new-zealand.jpg" w={720} h={960}
          alt="A hand holding a piece of rotten wood stained deep blue-green all the way through"
          caption={<>A piece of mountain beech wood stained blue-green in Arthur&apos;s Pass National Park, New Zealand. The observer checked it with a 10x hand lens and saw no cups, only blue wood. Three identifiers agreed on the genus only.</>}
          author="Jon Sullivan" photo={1205669} obs={953517} edit="original file, displayed smaller"
        />

        <h2 className={h2}>The cups: the fungus fruiting</h2>
        <p>
          When the fungus does fruit, it makes clusters of tiny cups, often less than half a centimetre across, the
          same vivid turquoise as the wood. They sit on very short stalks and can face downward or
          sideways, so they are easiest to find by turning a stained stick over. MushroomExpert gives a range of
          1 to 15 mm and says they appear mostly in summer and fall.
        </p>

        <Photo
          src="elfcups-on-log.jpg" w={1400} h={933}
          alt="Dozens of small turquoise cups scattered along a dark, wet, rotting log"
          caption={<>The same West Virginia find from further back: cups along a well-rotted log, likely beech according to the observer.</>}
          author="Alan Rockefeller" photo={235423587} obs={137807557}
        />

        <Photo
          src="elfcups-close-scotland.jpg" w={1400} h={933}
          alt="Close view of several turquoise cups, wavy at the edges, crowded together on pale willow wood"
          caption={<>Elfcups on willow near Oban, Scotland, September 2026. Recorded as <em>C. aeruginascens</em>, with spore measurements by the observer; two identifiers agree.</>}
          author="Fraser Higgins" photo={741026706} obs={403599723}
        />

        <h2 className={h2}>Why the stain cannot name the species</h2>
        <p>
          The stain suggests a <em>Chlorociboria</em> fungus has been at work, but it is not proof, and it does not tell you which one.
          Wikipedia&apos;s genus article notes that most of the genus make xylindein. In North America and Europe, two
          common species, <em>C. aeruginascens</em> and <em>C. aeruginosa</em>, both stain wood the same colour.
        </p>
        <p>
          Even the cups do not settle it by eye. MushroomExpert calls the two species practically identical to the
          naked eye, and First Nature says they can only be separated with confidence by measuring their spores under
          a microscope. <em>C. aeruginosa</em> has the longer spores.
        </p>

        <Photo
          src="elfcups-aeruginosa-record.jpg" w={1400} h={1050}
          alt="Five round turquoise cups with pale centres, close together on dark rotting wood"
          caption={<>Recorded on iNaturalist as <em>Chlorociboria aeruginosa</em> (Humboldt County, California, July 2025), and four identifiers agree. No spore measurements are recorded, so by the guides&apos; standard it is safest to read this as <em>Chlorociboria</em> sp.: you cannot see the difference from the green elfcup in a photo.</>}
          author="Mandy Hackney" photo={545153223} obs={302492427}
        />

        <section className="rounded-xl border border-primary/30 bg-primary/5 p-5">
          <p className="font-semibold text-foreground">What you can say from what you see</p>
          <ul className="mt-2 list-disc space-y-1.5 pl-5 text-[15px] text-foreground/85">
            <li><strong>Blue-green wood, no cups:</strong> suggests a <em>Chlorociboria</em> fungus, but is not proof. Genus level at most.</li>
            <li><strong>Tiny turquoise cups on that wood:</strong> an elfcup. Still genus level from photos alone.</li>
            <li><strong>Species name:</strong> needs spore measurements under a microscope.</li>
          </ul>
        </section>

        <h2 className={h2}>The colour lasts</h2>
        <p>
          The pigment is stable enough that green-stained wood, sometimes called &quot;green oak&quot;, has been used in
          decorative woodworking for centuries. First Nature and Wikipedia both describe it in Italian intarsia
          panels and in Tunbridge ware, the inlaid woodwork made in Kent, England.
        </p>

        <h2 className={h2}>How to record a find</h2>
        <p>For learning only. Leave the wood where it is when you can.</p>
        <ol className="list-decimal space-y-2 pl-6">
          <li>Photograph the stained wood as you found it, then any broken face that shows the colour inside.</li>
          <li>Turn the stick or log over gently and look for cups on the underside. Photograph them close up.</li>
          <li>Note the wood if you can tell it (oak, beech, willow), whether the bark is gone, the date and the place.</li>
          <li>Record it as <em>Chlorociboria</em> unless someone has measured the spores.</li>
        </ol>

        <section className="rounded-xl border border-primary/30 bg-primary/5 p-5">
          <p className="font-semibold text-foreground">Check your photos with Orangutany</p>
          <p className="mt-1 text-[15px] text-foreground/85">
            Orangutany helps you learn and compare what you find. It cannot tell you a wild mushroom is safe to eat.
          </p>
          <a href="https://orangutany.com" className="mt-3 inline-block rounded-lg bg-primary px-4 py-2 text-sm font-semibold text-background">Try a photo</a>
        </section>

        <h2 className="pt-4 font-[family-name:var(--font-heading)] text-xl font-bold text-foreground">Sources</h2>
        <ul className="list-disc space-y-1 pl-6 text-sm text-muted-foreground">
          <li>Kuo, M. <a href="https://www.mushroomexpert.com/chlorociboria_aeruginascens.html" {...ext} className={link}>Chlorociboria aeruginascens</a>, MushroomExpert.com, checked December 20, 2026.</li>
          <li>Robinson, S. C. and Laks, P. E. (2010). <a href="https://doi.org/10.1016/j.ibiod.2010.03.003" {...ext} className={link}>Wood species affects laboratory colonization rates of Chlorociboria sp.</a> International Biodeterioration &amp; Biodegradation 64: 305–308.</li>
          <li>First Nature. <a href="https://www.first-nature.com/fungi/chlorociboria-aeruginascens.php" {...ext} className={link}>Chlorociboria aeruginascens, Green Elfcup</a>, checked December 20, 2026.</li>
          <li>Wikipedia. <a href="https://en.wikipedia.org/wiki/Chlorociboria" {...ext} className={link}>Chlorociboria</a> and <a href="https://en.wikipedia.org/wiki/Chlorociboria_aeruginascens" {...ext} className={link}>Chlorociboria aeruginascens</a>, checked December 20, 2026.</li>
        </ul>
      </div>
    </article>
  );
}
