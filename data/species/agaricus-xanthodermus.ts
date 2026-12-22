import { SpeciesRecord } from "@/lib/types";

const species: SpeciesRecord = {
  slug: "agaricus-xanthodermus",
  commonName: "Yellow Stainer",
  scientificName: "Agaricus xanthodermus",
  taxonomy: {
    kingdom: "Fungi",
    phylum: "Basidiomycota",
    class: "Agaricomycetes",
    order: "Agaricales",
    family: "Agaricaceae",
    genus: "Agaricus",
  },
  summary:
    "A toxic white mushroom that causes most wild mushroom poisonings in Victoria, Australia. It looks very similar to field mushrooms and shop-bought mushrooms. Its flesh often stains bright yellow, but no stain or smell can show that a mushroom is safe.",
  description:
    "Agaricus xanthodermus causes most poisonings from wild mushrooms in the Australian state of Victoria, according to the state health department. It looks very similar to the mushrooms people buy in supermarkets.\n\nThe Yellow Stainer grows in gardens, parks, grassy roadsides, under hedgerows and beside compost heaps. It fruits from summer through autumn, often in large groups. It is a white Agaricus with pink-to-brown gills and a ring on the stem.\n\nThe cap and the base of the stem often turn bright yellow where they are damaged, and the smell is often described as ink, phenol or iodine. Both can be weak or missing, and other Agaricus species can also turn yellow. These are descriptions of the species, not tests: they cannot show that a mushroom is safe to eat. Victoria's health department says there is no home test that separates safe mushrooms from poisonous ones.",
  identification: {
    cap: "5–15 cm across, initially domed or squarish (a slightly boxy shape when young is characteristic), expanding to convex then flat. White to off-white, sometimes with faint grey-brown tones at the center. Surface smooth to slightly scaly. Often stains bright chrome-yellow where damaged, though the stain can be weak or missing.",
    gills:
      "Free from the stem. White when very young, turning pink, then chocolate-brown, and finally dark brown-black as spores mature. Crowded and thin. Edible Agaricus species go through the same colors.",
    stem: "6–15 cm tall, 1–2 cm wide, white, smooth above the ring. Has a prominent membranous ring (annulus) on the upper half. The flesh at the very base often turns bright chrome-yellow when damaged. A base that does not turn yellow does not make a mushroom safe.",
    sporePrint: "Dark chocolate-brown to purplish-brown.",
    odor: "Unpleasant chemical smell — described as ink, phenol, carbolic acid, or Indian ink. It can be faint or missing, and a pleasant smell does not make a mushroom safe.",
  },
  habitat:
    "Disturbed ground, lawns and grassy places. Gardens, lawns, parks, playing fields, roadsides, hedgerows, churchyards, wood chip mulch, compost heaps. Also found in mixed woodland edges and under cypresses. Common in towns and suburbs.",
  season:
    "About June to October in Britain and Ireland, and in autumn in southern Australia. In warm climates it can fruit over winter. Often grows in groups or fairy rings.",
  range:
    "Widespread in Europe and North America, and also found in North Africa and southern Africa. It was introduced to Australia, where it causes most wild mushroom poisonings in the state of Victoria.",
  lookAlikes: [
    {
      name: "Horse Mushroom (Agaricus arvensis)",
      slug: "agaricus-arvensis",
      image: "lookalike-arvensis.jpg",
      distinction:
        "Also stains slightly yellowish, but the color is a dull ochre-yellow, not the intense chrome-yellow of the Yellow Stainer. It is usually described as smelling of anise, not chemicals, and the base of the stem does not usually turn chrome-yellow. Stain and smell cannot prove which one you have.",
      externalUrl:
        "https://www.inaturalist.org/taxa/58699-Agaricus-arvensis",
      externalSource: "iNaturalist",
    },
    {
      name: "Field Mushroom (Agaricus campestris)",
      slug: "agaricus-campestris",
      image: "lookalike-campestris.jpg",
      distinction:
        "Usually shows no strong yellow stain and has a mild mushroom smell. Neither proves which mushroom you have. Typically smaller (cap 3–10 cm), with a thinner, more fragile ring. Grows in pastures grazed by horses or cattle rather than gardens.",
      externalUrl:
        "https://www.inaturalist.org/taxa/143563-Agaricus-campestris",
      externalSource: "iNaturalist",
    },
    {
      name: "Button Mushroom (Agaricus bisporus)",
      slug: "agaricus-bisporus",
      image: "lookalike-bisporus.jpg",
      distinction:
        "The cultivated supermarket mushroom. No yellow staining. Mild, pleasant smell. In the wild it's rarely encountered because it's almost entirely a commercially grown species. A white mushroom in a garden is not a shop mushroom, even if it looks the same.",
      externalUrl:
        "https://en.wikipedia.org/wiki/Agaricus_bisporus",
      externalSource: "Wikipedia",
    },
    {
      name: "Destroying Angel (Amanita virosa)",
      slug: "amanita-virosa",
      distinction:
        "Deadly. An all-white mushroom that can be mistaken for a white Agaricus, above all when young. Its gills stay white, its spore print is white, and it has a cup (volva) at the base that can be hidden in the soil. A mushroom that is not a Yellow Stainer could be something far worse.",
      externalUrl: "https://www.inaturalist.org/taxa/58685-Amanita-virosa",
      externalSource: "iNaturalist",
    },
  ],
  edibility: "toxic",
  edibilityNote:
    "TOXIC. Can cause nausea, vomiting, diarrhea and stomach cramps, usually within 30 minutes to 2 hours. Do not eat it. If someone has eaten a wild mushroom and may be ill, call your poison centre now. Do not wait for symptoms. It is easily confused with edible species, and the absence of a yellow stain or chemical smell does not make a mushroom safe.",
  gbifKey: 5243412,
  stories: [
    {
      title: "The Leading Cause of Wild Mushroom Poisoning in Victoria",
      text: "Victoria's health department says the Yellow Stainer causes most poisonings from eating wild fungi in the state. It grows in lawns and gardens, looks very similar to shop-bought mushrooms and field mushrooms, and in urban areas is much more common than edible mushrooms. The department also says there is no home test that separates safe mushrooms from poisonous ones.",
      location: "Victoria, Australia",
      source: "Victorian Department of Health",
      sourceUrl: "https://www.health.vic.gov.au/health-advisories/poisonous-mushrooms-growing-victoria",
    },
  ],
  seoQueries: [
    "yellow stainer mushroom identification",
    "agaricus xanthodermus poisonous",
    "yellow staining mushroom in garden",
    "how to tell yellow stainer from field mushroom",
    "mushroom turns yellow when scratched",
    "yellow stainer vs horse mushroom",
    "is agaricus xanthodermus poisonous",
    "white mushroom yellow base toxic",
    "yellow stainer mushroom symptoms",
    "poisonous mushroom that looks like button mushroom",
    "mushroom smells like chemicals",
    "yellow stainer mushroom Australia",
    "agaricus xanthodermus look alikes",
    "mushroom poisoning garden UK",
  ],
  funFacts: [
    "Agaricus xanthodermus causes most poisonings from eating wild fungi in the Australian state of Victoria, according to the state health department.",
    "Its smell is often compared to ink, iodine or disinfectant, and it gets stronger when the mushroom is cooked. Not everyone can smell it.",
    "Some field guides say a few people can eat it without getting ill. Nobody can know that in advance, so it is still a poisonous mushroom.",
    "The species name 'xanthodermus' literally means 'yellow skin' in Greek (xanthos = yellow, derma = skin).",
  ],
  images: [
    {
      filename: "inat-144785717.jpg",
      alt: "Yellow Stainer in the field",
      source: "iNaturalist",
      sourceUrl: "https://www.inaturalist.org/photos/144785717",
      author: "Anisha Kumra",
      license: "CC BY 4.0",
      licenseUrl: "https://creativecommons.org/licenses/by/4.0/",
    },
    {
      filename: "inat-29713843.jpg",
      alt: "Yellow Stainer in the field",
      source: "iNaturalist",
      sourceUrl: "https://www.inaturalist.org/photos/29713843",
      author: "Cindy Trubovitz",
      license: "CC BY-SA 4.0",
      licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/",
    },
    {
      filename: "03-base-cut.jpg",
      alt: "Cross-section of Agaricus xanthodermus stem base showing chrome-yellow staining in flesh",
      source: "Wikimedia Commons",
      sourceUrl:
        "https://commons.wikimedia.org/wiki/File:Agaricus_xanthodermus_section.jpg",
      author: "Archenzo",
      license: "CC BY-SA 3.0",
      licenseUrl: "https://creativecommons.org/licenses/by-sa/3.0",
    },
  ],
};

export default species;
