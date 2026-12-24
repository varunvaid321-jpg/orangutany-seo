import { SpeciesRecord } from "@/lib/types";

const species: SpeciesRecord = {
  slug: "agaricus-campestris",
  commonName: "Field Mushroom",
  scientificName: "Agaricus campestris",
  taxonomy: {
    kingdom: "Fungi",
    phylum: "Basidiomycota",
    class: "Agaricomycetes",
    order: "Agaricales",
    family: "Agaricaceae",
    genus: "Agaricus",
  },
  summary:
    "A white mushroom of pastures and lawns, with gills that start pink and turn dark brown. It is widely eaten, but it has poisonous look-alikes, some of them deadly. No photo, and no single feature, can show that one is safe to eat.",
  description:
    "The Field Mushroom grows in grass: pastures, playing fields, parks and lawns, often in groups or fairy rings after rain. It is a close relative of the button mushroom sold in shops (Agaricus bisporus), but it is a different species.\n\nIt has a white cap, gills that start deep pink and turn dark brown, a thin ring on the stem that often falls off, and no cup at the base.\n\nYoung mushrooms are the most dangerous to judge. Before the cap opens, the gills are hidden, and a young Destroying Angel or Death Cap can look much the same. Those two have white gills, a white spore print and a cup (volva) at the base, which can stay hidden in the soil. In lawns, the poisonous Yellow Stainer is another common mix-up. Pink gills do not make a mushroom safe. Never eat one unless an expert who has it in hand has identified it.",
  identification: {
    cap: "3–10 cm across. Starts as a smooth white dome, opens to a broad convex shape, sometimes flattening with age. Surface is dry, white to cream, occasionally developing fine brownish scales in the center. Feels silky when young.",
    gills: "Deep pink at first, then dark brown and nearly black as the spores ripen. Closely spaced and free (not attached to the stem). Pink or brown gills do not make a mushroom safe: other poisonous mushrooms have them too.",
    stem: "3–10 cm tall, white, sturdy but not bulky. Has a thin, fragile ring partway up that often disappears with age. No cup (volva) at the base. A Death Cap or Destroying Angel has one, but it can break off or stay in the soil.",
    sporePrint: "Dark chocolate brown.",
    odor: "Mild, like shop-bought mushrooms.",
  },
  habitat:
    "Grass in pastures, meadows, lawns, playing fields and parks. It feeds on dead plant matter in the soil. Rare in woodland.",
  season:
    "About June to October in Britain and Ireland, mostly from late summer on and after rain.",
  range:
    "Europe, Asia, northern and southern Africa, Australia, New Zealand and North America. In North America, several very similar species have been given this name, and its true range there is uncertain.",
  lookAlikes: [
    {
      name: "Death Cap (Amanita phalloides)",
      slug: "amanita-phalloides",
      image: "lookalike-phalloides.jpg",
      distinction:
        "Deadly. Young ones can look like young white Agaricus. Its gills stay white, its spore print is white, and it has a cup (volva) at the base that can be hidden in the soil. It usually grows near oaks and other trees, which can stand in lawns and parks.",
      externalUrl: "https://www.inaturalist.org/taxa/52135-Amanita-phalloides",
      externalSource: "iNaturalist",
    },
    {
      name: "Destroying Angel (Amanita virosa)",
      slug: "amanita-virosa",
      distinction:
        "Deadly. All white, and easy to mistake for a young Field Mushroom before the gills show. Its gills stay white, its spore print is white, and it has a cup (volva) at the base that can be hidden in the soil. It grows with trees, including trees beside grass.",
      externalUrl: "https://www.inaturalist.org/taxa/58685-Amanita-virosa",
      externalSource: "iNaturalist",
    },
    {
      name: "Yellow Stainer (Agaricus xanthodermus)",
      slug: "agaricus-xanthodermus",
      image: "lookalike-xanthodermus.jpg",
      distinction:
        "Poisonous. Same white cap, same lawns. It often turns bright yellow where it is damaged, above all at the stem base, and can smell of ink or disinfectant. The stain and the smell can be weak or missing, so not seeing them does not make a mushroom safe.",
      externalUrl: "https://www.inaturalist.org/taxa/118394-Agaricus-xanthodermus",
      externalSource: "iNaturalist",
    },
    {
      name: "White Dapperling (Leucoagaricus leucothites)",
      image: "lookalike-leucothites.jpg",
      distinction:
        "Grows in similar grassy habitats and looks like a white Field Mushroom at first glance. Key difference: its gills start WHITE (not pink) and slowly turn pinkish, then brown. The spore print is white to pale cream, not dark brown. It can be confused with deadly white Amanita species.",
      externalUrl:
        "https://www.mushroomexpert.com/leucoagaricus_leucothites.html",
      externalSource: "MushroomExpert",
    },
  ],
  edibility: "edible",
  lookalikeWarning:
    "Deadly Destroying Angels and Death Caps can look like this mushroom, above all when young. Pink gills, a photo or an app cannot show that one is safe.",
  edibilityNote:
    "Widely eaten once an expert has identified it, but deadly Amanita species and the poisonous Yellow Stainer can look like it. Never eat a wild mushroom because of a photo, an app or one feature such as pink gills. Mushrooms from busy roadsides or sprayed lawns can also carry pollution. If someone has eaten a wild mushroom and may be ill, call your poison centre now. Do not wait for symptoms.",
  gbifKey: 5243458,
  stories: [
    {
      title: "The Look-Alike in Victoria's Lawns",
      text: "The health department in Victoria, Australia, warns that the poisonous Yellow Stainer looks very similar to the edible Field Mushroom and to shop-bought mushrooms. In the state's urban areas, it says, the Yellow Stainer is much more common than edible mushrooms. It causes most of the poisonings from wild fungi there.",
      location: "Victoria, Australia",
      source: "Victorian Department of Health",
      sourceUrl: "https://www.health.vic.gov.au/health-advisories/poisonous-mushrooms-growing-in-victoria",
    },
  ],
  seoQueries: [
    "field mushroom identification",
    "agaricus campestris",
    "meadow mushroom vs death cap",
    "white mushroom in my lawn",
    "field mushroom pink gills",
    "how to tell field mushroom from death cap",
    "wild mushroom in horse pasture",
    "agaricus campestris look alikes",
    "field mushroom poisonous look alikes",
    "mushroom with pink gills in grass",
    "field mushroom vs button mushroom",
    "white mushroom growing in field after rain",
    "agaricus campestris spore print",
    "meadow mushroom identification uk",
  ],
  funFacts: [
    "The mushrooms sold in shops as button, cremini and portobello are all one species, Agaricus bisporus. It is a close relative of the Field Mushroom, not the same mushroom.",
    "The gills change from pink to dark brown because the spores ripen.",
    "Field Mushrooms can grow in arcs and circles called fairy rings, because the fungus spreads outward through the soil.",
    "Several North American mushrooms look so much like this species that experts use a microscope to measure their spores.",
  ],
  images: [
    {
      filename: "05-field.jpg",
      alt: "Field Mushroom (Agaricus campestris) showing cap, stem, and pink gills in grass",
      source: "Wikimedia Commons",
      sourceUrl: "https://commons.wikimedia.org/wiki/File:2010-08-07_Agaricus_campestris_cropped.jpg",
      author: "Andreas Kunze",
      license: "CC BY-SA 3.0",
      licenseUrl: "https://creativecommons.org/licenses/by-sa/3.0",
    },
    {
      filename: "01-field.jpg",
      alt: "Field Mushroom (Agaricus campestris) wild specimen",
      source: "Wikimedia Commons",
      sourceUrl: "https://commons.wikimedia.org/wiki/File:Agaricus_campestris_IMG_20200912_170142.jpg",
      author: "Accuruss",
      license: "CC BY-SA 4.0",
      licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0",
    },
    {
      filename: "03-gills.jpg",
      alt: "Field Mushroom underside showing gill structure",
      source: "Wikimedia Commons",
      sourceUrl: "https://commons.wikimedia.org/wiki/File:2010-08-07_Agaricus_campestris_gills.jpg",
      author: "Ak ccm",
      license: "CC BY-SA 3.0",
      licenseUrl: "https://creativecommons.org/licenses/by-sa/3.0",
    },
    {
      filename: "04-group.jpg",
      alt: "Group of Field Mushroom mushrooms in the wild",
      source: "Wikimedia Commons",
      sourceUrl: "https://commons.wikimedia.org/wiki/File:2012-07-11_Agaricus_campestris_group_236668.jpg",
      author: "Christine Braaten (Mushroom Observer)",
      license: "CC BY-SA 3.0",
      licenseUrl: "https://creativecommons.org/licenses/by-sa/3.0",
    },
  ],
};

export default species;
