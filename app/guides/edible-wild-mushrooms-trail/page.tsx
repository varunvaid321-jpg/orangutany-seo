import type { Metadata } from "next";
import Link from "next/link";
import { PoisonHelp } from "@/components/poison-help";

const title = "9 Edible Wild Mushrooms and Their Look-Alikes";
const description =
  "Nine wild mushrooms people eat, from chanterelles to hen of the woods: what they look like, where and when they grow, and the poisonous ones they get mixed up with.";
const url = "/guides/edible-wild-mushrooms-trail";

export const metadata: Metadata = {
  title,
  description,
  openGraph: {
    title,
    description,
    url,
    siteName: "Orangutany",
    type: "article",
    publishedTime: "2026-03-06T00:00:00Z",
    authors: ["Orangutany Team"],
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
  },
  alternates: {
    canonical: url,
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Article",
  headline: title,
  description,
  author: {
    "@type": "Organization",
    name: "Orangutany Team",
  },
  publisher: {
    "@type": "Organization",
    name: "Orangutany",
    url: "https://orangutany.com",
  },
  datePublished: "2026-03-06",
  dateModified: "2026-12-23",
  mainEntityOfPage: {
    "@type": "WebPage",
    "@id": url,
  },
};

const a = "text-primary underline hover:text-primary/80";
/** Our page on one kind of mushroom. */
const L = ({ to, children }: { to: string; children: React.ReactNode }) => (
  <Link href={`/mushrooms/${to}`} className={a}>{children}</Link>
);
/** Our side-by-side page on two kinds. */
const Vs = ({ to, children }: { to: string; children: React.ReactNode }) => (
  <Link href={`/compare/${to}`} className={a}>{children}</Link>
);
/** Where a fact comes from. */
const Src = ({ to, children }: { to: string; children: React.ReactNode }) => (
  <a href={to} target="_blank" rel="noopener noreferrer" className={a}>{children}</a>
);
const firstNature = (page: string) => `https://www.first-nature.com/fungi/${page}.php`;

type Photo = { img: string; alt: string; caption: string; by: string; file: string; license: string; /** Upright 3:4 photo, shown whole. */ upright?: boolean };
type Kind = { id: string; name: string; grows: string; mixedUp: string; photo: Photo; look: React.ReactNode; seen: string; watch: React.ReactNode[] };

/** "CC BY-SA 4.0" becomes the address of that licence. Anything else gets no link. */
const licenseLink = (license: string) => {
  const m = /^CC (BY|BY-SA) (\d\.\d)$/.exec(license);
  return m ? `https://creativecommons.org/licenses/${m[1].toLowerCase()}/${m[2]}/` : undefined;
};

// "seen" months: public/guides/mushroom-foraging-by-season/sightings.json, made by scripts/season-sightings.mjs.
const kinds: Kind[] = [
  {
    id: "chanterelle",
    name: "Chanterelle",
    grows: "Soil, near trees",
    mixedUp: "Jack-o’-lantern (poisonous), deadly webcap",
    photo: { img: "/images/species/cantharellus-cibarius/03-side.jpg", alt: "One golden chanterelle in moss, with ridges running down its pale stem", caption: "A chanterelle in Germany in August.", by: "Holger Krisp", file: "Pfifferling_Cantharellus_cibarius.jpg", license: "CC BY 3.0" },
    look: <><L to="cantharellus-cibarius">Chanterelles</L> are golden yellow and shaped like a trumpet. Under the cap are blunt wrinkles that run down the stem, not thin blades. They grow from the soil near oak, chestnut and hazel, and under conifers too.</>,
    seen: "July to October in North America, July to September in Europe.",
    watch: [
      <>the <L to="omphalotus-olearius">jack-o&rsquo;-lantern</L> is orange too, and it is <Src to={firstNature("omphalotus-illudens")}>poisonous</Src>. One kind (<em>Omphalotus illudens</em>) grows in eastern North America and parts of Europe. Another (<em>Omphalotus olearius</em>) grows in southern Europe, mostly near olive trees.</>,
      <>The <L to="cortinarius-rubellus">deadly webcap</L> has been <Src to={firstNature("cortinarius-rubellus")}>picked by mistake for chanterelles</Src>, and people have died. No single feature proves a mushroom is a chanterelle, not even the wrinkles.</>,
      <>Compare: <Vs to="cantharellus-cibarius-vs-omphalotus-olearius">chanterelle and jack-o&rsquo;-lantern</Vs>, <Vs to="cantharellus-cibarius-vs-cortinarius-rubellus">chanterelle and deadly webcap</Vs>.</>,
    ],
  },
  {
    id: "porcini",
    name: "Porcini",
    grows: "Soil, near trees",
    mixedUp: "Satan’s bolete (poisonous), bitter bolete",
    photo: { img: "/guides/edible-wild-mushrooms-trail/03.jpg", alt: "Porcini with a round brown cap and a thick pale stem in moss", caption: "Porcini in moss.", by: "Arthur Kaljas", file: "Penny_bun.JPG", license: "CC BY-SA 4.0" },
    look: <><L to="boletus-edulis">Porcini</L> are also called king bolete, cep or penny bun. They have a brown cap and a thick, pale stem. Under the cap is a sponge of tiny holes, not gills. They grow from the soil near beech, birch, pine and spruce.</>,
    seen: "August to November in North America, August to October in Europe.",
    watch: [
      <>some mushrooms of this kind are poisonous, such as <L to="rubroboletus-satanas">Satan&rsquo;s bolete</L>. A 2025 report describes two people who became <Src to="https://pubmed.ncbi.nlm.nih.gov/40013857/">seriously ill</Src> after eating mushrooms thought to be porcini and a related kind.</>,
      <>Compare: <Vs to="boletus-edulis-vs-rubroboletus-satanas">porcini and Satan&rsquo;s bolete</Vs>, <Vs to="boletus-edulis-vs-tylopilus-felleus">porcini and bitter bolete</Vs>.</>,
    ],
  },
  {
    id: "chicken-of-the-woods",
    name: "Chicken of the woods",
    grows: "Tree trunks",
    mixedUp: "Purple dye polypore and jack-o’-lantern (both poisonous)",
    photo: { img: "/images/species/laetiporus-sulphureus/01-shelf-orange.jpg", alt: "Bright orange shelves with yellow edges on the trunk of an oak", caption: "Chicken of the woods on an oak in Ukraine in May.", by: "George Chernilevsky", file: "Laetiporus_sulphureus_2023_G1.jpg", license: "CC BY 4.0" },
    look: <><L to="laetiporus-sulphureus">Chicken of the woods</L> grows as bright orange and yellow shelves on a tree trunk, often an oak, one above the other. Under each shelf are tiny holes, not gills.</>,
    seen: "August to October in North America, May to September in Europe.",
    watch: [
      <>even the right mushroom can make you ill. Some people are <Src to="https://ask.ifas.ufl.edu/publication/pp358">allergic to it</Src>, and it can upset your stomach, most of all when it is raw or not cooked enough. In 1988 doctors wrote about <Src to="https://pubmed.ncbi.nlm.nih.gov/3383041/">a child who saw things that were not there</Src> after eating a mushroom of this group. Trying a small piece is not a safety test.</>,
      <>The purple dye polypore (<em>Hapalopilus rutilans</em>) is <Src to="https://www.publichealthontario.ca/-/media/documents/e/2019/eb-foraged-mushroom-consumption.pdf">poisonous and can be mistaken for it</Src>. It grows on wood and has tiny holes too, but it is <Src to="https://www.mushroomexpert.com/hapalopilus_nidulans.html">smaller and a dull orange-brown</Src>. The jack-o&rsquo;-lantern is bright orange, but it has gills.</>,
      <>Compare: <Vs to="laetiporus-sulphureus-vs-omphalotus-olearius">chicken of the woods and jack-o&rsquo;-lantern</Vs>.</>,
    ],
  },
  {
    id: "morel",
    name: "Morel",
    grows: "Soil, in spring",
    mixedUp: "False morel (deadly)",
    photo: { img: "/guides/edible-wild-mushrooms-trail/05.jpg", alt: "One brown morel with a pitted cap among green plants", caption: "A morel among spring plants.", by: "U.S. Fish and Wildlife Service", file: "Wild_morel_sponge_mushroom_morchella_esculenta_vaporarius.jpg", license: "Public domain", upright: true },
    look: <><L to="morchella-esculenta">Morels</L> have a tan or brown cap covered in deep pits, like a honeycomb. The cap and the stem are hollow. They come up from the soil in spring, often under trees.</>,
    seen: "April and May in North America and in Europe.",
    watch: [
      <><L to="gyromitra-esculenta">false morels</L> come up in the same months and <Src to={firstNature("morchella-esculenta")}>can kill</Src>. Their caps have folds like a brain, not pits. Cutting a mushroom open does not prove that it is safe.</>,
      <>True morels can harm you too. In 2023, 51 people became ill and two died after eating at one restaurant in Montana. The illness was <Src to="https://www.cdc.gov/mmwr/volumes/73/wr/mm7310a1.htm">linked to morels</Src>, and most strongly to raw ones. Cooking them well may lower the risk, but it does not take it away.</>,
      <>Compare: <Vs to="gyromitra-esculenta-vs-morchella-esculenta">false morel and morel</Vs>.</>,
    ],
  },
  {
    id: "oyster-mushroom",
    name: "Oyster mushroom",
    grows: "Dead or dying trees",
    mixedUp: "Angel wings (poisonous)",
    photo: { img: "/guides/edible-wild-mushrooms-trail/06.jpg", alt: "Gray-brown oyster mushrooms in layers on a dead log", caption: "Oyster mushrooms on a dead trunk in the Netherlands in December.", by: "Dominicus Johannes Bergsma", file: "Gewone_oesterzwam_(Pleurotus_ostreatus)_25-12-2020_(d.j.b.)_01.jpg", license: "CC BY-SA 4.0" },
    look: <><L to="pleurotus-ostreatus">Oyster mushrooms</L> grow in layers of fan-shaped caps on dead or dying trees, often beech and oak. They can be white, cream, brown or blue-gray. Pale gills run down to a very short stem.</>,
    seen: "October to January in North America, October to December in Europe.",
    watch: [
      <>angel wings are thin and white, and grow on <Src to={firstNature("pleurocybella-porrigens")}>old conifer wood</Src>. In 2004, 59 people in Japan became ill after eating them, and <Src to="https://pubmed.ncbi.nlm.nih.gov/36377137/">17 died</Src>.</>,
    ],
  },
  {
    id: "black-trumpet",
    name: "Black trumpet",
    grows: "Soil, among leaves",
    mixedUp: "Devil’s urn and other dark cups",
    photo: { img: "/images/species/craterellus-cornucopioides/04-cluster.jpg", alt: "A group of dark gray, horn-shaped black trumpets among leaves and grass", caption: "Black trumpets among leaves in July.", by: "Jerzy Opioła", file: "Craterellus_cornucopioides_a1_(1).JPG", license: "CC BY-SA 4.0" },
    look: <><L to="craterellus-cornucopioides">Black trumpets</L> are dark gray to black and shaped like a horn. They are hollow all the way down, and the outside has fine wrinkles, not gills. They grow under beech and oak, where the dark color makes them hard to see.</>,
    seen: "July to September in eastern North America, December to February in the west, August to October in Europe.",
    watch: [
      <>other dark mushrooms are shaped like a cup or horn too. One is <Src to="https://www.mushroomexpert.com/urnula_craterium.html">devil&rsquo;s urn</Src>, which comes up in spring. The shape and color alone do not tell you which one you have.</>,
    ],
  },
  {
    id: "hedgehog-mushroom",
    name: "Hedgehog mushroom",
    grows: "Soil, near trees",
    mixedUp: "Other mushrooms with spines",
    photo: { img: "/images/species/hydnum-repandum/02-woodland-pair.jpg", alt: "Hedgehog mushroom seen from below, with pale spines under a cream cap", caption: "The spines under a hedgehog mushroom.", by: "D J Kelly", file: "Hedgehog_fungi.jpg", license: "Public domain" },
    look: <><L to="hydnum-repandum">Hedgehog mushrooms</L> have a cream or tan cap. Soft spines hang under it, where other mushrooms have gills. They grow in moss and old leaves, sometimes in a ring.</>,
    seen: "August to December in North America, August to November in Europe.",
    watch: [
      <>other mushrooms have spines too. Spines do not prove which one you have, or that it is safe.</>,
    ],
  },
  {
    id: "lions-mane",
    name: "Lion’s mane",
    grows: "Old beech and oak",
    mixedUp: "Other white mushrooms with spines",
    photo: { img: "/images/species/hericium-erinaceus/05-mature.jpg", alt: "White lion's mane with long hanging spines on a tree trunk", caption: "Lion’s mane on a tree in November.", by: "Becky", file: "Hericium_erinaceus_104664221.jpg", license: "CC0", upright: true },
    look: <><L to="hericium-erinaceus">Lion&rsquo;s mane</L> looks like a white beard. Long, soft spines hang from one lump on a beech or oak.</>,
    seen: "October to December in North America, October and November in Europe.",
    watch: [
      <>in Britain it is <Src to={firstNature("hericium-erinaceus")}>rare</Src>, and <Src to="https://www.legislation.gov.uk/ukpga/1981/69/schedule/8">the law protects it</Src>, so you may not pick it. Take a photo and leave it. Shops sell lion&rsquo;s mane that was grown on farms.</>,
    ],
  },
  {
    id: "hen-of-the-woods",
    name: "Hen of the woods",
    grows: "The foot of oaks",
    mixedUp: "Black-staining polypore",
    photo: { img: "/images/species/grifola-frondosa/01-field.jpg", alt: "A large clump of gray-brown, wavy fans on the ground beside a tree", caption: "Hen of the woods in a London park in September.", by: "Lukas", file: "Grifola_frondosa_(29715305790).jpg", license: "CC BY-SA 2.0" },
    look: <><L to="grifola-frondosa">Hen of the woods</L>, also called maitake, is a big clump of gray-brown, wavy fans. It grows at the foot of a tree, most often an oak.</>,
    seen: "September and October in North America and in Europe.",
    watch: [
      <>the black-staining polypore also grows in big clumps at the foot of trees. It turns black where you press it, and it has <Src to={firstNature("meripilus-giganteus")}>upset some people&rsquo;s stomachs</Src>.</>,
    ],
  },
];

export default function EdibleWildMushroomsTrailPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <article className="mx-auto max-w-3xl px-6 py-8">
        <header>
          <h1 className="font-[family-name:var(--font-heading)] text-2xl font-bold text-foreground sm:text-3xl">
            {title}
          </h1>
          <p className="mt-2 text-xs text-muted-foreground">
            By <Link href="/authors/orangutany-team" className="underline">Orangutany Team</Link> &middot; March 2026 &middot; Rewritten and rechecked December 23, 2026
          </p>
        </header>

        <p className="mt-6 rounded-lg border border-primary/30 bg-primary/5 p-3 text-base leading-relaxed text-foreground/80">
          <strong>Short answer:</strong> do not eat a wild mushroom straight off the
          trail. People in many countries eat the nine kinds below. But eat one only if
          an expert has looked at that very mushroom and named it, and cook it well. A
          photo, an app or this page cannot tell you that a mushroom is safe.
        </p>

        <PoisonHelp />

        {/* A list on phones, where three columns are too narrow. A table on wider screens. */}
        <ul aria-label="Nine wild mushrooms, where they grow and what they get mixed up with" className="mt-6 divide-y divide-border rounded-xl border border-border text-sm sm:hidden">
          {kinds.map((k) => (
            <li key={k.id} className="px-3 py-2 text-foreground/80">
              <a href={`#${k.id}`} className={`inline-block py-1 text-base ${a}`}>{k.name}</a>
              <p>Grows on: {k.grows}</p>
              <p>Mixed up with: {k.mixedUp}</p>
            </li>
          ))}
        </ul>
        <div className="mt-6 hidden overflow-hidden rounded-xl border border-border sm:block">
          <table className="w-full text-left text-sm break-normal">
            <caption className="sr-only">Nine wild mushrooms, where they grow and what they get mixed up with</caption>
            <thead className="bg-muted/50 text-foreground">
              <tr>
                <th scope="col" className="p-3 font-semibold">Mushroom</th>
                <th scope="col" className="p-3 font-semibold">Grows on</th>
                <th scope="col" className="p-3 font-semibold">Mixed up with</th>
              </tr>
            </thead>
            <tbody>
              {kinds.map((k) => (
                <tr key={k.id} className="border-t border-border align-top">
                  <td className="p-3"><a href={`#${k.id}`} className={a}>{k.name}</a></td>
                  <td className="p-3 text-foreground/80">{k.grows}</td>
                  <td className="p-3 text-foreground/80">{k.mixedUp}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {kinds.map((k) => (
          <section key={k.id} id={k.id} className="mt-12 scroll-mt-20">
            <h2 className="font-[family-name:var(--font-heading)] text-xl font-bold text-foreground sm:text-2xl">
              {k.name}
            </h2>
            <figure className="my-4">
              {/* The limit sits on the div: globals.css sets max-width on every img. */}
              <div className={k.photo.upright ? "mx-auto max-w-[315px]" : undefined}>
                <img
                  src={k.photo.img}
                  alt={k.photo.alt}
                  className={`${k.photo.upright ? "aspect-[3/4]" : "aspect-[4/3]"} w-full rounded-xl object-cover`}
                  loading="lazy"
                />
              </div>
              <figcaption className="mt-2 text-center text-xs text-muted-foreground">
                {k.photo.caption} Photo: {k.photo.by} /{" "}
                <a href={`https://commons.wikimedia.org/wiki/File:${k.photo.file}`} target="_blank" rel="noopener noreferrer" className="text-primary underline">
                  Wikimedia Commons
                </a>{" "}
                (
                {licenseLink(k.photo.license) ? (
                  <a href={licenseLink(k.photo.license)} target="_blank" rel="noopener noreferrer" className="text-primary underline">
                    {k.photo.license}
                  </a>
                ) : (
                  k.photo.license
                )}
                ){k.photo.upright ? "" : ", cropped to fit"}
              </figcaption>
            </figure>
            <div className="space-y-3 text-base leading-relaxed text-foreground/80">
              <p>{k.look}</p>
              <p><strong>Seen most:</strong> {k.seen}</p>
              {k.watch.map((w, i) => (
                <p key={i}>{i === 0 && <strong>Watch out: </strong>}{w}</p>
              ))}
            </div>
          </section>
        ))}

        <section className="mt-12 text-base leading-relaxed text-foreground/80">
          <h2 className="font-[family-name:var(--font-heading)] text-xl font-bold text-foreground">
            Before you pick anything
          </h2>
          <ul className="mt-3 list-disc space-y-2 pl-5">
            <li>
              <strong>Want mushrooms for dinner?</strong> Buy farm-grown ones from a shop you trust.
            </li>
            <li>
              <strong>Ask an expert.</strong> A local mushroom club is a good place to start. Show the whole mushroom, with the bottom of the stem.
            </li>
            <li>
              <strong>Take care away from home.</strong> What you learned in one place <Src to="https://www.poison.org/articles/wild-mushroom-warning">may not be right in another</Src>. Different look-alikes grow there.
            </li>
            <li>
              <strong>Cook it well, but do not trust cooking.</strong> Heat <Src to="https://www.poison.org/articles/wild-mushroom-warning">does not make a poisonous mushroom safe</Src>.
            </li>
            <li>
              <strong>Check the rules.</strong> Some parks ban picking. In Ontario&rsquo;s provincial parks, <Src to="https://blog.ontarioparks.ca/foraging/">visitors may not pick any mushroom</Src>. The parks respect the treaty rights of Indigenous peoples.
            </li>
            <li>
              <strong>Stay on the path where you can.</strong> In a ten-year Swiss test, picking did not change how many mushrooms came up. Walking on the ground <Src to="https://conservationevidencejournal.com/individual-study/230">cut the number by about 30 percent</Src>.
            </li>
          </ul>
        </section>

        <p className="mt-8 text-sm leading-relaxed text-muted-foreground">
          <strong>Where the months come from:</strong> sightings on{" "}
          <Src to="https://www.inaturalist.org">iNaturalist</Src> that other people had confirmed, up to December 21, 2026. Each range is the
          shortest run of months with two of every three sightings, so you can find some earlier or later. See{" "}
          <a href="/guides/mushroom-foraging-by-season/sightings.json" className="text-primary underline">every count</a> and our{" "}
          <Link href="/guides/mushroom-foraging-by-season" className="text-primary underline">month-by-month guide</Link>.
        </p>
      </article>
    </>
  );
}
