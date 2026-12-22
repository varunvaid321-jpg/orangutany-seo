import type { Metadata } from "next";
import Link from "next/link";

const title = "Mushroom Hunting Season: When to Find Morels, Chanterelles and Porcini";
const description =
  "Morels: April and May. Chanterelles: July to October. Porcini: August to November. Mushroom season month by month in North America and Europe, checked against sighting records.";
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

const sp = (slug: string) => `/mushrooms/${slug}`;

// Shortest run of months holding at least two thirds of research-grade iNaturalist sightings, checked Dec 22 2026.
// Morels, chanterelles, chicken of the woods, honey and velvet foot use the whole genus.
const seasons: [string, string, string, string][] = [
  ["Morels", "morchella-esculenta", "Apr–May", "Apr–May"],
  ["Lobster mushroom", "hypomyces-lactifluorum", "Jul–Sep", "Few records"],
  ["Chanterelles", "cantharellus-cibarius", "Jul–Oct", "Jul–Sep"],
  ["Chicken of the woods", "laetiporus-sulphureus", "Aug–Oct", "May–Sep"],
  ["Porcini", "boletus-edulis", "Aug–Nov", "Aug–Oct"],
  ["Giant puffball", "calvatia-gigantea", "Sep–Oct", "Aug–Oct"],
  ["Hen of the woods", "grifola-frondosa", "Sep–Oct", "Sep–Oct"],
  ["Honey mushrooms", "armillaria-mellea", "Sep–Dec", "Oct–Nov"],
  ["Oyster mushroom", "pleurotus-ostreatus", "Oct–Jan", "Oct–Dec"],
  ["Velvet foot", "flammulina-velutipes", "Oct–Jan", "Nov–Jan"],
];
const dangers: [string, string, string, string][] = [
  ["False morels", "gyromitra-esculenta", "Apr–May", "Apr–May"],
  ["Destroying angels", "amanita-virosa", "Jul–Sep", "Aug–Sep"],
  ["Death cap", "amanita-phalloides", "Nov–Jan", "Aug–Oct"],
  ["Funeral bell", "galerina-marginata", "Oct–Jan", "Oct–Dec"],
];

type Photo = { img: string; alt: string; caption: string; by: string; file: string; license: string };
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
        photo: { img: "/guides/mushroom-foraging-by-season/02.jpg", alt: "Scarlet elf cups on mossy sticks", caption: "Scarlet elf cups on mossy sticks.", by: "Ryane Snow", file: "Sarcoscypha_coccinea_74716.jpg", license: "CC BY-SA 3.0" },
        text: [
          <>Woods are still quiet. In Europe, bright red scarlet elf cups are at their best from February to April. They grow on damp, mossy sticks.</>,
        ],
      },
      {
        name: "April",
        photo: { img: "/guides/mushroom-foraging-by-season/03.jpg", alt: "Morel mushrooms coming up through the ground in spring", caption: "Morels in spring.", by: "A much better place", file: "Spring_morel_mushrooms.jpg", license: "CC BY-SA 3.0" },
        text: [
          <><L to="morchella-esculenta">Morels</L> start. Warm southern areas come first and cooler northern areas follow. Some kinds of morel grow in large numbers the spring after a forest fire.</>,
          <><strong>Watch out:</strong> poisonous <L to="gyromitra-esculenta">false morels</L> are out in the same two months. A true morel is completely hollow when you cut it from top to bottom. That is only one check, so have an expert look too.</>,
          <>In Europe, <L to="calocybe-gambosa">St. George&rsquo;s mushroom</L> appears in grassland in April and May. The poisonous <L to="inocybe-erubescens">deadly fibrecap</L> can grow nearby and look similar.</>,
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
        photo: { img: "/guides/mushroom-foraging-by-season/05.jpg", alt: "Golden chanterelles in a group on the forest floor", caption: "Chanterelles on the forest floor.", by: "Tom", file: "Cantharellus_cibarius_forest_group.jpg", license: "CC BY 4.0" },
        text: [
          <>The first <L to="cantharellus-cibarius">chanterelles</L> appear after rain, mostly in warmer areas. They grow near living trees and often come back to the same place each year.</>,
          <><strong>Watch out:</strong> the poisonous <L to="omphalotus-olearius">jack-o&rsquo;-lantern</L> is also orange. It has true, thin gills and usually grows in tight clumps on wood.</>,
        ],
      },
      {
        name: "July",
        photo: { img: "/guides/mushroom-foraging-by-season/06.jpg", alt: "Black trumpet mushrooms among leaves", caption: "Black trumpets.", by: "Marko Vainu", file: "Craterellus_cornucopioides_Eestis.JPG", license: "CC BY-SA 3.0" },
        text: [
          <>Chanterelles are now common in both North America and Europe. <L to="craterellus-cornucopioides">Black trumpets</L> begin too, but their dark color hides them in old leaves.</>,
          <>In North America, <L to="hypomyces-lactifluorum">lobster mushrooms</L> run from July to September. They are really one fungus growing over another mushroom.</>,
          <><strong>Watch out:</strong> white <L to="amanita-virosa">destroying angels</L> are out from July in North America. They are deadly.</>,
        ],
      },
      {
        name: "August",
        photo: { img: "/guides/mushroom-foraging-by-season/07.jpg", alt: "Giant puffball in a green meadow", caption: "A giant puffball in a meadow.", by: "Holger Krisp", file: "Riesenbovist_Calvatia_gigantea.JPG", license: "CC BY 3.0" },
        text: [
          <><L to="boletus-edulis">Porcini</L> season starts. <L to="calvatia-gigantea">Giant puffballs</L> show up in European fields, and in North America mostly from September.</>,
          <><strong>Watch out:</strong> a young <L to="amanita-phalloides">death cap</L> or destroying angel can look like a small puffball. Inside, a puffball is plain white all the way through. If you see the outline of a cap, stem or gills, it may be deadly.</>,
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
          <><strong>Watch out:</strong> the deadly <L to="galerina-marginata">funeral bell</L> starts now. It is small and brown, and it grows on wood, just like some mushrooms people pick.</>,
        ],
      },
      {
        name: "November",
        photo: { img: "/guides/mushroom-foraging-by-season/10.jpg", alt: "Oyster mushrooms in layers on a dead tree", caption: "Oyster mushrooms on dead wood.", by: "Dominicus Johannes Bergsma", file: "Gewone_oesterzwam_(Pleurotus_ostreatus)_31-12-2020_(d.j.b.)_03.jpg", license: "CC BY-SA 4.0" },
        text: [
          <><L to="pleurotus-ostreatus">Oyster mushrooms</L> do well in the cold and grow on dead wood. Purple blewits are at their best in October and November in Europe.</>,
          <><strong>Watch out:</strong> the death cap season in North America runs from November to January. Many are on the west coast, once the winter rain begins.</>,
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
          <><L to="flammulina-velutipes">Velvet foot</L> can grow in near-freezing weather. Oyster mushrooms return in mild spells. In California, candy caps are at their best from December to February.</>,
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
            <strong>Short answer:</strong> morels grow in April and May.
            Chanterelles start in July. Porcini start in August. September and
            October are the busiest months for most of the mushrooms below.
          </p>

          <SeasonTable caption="Main months for popular wild mushrooms" head="Mushroom" rows={seasons} />

          <h2 className="mt-10 font-[family-name:var(--font-heading)] text-xl font-bold text-foreground">
            Deadly or poisonous, and out at the same time
          </h2>
          <p className="mt-2 text-base leading-relaxed text-foreground/80">
            Learn these before you pick anything. A date or a photo can never
            tell you that a wild mushroom is safe to eat.
          </p>
          <SeasonTable caption="Main months for dangerous mushrooms" head="Dangerous" rows={dangers} />

          <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
            <strong>Where the months come from:</strong> each range covers at least
            two of every three checked sightings on{" "}
            <a href="https://www.inaturalist.org" target="_blank" rel="noopener noreferrer" className="text-primary underline">
              iNaturalist
            </a>{" "}
            in December 2026. You can still find these mushrooms outside those
            months. Your area may be earlier or later, because North America and
            Europe are large and the weather changes each year.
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
                      <img
                        src={m.photo.img}
                        alt={m.photo.alt}
                        className="aspect-[4/3] w-full rounded-xl object-cover"
                        loading="lazy"
                      />
                      <figcaption className="mt-2 text-center text-xs text-muted-foreground">
                        {m.photo.caption} Photo: {m.photo.by} /{" "}
                        <a href={`https://commons.wikimedia.org/wiki/File:${m.photo.file}`} target="_blank" rel="noopener noreferrer" className="text-primary underline">
                          Wikimedia Commons
                        </a>{" "}
                        ({m.photo.license})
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
      <table className="w-full text-left text-sm">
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
              <td className="whitespace-nowrap p-2 text-foreground/80 sm:p-3">{na}</td>
              <td className="whitespace-nowrap p-2 text-foreground/80 sm:p-3">{eu}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
