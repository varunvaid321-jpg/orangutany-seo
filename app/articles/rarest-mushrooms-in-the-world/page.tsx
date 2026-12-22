import { Metadata } from "next";
import Link from "next/link";
import { CtaBlock } from "@/components/shared/cta-block";

export const metadata: Metadata = {
  title: "10 Rarest Mushrooms in the World (Photos + Where They Grow)",
  description:
    "There is no official rarest mushroom. The devil's cigar is a strong candidate, recorded only in Texas, Oklahoma and Japan. See 10 rare mushrooms with photos, where they grow and their Red List status.",
  alternates: { canonical: "/articles/rarest-mushrooms-in-the-world" },
  openGraph: {
    title: "10 Rarest Mushrooms in the World (Photos + Where They Grow)",
    description:
      "Mushrooms known from a handful of places, mushrooms in serious decline, and a few that are only rare in some countries. With photos and Red List status.",
    images: [
      {
        url: "/articles/rarest-mushrooms-in-the-world/03-wrinkled-peach.jpg",
        width: 3264,
        height: 2448,
        alt: "Rhodotus palmatus, the Wrinkled Peach mushroom, showing its stunning pink net-veined cap",
      },
    ],
  },
};

const breadcrumbJsonLd = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    {
      "@type": "ListItem",
      position: 1,
      name: "Home",
      item: "https://guide.orangutany.com",
    },
    {
      "@type": "ListItem",
      position: 2,
      name: "Articles",
      item: "https://guide.orangutany.com/articles",
    },
    {
      "@type": "ListItem",
      position: 3,
      name: "Rarest Mushrooms in the World",
      item: "https://guide.orangutany.com/articles/rarest-mushrooms-in-the-world",
    },
  ],
};

const articleJsonLd = {
  "@context": "https://schema.org",
  "@type": "Article",
  headline: "The 10 Rarest Mushrooms in the World (With Photos)",
  description:
    "Mushrooms known from a handful of places, mushrooms in serious decline, and a few that are only rare in some countries. With photos and Red List status.",
  author: {
    "@type": "Person",
    name: "Elena Marchetti",
    url: "https://guide.orangutany.com/authors/elena-marchetti",
  },
  publisher: {
    "@type": "Organization",
    name: "Orangutany",
    url: "https://orangutany.com",
  },
  datePublished: "2026-03-10",
  dateModified: "2026-12-22",
  mainEntityOfPage: {
    "@type": "WebPage",
    "@id":
      "https://guide.orangutany.com/articles/rarest-mushrooms-in-the-world",
  },
  image:
    "https://guide.orangutany.com/articles/rarest-mushrooms-in-the-world/03-wrinkled-peach.jpg",
};

const IMG = "/articles/rarest-mushrooms-in-the-world";
const RED = "https://redlist.info/iucn/species_view";

type Rare = {
  name: string;
  latin: string;
  href?: string;
  where: string;
  status: string;
  text: string[];
  img: string;
  alt: string;
  caption: string;
  photo: { by: string; url: string; license: string; site: string };
  sources: { label: string; url: string }[];
};

const commons = (by: string, file: string, license: string) => ({
  by,
  url: `https://commons.wikimedia.org/wiki/File:${file}`,
  license,
  site: "Wikimedia Commons",
});

const groups: { title: string; intro: string; items: Rare[] }[] = [
  {
    title: "Known from very few places",
    intro: "These have been recorded in only a few parts of the world, or in one.",
    items: [
      {
        name: "Devil's Cigar (Texas Star)",
        latin: "Chorioactis geaster",
        where: "Texas, Oklahoma and Japan",
        status: "Not yet assessed",
        text: [
          "It starts as a dark brown, cigar-shaped pod. When it is ready, the pod splits into a star and lets out a puff of spores, sometimes with a hiss you can hear.",
          "For more than a century its only American records came from Texas. In January 2017 it was collected in southeast Oklahoma too. The only other country where it is known is Japan. DNA work suggests the American and Japanese lines separated about 19 million years ago.",
          "It is easier to find than its fame suggests if you live in the right part of Texas, where it grows on dead cedar elm. Texas made it the state mushroom in 2021.",
        ],
        img: "01-devils-cigar.jpg",
        alt: "Devil's cigar mushroom split open into a star on the forest floor",
        caption: "A devil's cigar after it has split into a star.",
        photo: commons("Human Bean", "Chorioactis_geaster_167775967.jpg", "CC BY 4.0"),
        sources: [
          { label: "First Oklahoma record", url: "https://ojs.library.okstate.edu/osu/index.php/ONPR/article/view/7401" },
          { label: "Fort Worth Botanic Garden", url: "https://fwbg.org/2021/06/07/texas-star-mushroom/" },
        ],
      },
      {
        name: "SpongeBob Mushroom",
        latin: "Spongiforma squarepantsii",
        where: "One national park in Malaysian Borneo",
        status: "Endangered",
        text: [
          "An orange, sponge-like mushroom with no cap or stem. Scientists named it after SpongeBob SquarePants in 2011.",
          "It is confirmed from a single rainforest park in Sarawak. A second report from mainland Malaysia has not been confirmed. Nobody knows how many there are, but the forest around the park is being lost to logging and farming.",
        ],
        img: "05-spongebob-mushroom.jpg",
        alt: "SpongeBob mushroom, an orange sponge-like mass, collected in Borneo",
        caption: "The SpongeBob mushroom, collected in Borneo.",
        photo: commons("Tom Bruns", "Spongiforma_squarepantsii_151595.jpg", "CC BY-SA 3.0"),
        sources: [{ label: "Red List assessment, 2019", url: `${RED}/519524/` }],
      },
      {
        name: "Noble Polypore",
        latin: "Bridgeoporus nobilissimus",
        where: "Washington, Oregon and northern California",
        status: "Critically Endangered",
        text: [
          "A huge, shaggy bracket that grows at the base of very old fir trees and lives for many years. Moss and small plants often grow on top.",
          "Fewer than 25 places with a living bracket were known when it was assessed in 2015, most with only one or two. Its old fir forests have been cut and replaced by other trees.",
        ],
        img: "11-noble-polypore.jpg",
        alt: "Noble polypore, a large pale bracket with green moss on top, at the base of an old tree",
        caption: "A noble polypore with moss growing on top.",
        photo: { by: "Chael Thomas", url: "https://www.inaturalist.org/observations/25987578", license: "CC BY-SA 4.0", site: "iNaturalist" },
        sources: [{ label: "Red List assessment, 2015", url: `${RED}/436295/` }],
      },
      {
        name: "Ferla Mushroom",
        latin: "Pleurotus nebrodensis",
        where: "Sicily and mainland Greece",
        status: "Endangered (first listed as Critically Endangered)",
        text: [
          "A pale oyster mushroom relative from high mountain pastures. It was long thought to live only in Sicily. It has since been confirmed on a few mountains in Greece.",
          "People pick it because it is good to eat, often before it has dropped its spores. Specialists counted fewer than 150 mature mushrooms in Sicily, where picking is now restricted.",
        ],
        img: "07-ferla-mushroom.jpg",
        alt: "Ferla mushroom growing in mountain grassland in Greece",
        caption: "A wild ferla mushroom in Greece.",
        photo: commons("Tasos266", "Pleurotus_nebrodensis_in_Chelmos_mountain.jpg", "CC BY-SA 4.0"),
        sources: [
          { label: "IUCN Mediterranean plant specialists", url: "https://iucn-mpsg.org/species/39" },
          { label: "Conservation review, 2022", url: "https://www.mdpi.com/2673-9976/15/1/14" },
        ],
      },
    ],
  },
  {
    title: "Found more widely, but in serious decline",
    intro: "These live across larger areas, but their numbers are falling fast enough to be on the global Red List of threatened species.",
    items: [
      {
        name: "Loyo",
        latin: "Butyriboletus loyo",
        where: "South-central and southern Chile",
        status: "Endangered",
        text: [
          "A big, wine-red bolete with yellow pores that can weigh up to 5 kilograms. It grows with southern beech trees and is a traditional food in Chile.",
          "About 20 places are known. Its numbers are thought to have fallen by more than half in 50 years, from heavy picking, forest loss and fire.",
        ],
        img: "12-loyo.jpg",
        alt: "Loyo, a large wine-red bolete with yellow pores, on a forest floor in Chile",
        caption: "A loyo in Chile.",
        photo: { by: "Pablo Silva", url: "https://www.inaturalist.org/observations/211069808", license: "CC BY 4.0", site: "iNaturalist" },
        sources: [{ label: "Red List assessment, 2019", url: `${RED}/247671/` }],
      },
      {
        name: "Agarikon",
        latin: "Laricifomes officinalis, also called Fomitopsis officinalis",
        where: "Old conifer forests across the Northern Hemisphere",
        status: "Endangered",
        text: [
          "A chalky white bracket that can grow more than 50 centimetres long on old larch and other conifers.",
          "It is found in North America, Europe, Asia and Morocco, but rarely in any of them. The Red List estimates a past fall of 70 to 75 percent, caused by the loss of old forests and by collecting it for traditional medicine.",
        ],
        img: "10-agarikon.jpg",
        alt: "Agarikon, a large white bracket fungus on a conifer trunk",
        caption: "An agarikon on a conifer.",
        photo: commons("Nina Filippova", "Laricifomes_officinalis_502360207.jpg", "CC BY 4.0"),
        sources: [{ label: "Red List assessment, 2019", url: `${RED}/297501` }],
      },
      {
        name: "Caterpillar Fungus",
        latin: "Ophiocordyceps sinensis",
        href: "/mushrooms/ophiocordyceps-sinensis",
        where: "Bhutan, southwestern China, northern India and Nepal",
        status: "Vulnerable",
        text: [
          "It infects ghost moth caterpillars underground, then sends up a thin brown stalk. It lives in high grassland, about 3,000 to 5,000 metres up.",
          "It is not rare in the way the devil's cigar is: many people earn money by collecting it. The worry is the speed of the decline. The Red List suspects a fall of more than 30 percent in 15 years.",
        ],
        img: "02-caterpillar-fungus.jpg",
        alt: "Freshly dug caterpillar fungus showing caterpillar bodies and thin stalks",
        caption: "Freshly dug caterpillar fungus.",
        photo: commons("Fumikas Sagisavas", "Freshly_unearthed_Cordyceps_sinensis.jpg", "CC0"),
        sources: [{ label: "Red List assessment, 2019", url: `${RED}/504340` }],
      },
    ],
  },
  {
    title: "Rare in some places, common in others",
    intro: "These appear on many rarest-mushroom lists. Whether they are rare depends on where you live.",
    items: [
      {
        name: "Wrinkled Peach",
        latin: "Rhodotus palmatus",
        where: "Europe, North America, North Africa and parts of Asia",
        status: "Near Threatened",
        text: [
          "A pink mushroom with a net of raised wrinkles, found on fallen elm and other hardwoods.",
          "It is considered fairly common in the United Kingdom and has been found at 170 places in the Netherlands, but Norway and Sweden each have 15 or fewer. Diseases that kill elm and ash are expected to leave it with less wood to grow on.",
        ],
        img: "03-wrinkled-peach.jpg",
        alt: "Wrinkled peach mushroom with a pink, net-veined cap on dead wood",
        caption: "A wrinkled peach on dead wood.",
        photo: commons("Dan Molter", "Rhodotus_palmatus2.jpg", "CC BY-SA 3.0"),
        sources: [{ label: "Red List assessment, 2019", url: `${RED}/200961/` }],
      },
      {
        name: "Bleeding Tooth",
        latin: "Hydnellum peckii",
        href: "/mushrooms/hydnellum-peckii",
        where: "North America, Europe and parts of Asia",
        status: "Not yet assessed",
        text: [
          "Young ones push out drops of thick red liquid, which is how it got its name.",
          "It looks like it should be rare, but Sweden alone has thousands of records. In other parts of Europe, such as the Netherlands and the Czech Republic, it has become hard to find.",
        ],
        img: "06-bleeding-tooth.jpg",
        alt: "Bleeding tooth fungus with bright red drops on a white cap",
        caption: "A young bleeding tooth with red drops.",
        photo: commons("Holger Krisp", "Scharfer_Korkstacheling_Hydnellum_peckii.jpg", "CC BY 3.0"),
        sources: [{ label: "GBIF records", url: "https://www.gbif.org/species/2522210" }, { label: "Wikipedia", url: "https://en.wikipedia.org/wiki/Hydnellum_peckii" }],
      },
      {
        name: "Sky Blue Mushroom",
        latin: "Entoloma hochstetteri",
        where: "New Zealand",
        status: "Not yet assessed",
        text: [
          "A small, bright blue mushroom from New Zealand forests. It is pictured on the country's $50 note.",
          "It is a rare sight for the rest of the world, but not for New Zealand, where thousands of records exist. Similar blue mushrooms have been reported from India and Australia, and it is not clear that they are the same species.",
        ],
        img: "04-blue-mushroom.jpg",
        alt: "Sky blue mushroom growing on moss in a New Zealand forest",
        caption: "A sky blue mushroom in New Zealand.",
        photo: commons("Steve Olsen", "Entoloma_Hochstetteri.jpg", "CC BY 2.0"),
        sources: [{ label: "GBIF records", url: "https://www.gbif.org/species/2539706" }, { label: "Wikipedia", url: "https://en.wikipedia.org/wiki/Entoloma_hochstetteri" }],
      },
    ],
  },
];

const link = "text-primary underline hover:text-primary/80";
const slugOf = (r: Rare) => r.img.replace(/^\d+-|\.jpg$/g, "");
const starts = groups.map((_, i) =>
  groups.slice(0, i).reduce((n, g) => n + g.items.length, 0)
);

export default function RarestMushroomsPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(breadcrumbJsonLd),
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(articleJsonLd),
        }}
      />

      <article className="mx-auto max-w-3xl px-6 py-8">
        {/* ── Breadcrumb ── */}
        <nav
          className="mb-6 text-xs text-muted-foreground"
          aria-label="Breadcrumb"
        >
          <ol className="flex items-center gap-1">
            <li>
              <Link href="/" className="hover:text-foreground">
                Home
              </Link>
            </li>
            <li>/</li>
            <li>
              <Link href="/articles" className="hover:text-foreground">
                Articles
              </Link>
            </li>
            <li>/</li>
            <li className="text-foreground/60">
              Rarest Mushrooms in the World
            </li>
          </ol>
        </nav>

        <header>
          <h1 className="font-[family-name:var(--font-heading)] text-2xl font-bold text-foreground sm:text-3xl">
            10 of the Rarest Mushrooms in the World
          </h1>
          <p className="mt-2 text-xs text-muted-foreground">
            By{" "}
            <Link
              href="/authors/elena-marchetti"
              className="text-primary hover:underline"
            >
              Elena Marchetti
            </Link>{" "}
            &middot; March 10, 2026 &middot; Facts rechecked December 22, 2026
          </p>
        </header>

        {/* ── Short answer ── */}
        <section className="mt-6 space-y-4 text-base leading-relaxed text-foreground/80">
          <p className="rounded-lg border border-primary/30 bg-primary/5 p-3">
            <strong>Short answer:</strong> nobody can name one rarest mushroom,
            because most fungi have never been counted. A strong candidate is the
            devil&apos;s cigar (<em>Chorioactis geaster</em>), recorded only in
            Texas, Oklahoma and Japan. The noble polypore (
            <em>Bridgeoporus nobilissimus</em>) of the American west coast is
            Critically Endangered, the highest risk level for a living wild
            species.
          </p>
          <p>
            Here are ten mushrooms often called rare, grouped by why. The numbers
            are for finding your place, not a ranking.
          </p>
        </section>

        <div className="mt-6 overflow-hidden rounded-xl border border-border">
          <table className="w-full text-left text-sm">
            <thead className="bg-muted/50 text-foreground">
              <tr>
                <th className="p-2 font-semibold sm:p-3">Mushroom</th>
                <th className="p-2 font-semibold sm:p-3">Where, and Red List status</th>
              </tr>
            </thead>
            <tbody>
              {groups.flatMap((g) => g.items).map((r) => (
                <tr key={r.latin} className="border-t border-border align-top">
                  <td className="p-2 sm:p-3">
                    <a href={`#${slugOf(r)}`} className={link}>
                      {r.name.replace(/ \(.*/, "")}
                    </a>
                  </td>
                  <td className="p-2 text-foreground/80 sm:p-3">
                    {r.where}
                    <br />
                    <span className="text-muted-foreground">
                      {r.status.replace(/ \(.*/, "")}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {groups.map((g, gi) => (
          <section key={g.title} className="mt-12">
            <h2 className="font-[family-name:var(--font-heading)] text-xl font-bold text-foreground">
              {g.title}
            </h2>
            <p className="mt-2 text-base leading-relaxed text-foreground/80">
              {g.intro}
            </p>
            {g.items.map((r, i) => (
              <section key={r.latin} id={slugOf(r)} className="mt-8 scroll-mt-20">
                <h3 className="font-[family-name:var(--font-heading)] text-lg font-bold text-foreground">
                  {starts[gi] + i + 1}. {r.name}
                </h3>
                <p className="text-sm text-muted-foreground">
                  <em>{r.latin}</em>
                </p>
                <figure className="my-4">
                  <img
                    src={`${IMG}/${r.img}`}
                    alt={r.alt}
                    className="aspect-[4/3] w-full rounded-xl object-cover"
                    loading={gi + i === 0 ? "eager" : "lazy"}
                  />
                  <figcaption className="mt-2 text-center text-xs text-muted-foreground">
                    {r.caption} Photo: {r.photo.by} /{" "}
                    <a href={r.photo.url} target="_blank" rel="noopener noreferrer" className={link}>
                      {r.photo.site}
                    </a>{" "}
                    ({r.photo.license})
                  </figcaption>
                </figure>
                <div className="space-y-3 text-base leading-relaxed text-foreground/80">
                  <p>
                    <strong>Where:</strong> {r.where}
                    <br />
                    <strong>Red List:</strong> {r.status}
                  </p>
                  {r.text.map((t) => (
                    <p key={t}>{t}</p>
                  ))}
                  <p className="text-sm text-muted-foreground">
                    {r.href && (
                      <>
                        <Link href={r.href} className={link}>
                          {r.name} guide
                        </Link>
                        {" · "}
                      </>
                    )}
                    {r.sources.length > 1 ? "Sources: " : "Source: "}
                    {r.sources.map((x, n) => (
                      <span key={x.url}>
                        {n > 0 && ", "}
                        <a href={x.url} target="_blank" rel="noopener noreferrer" className={link}>
                          {x.label}
                        </a>
                      </span>
                    ))}
                  </p>
                </div>
              </section>
            ))}
          </section>
        ))}

        <section className="mt-12 space-y-4 text-base leading-relaxed text-foreground/80">
          <h2 className="font-[family-name:var(--font-heading)] text-xl font-bold text-foreground">
            Why nobody can name the rarest one
          </h2>
          <p>
            About 155,000 kinds of fungi have names, out of an estimated 2.5
            million. By March 2025 only 1,300 had been checked for the{" "}
            <a
              href="https://iucn.org/press-release/202503/first-1000-fungi-iucn-red-list-reveal-growing-threats-iucn-red-list"
              target="_blank"
              rel="noopener noreferrer"
              className={link}
            >
              global Red List
            </a>
            , and at least 411 of those were at risk of extinction. The rarest
            mushroom may be one that nobody has described yet.
          </p>
          <p>
            Read more about{" "}
            <Link href="/articles/what-makes-mushroom-rare" className={link}>
              what makes a mushroom rare
            </Link>
            , or see{" "}
            <Link href="/articles/most-expensive-mushrooms" className={link}>
              the most expensive mushrooms
            </Link>
            , which are not always the rarest.
          </p>
          <p>
            If you think you have found a rare mushroom, take photos and leave it
            where it is. Never eat a wild mushroom because it matches a photo.
          </p>
        </section>

        <div className="mt-12">
          <CtaBlock ctaType="try-app" variant="card" />
        </div>
      </article>
    </>
  );
}
