import { Metadata } from "next";
import Link from "next/link";

// Release candidate (Doof review) (SEO-ARTICLES-10 / 07).
const TITLE = "Mushrooms Growing Inside Your House: What They Mean";
const DESC =
  "A mushroom on a wall, floor or shower usually means hidden damp. Dry rot, domicile cup fungus and what to do, with dated photos taken indoors.";
const SLUG = "/articles/mushrooms-inside-house";
const HERO = `${SLUG}/dry-rot-floor.jpg`;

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

export default function MushroomsInsideHousePage() {
  return (
    <article className="mx-auto max-w-3xl px-5 py-10 sm:px-6">
      <header className="mb-6">
        <p className="text-xs font-semibold uppercase tracking-wider text-primary">Home</p>
        <h1 className="mt-2 font-[family-name:var(--font-heading)] text-3xl font-bold leading-tight text-foreground sm:text-4xl">
          {TITLE}
        </h1>
        <p className="mt-3 text-lg leading-relaxed text-foreground/85">
          A mushroom on a wall, floor or shower is not just a strange visitor. It usually means something in the house
          is staying wet.
        </p>
        <p className="mt-3 text-xs text-muted-foreground">
          By <Link href="/authors/orangutany-team" className={link}>Orangutany Team</Link> · December 2026
        </p>
      </header>

      <Photo
        priority
        src="dry-rot-floor.jpg" w={1400} h={1054}
        alt="A flat brown fungus with a white edge spreading across a wooden floor along the bottom of a wall"
        caption={<>Dry rot (<em>Serpula lacrymans</em>) on a floor beside a wall, Hoylake, England, July 24, 2023. Four iNaturalist identifiers agree.</>}
        author="Mark Pritchard" photo={304774761} obs={174649669} license="CC0"
      />

      <div className="space-y-6 text-[17px] leading-relaxed text-foreground/90">
        <p>
          The US Environmental Protection Agency puts it simply: the key to mould control is moisture control. The
          same is true of mushrooms indoors. A fungus needs water to grow, so the useful question is not only
          &quot;what is it?&quot; but &quot;where is the water coming from?&quot;
        </p>

        <h2 className={h2}>Dry rot: a fungus that eats building timber</h2>
        <p>
          Wikipedia describes <em>Serpula lacrymans</em>, the cause of dry rot, as the most damaging destroyer of
          indoor wood construction materials in temperate regions. It causes brown rot in timber and develops in
          poorly ventilated spaces. A 2018 study in <em>The ISME Journal</em> found it decays construction wood
          much faster than its wild relatives can, but competes poorly with other wood-decay fungi, which may help
          explain why it thrives in sheltered buildings rather than in the wild. A flat, rust-brown growth with a white edge on floorboards, skirting or
          joists is a reason to call a building professional, not something to scrape off and forget.
        </p>

        <h2 className={h2}>Cup fungi on walls and in damp rooms</h2>
        <p>
          The domicile cup fungus (<em>Peziza domiciliana</em>) is, according to Wikipedia, found on rotten wood,
          drywall and plaster in homes, damp cellars and basements. It looks like a brown cup or wavy saucer
          growing straight out of a wall or floor. The E-Flora BC species account describes it as whitish to tan
          or brown, often turning golden yellow where the flesh is broken, with little or no stem, and growing on
          many household materials, especially alkaline surfaces.
        </p>

        <Photo
          src="cup-fungus-wall.jpg" w={1400} h={893}
          alt="A pale brown cup-shaped fungus growing out of a damaged plasterboard wall just above a skirting board"
          caption={<>Domicile cup fungus on a plasterboard wall inside a house, Khanty-Mansiysk, Russia, May 3, 2018. Two identifiers agree.</>}
          author="Nina Filippova" photo={21892021} obs={14684321} license="CC BY 4.0"
        />

        <Photo
          narrow
          src="cup-fungus-shower.jpg" w={1400} h={1050}
          alt="A brown wavy cup fungus growing from the gap between a shower tray and white tiles"
          caption={<>The same species growing in a shower stall, Chehalis, Washington, April 2, 2013. The observer had just moved in. Two identifiers agree.</>}
          author="66dodge" photo={330411} obs={266651} license="CC BY 4.0"
        />

        <h2 className={h2}>What to do</h2>
        <ul className="list-disc space-y-2 pl-6">
          <li><strong>Find and fix the water.</strong> EPA advises fixing the water problem, and drying water-damaged areas and items within 24 to 48 hours.</li>
          <li><strong>Get help for rot or hidden damage.</strong> A fungus growing out of wood, or out of a wall, can mean damage you cannot see. EPA suggests a professional when damage is from sewage or contaminated water, or when mould may be hidden.</li>
          <li><strong>Do not judge it from a photo.</strong> A picture cannot tell you how far damp or decay has spread, or whether there is mould. This page does not diagnose mould.</li>
          <li><strong>Keep children and pets away from it.</strong> Leave removal and any hidden damage to the professional assessment above.</li>
          <li>
            <strong>If anyone eats one:</strong> call <a href="tel:911" className={`${link} whitespace-nowrap`}>911</a> first if they
            collapse, have trouble breathing, have a seizure or cannot be woken. Otherwise call a poison centre right away, even if they
            feel fine: Ontario <a href="tel:18002689017" className={`${link} whitespace-nowrap`}>1-800-268-9017</a>, US{" "}
            <a href="tel:18002221222" className={`${link} whitespace-nowrap`}>1-800-222-1222</a>. In the US, Poison Control&apos;s{" "}
            <a href="https://www.poison.org/first-aid-for-poisonings" {...ext} className={link}>first aid steps</a> explain what to do while you get help.
          </li>
        </ul>

        <p>
          A mushroom in a <em>plant pot</em> is a different story: see our{" "}
          <Link href="/mushrooms/leucocoprinus-birnbaumii" className={link}>yellow houseplant mushroom</Link> page.
          For mushrooms outside, see <Link href="/articles/mushrooms-in-your-yard" className={link}>mushrooms in your yard</Link>.
        </p>

        <h2 className="pt-4 font-[family-name:var(--font-heading)] text-xl font-bold text-foreground">Sources</h2>
        <ul className="list-disc space-y-1 pl-6 text-sm text-muted-foreground">
          <li>Poison Control (National Capital Poison Center). <a href="https://www.poison.org/first-aid-for-poisonings" {...ext} className={link}>First aid: Act fast!</a>, checked December 20, 2026.</li>
          <li>Ontario Poison Centre. <a href="https://www.ontariopoisoncentre.ca/about-us/contact-us" {...ext} className={link}>Contact us</a>, checked December 20, 2026.</li>
          <li>US Environmental Protection Agency. <a href="https://www.epa.gov/mold/brief-guide-mold-moisture-and-your-home" {...ext} className={link}>A Brief Guide to Mold, Moisture, and Your Home</a>, checked December 20, 2026.</li>
          <li>Balasundaram, S. V. et al. (2018). <a href="https://www.nature.com/articles/s41396-017-0006-8" {...ext} className={link}>The fungus that came in from the cold: dry rot&apos;s pre-adapted ability to invade buildings</a>. The ISME Journal 12: 791–801.</li>
          <li>Gibson, I. <a href="https://linnet.geog.ubc.ca/Atlas/Atlas.aspx?noTransfer=1&amp;sciname=Peziza+domiciliana" {...ext} className={link}>Peziza domiciliana</a>, E-Flora BC (Matchmaker: Mushrooms of the Pacific Northwest), University of British Columbia, checked December 20, 2026.</li>
          <li>Wikipedia. <a href="https://en.wikipedia.org/wiki/Serpula_lacrymans" {...ext} className={link}>Serpula lacrymans</a> and <a href="https://en.wikipedia.org/wiki/Peziza_domiciliana" {...ext} className={link}>Peziza domiciliana</a>, checked December 20, 2026.</li>
        </ul>
      </div>
    </article>
  );
}
