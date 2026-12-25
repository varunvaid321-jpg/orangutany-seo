import type { Metadata } from "next";
import Link from "next/link";
import { SeasonPage, PoisonBox, seasonH2, seasonLink, seasonMetadata } from "@/components/articles/season-page";
import { FUNERAL_BELL_READY } from "@/lib/season-pages";

const info = {
  slug: "funeral-bell-look-alikes",
  title: "Funeral Bell Look-Alikes: 20 Mushrooms Compared",
  description: "The deadly Funeral Bell looks like many small brown mushrooms. See what differs, why single clues fail, and 20 side-by-side comparisons.",
  ready: FUNERAL_BELL_READY,
};
export const metadata: Metadata = seasonMetadata(info);

type Row = { name: string; pair: string; differs: string };
const groups: { title: string; intro: string; rows: Row[] }[] = [
  {
    title: "Brown mushrooms in groups on wood",
    intro: "These grow where the Funeral Bell grows, and sometimes on the same log.",
    rows: [
      { name: "Sheathed Woodtuft", pair: "galerina-marginata-vs-kuehneromyces-mutabilis", differs: "The closest double of all. Its stem has small scales below the ring. The Funeral Bell's stem has silky fibres. Both have brown spores." },
      { name: "Honey Fungus", pair: "armillaria-mellea-vs-galerina-marginata", differs: "White spores, not rusty brown. Usually larger, with a thick ring." },
      { name: "Velvet Shank", pair: "flammulina-velutipes-vs-galerina-marginata", differs: "White spores and no ring. But the Funeral Bell can lose its ring too." },
      { name: "Brick Cap", pair: "galerina-marginata-vs-hypholoma-lateritium", differs: "Purple-brown spores and a brick red cap." },
      { name: "Mica Cap", pair: "coprinellus-micaceus-vs-galerina-marginata", differs: "Very dark brown to black spores. Young caps carry shiny grains, which rain can wash off." },
      { name: "Golden Trumpet", pair: "galerina-marginata-vs-xeromphalina-campanella", differs: "White to pale buff spores, no ring, and small orange caps." },
      { name: "Pioppino", pair: "cyclocybe-aegerita-vs-galerina-marginata", differs: "Usually bigger and paler, with dark brown spores. Both have a ring and brown spores, so take care." },
      { name: "Shiitake", pair: "galerina-marginata-vs-lentinula-edodes", differs: "White spores and a much bigger, thicker cap." },
      { name: "Yellow-gilled Gymnopilus", pair: "galerina-marginata-vs-gymnopilus-luteofolius", differs: "Its rusty orange spores are close to the Funeral Bell's, so a spore print does not settle it." },
      { name: "Green-Staining Gymnopilus", pair: "galerina-marginata-vs-gymnopilus-viridans", differs: "Usually larger. The spore print is again close in colour." },
    ],
  },
  {
    title: "Small brown mushrooms in grass",
    intro: "The Funeral Bell feeds on wood, but buried wood can make it look as if it grows from soil.",
    rows: [
      { name: "Deadly Conocybe", pair: "conocybe-filaris-vs-galerina-marginata", differs: "This one is deadly too, with the same kind of poison and rusty brown spores. Telling the two apart does not make either safe." },
      { name: "Common Fieldcap", pair: "agrocybe-pediades-vs-galerina-marginata", differs: "A grassland mushroom with dark brown spores and usually no clear ring." },
    ],
  },
  {
    title: "Psilocybe mushrooms",
    intro: "These have dark purple-brown spores, and the Funeral Bell has rusty brown ones. But the Funeral Bell can grow right beside them, so a print from one mushroom says nothing about the next one.",
    rows: [
      ["Wavy Cap", "psilocybe-cyanescens"], ["Blue Ringer", "psilocybe-stuntzii"], ["Psilocybe allenii", "psilocybe-allenii"], ["Psilocybe azurescens", "psilocybe-azurescens"],
      ["Psilocybe caerulescens", "psilocybe-caerulescens"], ["Psilocybe cubensis", "psilocybe-cubensis"], ["Psilocybe mexicana", "psilocybe-mexicana"], ["Psilocybe tampanensis", "psilocybe-tampanensis"],
    ].map(([name, s]) => ({ name, pair: `galerina-marginata-vs-${s}`, differs: "" })),
  },
];
const ext = { target: "_blank", rel: "noopener noreferrer", className: seasonLink } as const;

export default function Page() {
  return (
    <SeasonPage info={info} scan={false} short={<>The closest double is the Sheathed Woodtuft, followed by honey fungus and velvet shank. The most useful single clue is a spore print: the Funeral Bell&apos;s is rusty brown. No single clue is enough, and none of them makes a wild mushroom safe to eat.</>}>
      <PoisonBox>
        <p>Call a poison centre right away, even if they feel fine. The first signs can take 10 hours or more. US: <a href="tel:18002221222" className="whitespace-nowrap font-semibold text-primary underline">1-800-222-1222</a>. Australia: <a href="tel:131126" className="whitespace-nowrap font-semibold text-primary underline">13 11 26</a>. New Zealand: <a href="tel:0800764766" className="whitespace-nowrap font-semibold text-primary underline">0800 764 766</a>.</p>
        <p>If they have collapsed, cannot be woken or have trouble breathing, call your emergency number now.</p>
      </PoisonBox>

      <h2 className={seasonH2}>What a Funeral Bell looks like</h2>
      <p>The <Link href="/mushrooms/galerina-marginata" className={seasonLink}>Funeral Bell</Link> (<em>Galerina marginata</em>) carries the same poisons as the death cap. Look for all of these together:</p>
      <ul className="list-disc space-y-1 pl-5">
        <li>a small cap, mostly 1.5 to 5 centimetres wide, honey yellow to brown, that turns paler as it dries</li>
        <li>gills that start yellowish and turn rusty brown</li>
        <li>a thin ring on the stem, which can fall off</li>
        <li>a stem that gets darker towards the bottom</li>
        <li>a rusty brown spore print</li>
        <li>dead wood of any kind of tree, sometimes buried</li>
      </ul>

      <h2 className={seasonH2}>Clues that fail</h2>
      <ul className="list-disc space-y-1 pl-5">
        <li><strong>&quot;It has no ring.&quot;</strong> Old Funeral Bells may have none left.</li>
        <li><strong>&quot;It is on hardwood.&quot;</strong> It grows on both hardwood and conifers.</li>
        <li><strong>&quot;It is the wrong season.&quot;</strong> Spring and fall are best, but it is found all year.</li>
        <li><strong>&quot;The others in the group were fine.&quot;</strong> Different mushrooms can grow side by side on one log.</li>
      </ul>

      {groups.map((g) => (
        <section key={g.title} className="space-y-3">
          <h2 className={seasonH2}>{g.title}</h2>
          <p>{g.intro}</p>
          <ul className={g.rows[0].differs ? "space-y-3" : "list-disc space-y-1 pl-5"}>
            {g.rows.map((r) => (
              <li key={r.pair} className={r.differs ? "rounded-lg border border-border p-3" : ""}>
                <Link href={`/compare/${r.pair}`} className={r.differs ? `${seasonLink} font-semibold` : seasonLink}>Funeral Bell and {r.name}</Link>
                {r.differs && <p className="mt-1">{r.differs}</p>}
              </li>
            ))}
          </ul>
        </section>
      ))}

      <p className="text-sm text-muted-foreground">
        Sources: <a href="https://www.mushroomexpert.com/galerina_marginata.html" {...ext}>MushroomExpert</a>, <a href="https://www.first-nature.com/fungi/galerina-marginata.php" {...ext}>First Nature</a>, <a href="https://mdc.mo.gov/discover-nature/field-guide/deadly-galerina" {...ext}>Missouri Department of Conservation</a>. Never eat a wild mushroom based on an app, a photo or an article.
      </p>
    </SeasonPage>
  );
}
