import type { Metadata } from "next";
import Link from "next/link";
import { PoisonHelp } from "@/components/poison-help";

const title = "Mushroom Hunting Season: When to Find Morels, Chanterelles and Porcini";
const description =
  "Morels are seen most in April and May, chanterelles from July to October, porcini from August on. Months for North America and Europe, from sighting records.";
const url = "/guides/mushroom-foraging-by-season";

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
    authors: ["Priya Sharma"],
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
    "@type": "Person",
    name: "Priya Sharma",
  },
  publisher: {
    "@type": "Organization",
    name: "Orangutany",
    url: "https://orangutany.com",
  },
  datePublished: "2026-03-06",
  dateModified: "2026-12-22",
  mainEntityOfPage: {
    "@type": "WebPage",
    "@id": url,
  },
};

/** "CC BY-SA 4.0" becomes the address of that licence. Anything else gets no link. */
const licenseLink = (license: string) => {
  const m = /^CC (BY|BY-SA) (\d\.\d)$/.exec(license);
  return m ? `https://creativecommons.org/licenses/${m[1].toLowerCase()}/${m[2]}/` : undefined;
};

const sp = (slug: string) => `/mushrooms/${slug}`;

// Shortest run of months holding at least two thirds of research-grade iNaturalist sightings up to Dec 21 2026.
// Counts and filters: public/guides/mushroom-foraging-by-season/sightings.json, made by scripts/season-sightings.mjs.
// A * counts several kinds together; the link opens our page on one kind. "|" starts a new line in a cell.
const seasons: [string, string, string, string][] = [
  ["Morels*", "morchella-esculenta", "Apr–May", "Apr–May"],
  ["Lobster mushroom", "hypomyces-lactifluorum", "Jul–Sep", "No records in this count"],
  ["Chanterelles*", "cantharellus-cibarius", "Jul–Oct", "Jul–Sep"],
  ["Chicken of the woods*", "laetiporus-sulphureus", "Aug–Oct", "May–Sep"],
  ["Porcini", "boletus-edulis", "Aug–Nov", "Aug–Oct"],
  ["Giant puffball", "calvatia-gigantea", "Sep–Oct", "Aug–Oct"],
  ["Hen of the woods", "grifola-frondosa", "Sep–Oct", "Sep–Oct"],
  ["Honey mushrooms*", "armillaria-mellea", "Sep–Dec", "Oct–Nov"],
  ["Oyster mushroom", "pleurotus-ostreatus", "Oct–Jan", "Oct–Dec"],
  ["Velvet foot*", "flammulina-velutipes", "Oct–Jan", "Nov–Jan"],
];
const dangers: [string, string, string, string][] = [
  ["False morels*", "gyromitra-esculenta", "Apr–May", "Apr–May"],
  ["Destroying angels*", "amanita-virosa", "Eastern kind: Jul–Sep|Western kind: Feb–Apr", "Aug–Sep"],
  ["Death cap", "amanita-phalloides", "Nov–Jan", "Aug–Oct"],
  ["Jack-o'-lanterns*", "omphalotus-olearius", "Eastern kind: Aug–Oct", "Oct–Nov"],
  ["Funeral bell", "galerina-marginata", "Oct–Jan", "Oct–Dec"],
];

type Photo = { img: string; alt: string; caption: string; by: string; file: string; license: string; /** Show the whole photo (986 x 1187), not a crop. */ whole?: boolean };
type Month = { name: string; photo?: Photo; text: React.ReactNode[] };
const L = ({ to, children }: { to: string; children: React.ReactNode }) => (
  <Link href={sp(to)} className="text-primary underline hover:text-primary/80">
    {children}
  </Link>
);

const parts: { title: string; months: Month[] }[] = [
  {
    title: "Spring",
    months: [
      {
        name: "March",
        photo: { img: "/guides/mushroom-foraging-by-season/02.jpg", alt: "Scarlet elf cups on mossy sticks", caption: "Scarlet elf cups on mossy sticks in California.", by: "Ryane Snow", file: "Sarcoscypha_coccinea_74716.jpg", license: "CC BY-SA 3.0" },
        text: [
          <>Woods are still quiet. In Europe, bright red scarlet elf cups are <a href="https://www.first-nature.com/fungi/sarcoscypha-austriaca.php" target="_blank" rel="noopener noreferrer" className="text-primary underline hover:text-primary/80">most common in the colder months</a>. They grow on damp, mossy sticks.</>,
        ],
      },
      {
        name: "April",
        photo: { img: "/images/species/morchella-esculenta/02-cluster.jpg", alt: "One tan morel with a honeycomb cap growing among leaves", caption: "A common morel in the Netherlands in April.", by: "Michel Langeveld", file: "Morchella_esculenta_8.jpg", license: "CC BY 4.0", whole: true },
        text: [
          <><L to="morchella-esculenta">Morels</L>: sightings rise fast. Warm southern areas come first and cooler northern areas follow. Some kinds of morel grow in large numbers the spring after a forest fire.</>,
          <><strong>Watch out:</strong> poisonous <L to="gyromitra-esculenta">false morels</L> are seen most in the same two months. Cutting one open does not prove it is safe. Only an expert who has the mushroom in hand can name it. Even true morels, raw or cooked, have <a href="https://www.cdc.gov/mmwr/volumes/73/wr/mm7310a1.htm" target="_blank" rel="noopener noreferrer" className="text-primary underline hover:text-primary/80">made people sick</a>.</>,
          <>In Europe, <L to="calocybe-gambosa">St. George&rsquo;s mushroom</L> appears <a href="https://www.first-nature.com/fungi/calocybe-gambosa.php" target="_blank" rel="noopener noreferrer" className="text-primary underline hover:text-primary/80">from April to June in Britain and Ireland</a>. The poisonous <L to="inocybe-erubescens">deadly fibrecap</L> can look similar and can appear from late spring.</>,
        ],
      },
      {
        name: "May",
        photo: { img: "/guides/mushroom-foraging-by-season/04.jpg", alt: "Dryad's saddle with a scaly cap on dead wood", caption: "Dryad's saddle on dead wood.", by: "Dan Molter", file: "Polyporus_squamosus_Molter.jpg", license: "CC BY-SA 3.0" },
        text: [
          <>Morels reach their peak in cooler places. <L to="cerioporus-squamosus">Dryad&rsquo;s saddle</L>, a scaly fan-shaped mushroom, is easy to spot on dead elm and other hardwood trees.</>,
          <>In Europe, <L to="laetiporus-sulphureus">chicken of the woods</L> starts to show as bright orange and yellow shelves on trees.</>,
        ],
      },
    ],
  },
  {
    title: "Summer",
    months: [
      {
        name: "June",
        photo: { img: "/guides/mushroom-foraging-by-season/05.jpg", alt: "Golden chanterelles in a group on the forest floor", caption: "Chanterelles in Austria in September. The small brown mushroom at the lower right is a different kind.", by: "Tom", file: "Cantharellus_cibarius_forest_group.jpg", license: "CC BY 4.0" },
        text: [
          <>Some early <L to="cantharellus-cibarius">chanterelles</L> are seen, about 1 in 12 of the year&rsquo;s sightings in North America and 1 in 11 in Europe. Most come later. They grow near living trees.</>,
          <><strong>Watch out:</strong> the poisonous <L to="omphalotus-olearius">jack-o&rsquo;-lantern</L> is also orange and people mistake it for a chanterelle. Sightings of the eastern North American kind, <em>Omphalotus illudens</em>, rise in July. Our page is about the European kind, <em>Omphalotus olearius</em>.</>,
        ],
      },
      {
        name: "July",
        photo: { img: "/guides/mushroom-foraging-by-season/06.jpg", alt: "Black trumpet mushrooms among leaves", caption: "Black trumpets.", by: "Marko Vainu", file: "Craterellus_cornucopioides_Eestis.JPG", license: "CC BY-SA 3.0" },
        text: [
          <>Chanterelle sightings are high from July to October in North America and from July to September in Europe. <L to="craterellus-cornucopioides">Black trumpets</L> begin too, but their dark color hides them in old leaves.</>,
          <>In North America, <L to="hypomyces-lactifluorum">lobster mushrooms</L> run from July to September. They are really one fungus growing over another mushroom.</>,
          <><strong>Watch out:</strong> white <L to="amanita-virosa">destroying angels</L> are deadly. The eastern North American kind, <em>Amanita bisporigera</em>, is recorded most from July to September. The western kind, <em>Amanita ocreata</em>, is recorded most from February to April. Our page is about the European kind, <em>Amanita virosa</em>. All are deadly.</>,
        ],
      },
      {
        name: "August",
        photo: { img: "/guides/mushroom-foraging-by-season/07.jpg", alt: "Giant puffball in a green meadow", caption: "A giant puffball in a meadow.", by: "Holger Krisp", file: "Riesenbovist_Calvatia_gigantea.JPG", license: "CC BY 3.0" },
        text: [
          <><L to="boletus-edulis">Porcini</L> sightings rise. <L to="calvatia-gigantea">Giant puffballs</L> show up in European fields, and in North America mostly from September.</>,
          <><strong>Watch out:</strong> a young <L to="amanita-phalloides">death cap</L> or destroying angel can look like a small puffball. Cutting it open does not prove it is safe: the outline of a young deadly mushroom can be faint, and poisonous earthballs can be pale inside when young.</>,
        ],
      },
    ],
  },
  {
    title: "Fall",
    months: [
      {
        name: "September",
        photo: { img: "/guides/mushroom-foraging-by-season/08.jpg", alt: "Porcini with a brown cap and thick pale stem", caption: "Porcini.", by: "Bernard Spragg", file: "Boletus_edulis_(penny_bun,_cep,_porcino_or_porcini)_(40828913842).jpg", license: "CC0" },
        text: [
          <>This is one of the busiest months. Porcini, chanterelles, chicken of the woods and giant puffballs are all out. <L to="grifola-frondosa">Hen of the woods</L> begins at the foot of oak trees.</>,
          <><strong>Watch out:</strong> this is also a peak month for the death cap in Europe.</>,
        ],
      },
      {
        name: "October",
        photo: { img: "/guides/mushroom-foraging-by-season/09.jpg", alt: "Fly agaric with a red cap and white spots", caption: "Fly agaric, a poisonous mushroom seen most in fall.", by: "Bernard Spragg", file: "Amanita_muscaria_fly_agaric.jpg", license: "Public domain" },
        text: [
          <>More than half of all hen of the woods sightings are in October. <L to="armillaria-mellea">Honey mushrooms</L> grow in clumps on trees and stumps, and <L to="coprinus-comatus">shaggy manes</L> come up in grass and beside paths.</>,
          <><strong>Watch out:</strong> the deadly <L to="galerina-marginata">funeral bell</L> is recorded most often from October, but it has been found in every month. It is small and brown, and it grows on wood, just like some mushrooms people pick.</>,
        ],
      },
      {
        name: "November",
        photo: { img: "/guides/mushroom-foraging-by-season/10.jpg", alt: "Oyster mushrooms in layers on a dead tree", caption: "Oyster mushrooms on dead wood.", by: "Dominicus Johannes Bergsma", file: "Gewone_oesterzwam_(Pleurotus_ostreatus)_31-12-2020_(d.j.b.)_03.jpg", license: "CC BY-SA 4.0" },
        text: [
          <><L to="pleurotus-ostreatus">Oyster mushrooms</L> do well in the cold and grow on dead wood. Purple blewits are <a href="https://www.first-nature.com/fungi/lepista-nuda.php" target="_blank" rel="noopener noreferrer" className="text-primary underline hover:text-primary/80">most plentiful from August to December</a> in Britain and Ireland.</>,
          <><strong>Watch out:</strong> in North America the death cap is seen most from November to January, but it has been found in every month. No month is safe.</>,
        ],
      },
    ],
  },
  {
    title: "Winter",
    months: [
      {
        name: "December, January and February",
        photo: { img: "/images/species/flammulina-velutipes/03-field.jpg", alt: "Wild velvet foot mushrooms with orange caps growing on a dead stump", caption: "Wild velvet foot on a stump.", by: "František Šaržík, cropped by Ak ccm", file: "2009-11-19_Flammulina_velutipes_agg_biolib.cz_crop.jpg", license: "CC BY-SA 3.0" },
        text: [
          <><L to="flammulina-velutipes">Velvet foot</L> can grow in near-freezing weather. Oyster mushrooms return in mild spells. In California, candy caps grow <a href="https://www.mykoweb.com/CAF/species/Lactarius_rubidus.html" target="_blank" rel="noopener noreferrer" className="text-primary underline hover:text-primary/80">from mid to late winter</a>.</>,
          <><strong>Watch out:</strong> the deadly funeral bell grows on wood in winter too and can be mistaken for velvet foot. See <Link href="/compare/flammulina-velutipes-vs-galerina-marginata" className="text-primary underline hover:text-primary/80">how they differ</Link>.</>,
        ],
      },
    ],
  },
];

export default function MushroomForagingBySeasonPage() {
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
              By Priya Sharma &middot; March 2026 &middot; Dates rechecked December 22, 2026
            </p>
          </header>

          <p className="mt-6 rounded-lg border border-primary/30 bg-primary/5 p-3 text-base leading-relaxed text-foreground/80">
            <strong>Short answer:</strong> morels are seen most in April and May,
            chanterelles from July to October in North America (July to September in
            Europe), and porcini from August on. Some turn up earlier or later.
            September and October are the busiest months for many of the mushrooms below.
            Your area can differ.
          </p>

          <PoisonHelp />

          <SeasonTable caption="Months when popular wild mushrooms are seen most" head="Mushroom" rows={seasons} />

          <h2 className="mt-10 font-[family-name:var(--font-heading)] text-xl font-bold text-foreground">
            Deadly or poisonous, and out at the same time
          </h2>
          <p className="mt-2 text-base leading-relaxed text-foreground/80">
            Learn these before you pick anything. A date or a photo can never
            tell you that a wild mushroom is safe to eat.
          </p>
          <SeasonTable caption="Months when dangerous mushrooms are seen most" head="Dangerous" rows={dangers} />

          <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
            <strong>Where the months come from:</strong> we counted sightings on{" "}
            <a href="https://www.inaturalist.org" target="_blank" rel="noopener noreferrer" className="text-primary underline">
              iNaturalist
            </a>{" "}
            that other people had confirmed, up to December 21, 2026. Each range is the
            shortest run of months with two of every three sightings. It is not the first
            or last date. More people looking also means more sightings, so it does not
            show how many mushrooms grow. A star (*) means several kinds counted together. We give a range only where there are 100 or more sightings.
            See{" "}
            <a href="/guides/mushroom-foraging-by-season/sightings.json" className="text-primary underline">
              every count by month
            </a>
            , with a link to the exact search behind each one.
          </p>

          {parts.map((part) => (
            <section key={part.title} className="mt-12">
              <h2 className="font-[family-name:var(--font-heading)] text-xl font-bold text-foreground sm:text-2xl">
                {part.title}
              </h2>
              {part.months.map((m) => (
                <section key={m.name} className="mt-6">
                  <h3 className="font-[family-name:var(--font-heading)] text-lg font-bold text-foreground">
                    {m.name}
                  </h3>
                  {m.photo && (
                    <figure className="my-4">
                      {/* The limit sits on the div: globals.css sets max-width on every img. */}
                      <div className={m.photo.whole ? "mx-auto max-w-[350px]" : undefined}>
                        <img
                          src={m.photo.img}
                          alt={m.photo.alt}
                          className={`${m.photo.whole ? "aspect-[986/1187]" : "aspect-[4/3]"} w-full rounded-xl object-cover`}
                          loading="lazy"
                        />
                      </div>
                      <figcaption className="mt-2 text-center text-xs text-muted-foreground">
                        {m.photo.caption} Photo: {m.photo.by} /{" "}
                        <a href={`https://commons.wikimedia.org/wiki/File:${m.photo.file}`} target="_blank" rel="noopener noreferrer" className="text-primary underline">
                          Wikimedia Commons
                        </a>{" "}
                        (
                        {licenseLink(m.photo.license) ? (
                          <a href={licenseLink(m.photo.license)} target="_blank" rel="noopener noreferrer" className="text-primary underline">
                            {m.photo.license}
                          </a>
                        ) : (
                          m.photo.license
                        )}
                        ){m.photo.whole ? "" : ", cropped to fit"}
                      </figcaption>
                    </figure>
                  )}
                  <div className="space-y-3 text-base leading-relaxed text-foreground/80">
                    {m.text.map((t, i) => (
                      <p key={i}>{t}</p>
                    ))}
                    <p>
                      {(m.name.startsWith("December") ? ["December", "January", "February"] : [m.name]).map((x, i) => (
                        <span key={x}>
                          {i > 0 && " · "}
                          <Link href={`/season/${x.toLowerCase()}`} className="text-primary underline hover:text-primary/80">
                            All {x} mushrooms
                          </Link>
                        </span>
                      ))}
                    </p>
                  </div>
                </section>
              ))}
            </section>
          ))}

          <section className="mt-12 text-base leading-relaxed text-foreground/80">
            <h2 className="font-[family-name:var(--font-heading)] text-xl font-bold text-foreground">
              How to find the right week near you
            </h2>
            <ul className="mt-3 list-disc space-y-2 pl-5">
              <li>Go a few days after good rain. Dry weather can delay a whole season.</li>
              <li>Look higher up later. Mountains warm up later in spring than valleys.</li>
              <li>Write down the date and place each time you find something.</li>
              <li>Join a local mushroom club. Members know what is growing now.</li>
              <li>Check the rules first. Some parks do not allow picking.</li>
            </ul>
          </section>
        </article>
    </>
  );
}

function SeasonTable({ caption, head, rows }: { caption: string; head: string; rows: [string, string, string, string][] }) {
  return (
    <div className="mt-6 overflow-hidden rounded-xl border border-border">
      {/* break-normal: the site lets words break anywhere, which splits them in narrow columns. */}
      <table className="w-full text-left text-[13px] break-normal sm:text-sm">
        <caption className="sr-only">{caption}</caption>
        <thead className="bg-muted/50 text-foreground">
          <tr>
            <th className="p-2 font-semibold sm:p-3">{head}</th>
            <th className="p-2 font-semibold sm:p-3">North America</th>
            <th className="p-2 font-semibold sm:p-3">Europe</th>
          </tr>
        </thead>
        <tbody>
          {rows.map(([name, slug, na, eu]) => (
            <tr key={slug} className="border-t border-border align-top">
              <td className="p-2 sm:p-3">
                <Link href={sp(slug)} className="text-primary underline hover:text-primary/80">
                  {name}
                </Link>
              </td>
              <td className="p-2 text-foreground/80 sm:p-3">{na.split("|").map((x) => <span key={x} className="block">{x.split(/(?<=:) /).map((y) => <span key={y} className="mr-1 inline-block whitespace-nowrap">{y}</span>)}</span>)}</td>
              <td className={`${eu.length > 12 ? "" : "whitespace-nowrap "}p-2 text-foreground/80 sm:p-3`}>{eu}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
