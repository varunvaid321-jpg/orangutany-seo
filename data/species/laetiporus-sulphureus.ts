import { SpeciesRecord } from "@/lib/types";

const species: SpeciesRecord = {
  slug: "laetiporus-sulphureus",
  commonName: "Chicken of the Woods",
  scientificName: "Laetiporus sulphureus",
  taxonomy: {
    kingdom: "Fungi",
    phylum: "Basidiomycota",
    class: "Agaricomycetes",
    order: "Polyporales",
    family: "Fomitopsidaceae",
    genus: "Laetiporus",
  },
  summary:
    "Chicken of the Woods is a bright orange and yellow shelf fungus that grows on trees, and many people say it tastes like chicken. It can make people ill even when it is cooked, and it has poisonous look-alikes, such as the Jack O'Lantern and the Purple Dye Polypore, so expert identification is required.",
  description:
    "Laetiporus sulphureus grows in big, impossible-to-miss shelves on the sides of hardwood trees — usually oaks, but also cherry, beech, and willow. The color screams at you: vivid orange on top fading to sulfur yellow at the edges and underneath. Young specimens are soft, moist, and almost rubbery. Old ones get chalky and crumbly.\n\nThe taste and texture genuinely resemble chicken breast when sliced and sauteed. Some people bread and fry it, others shred it for tacos or stir-fries. A handful of restaurants have even served it as a \"vegan chicken\" substitute (technically accurate — it's a fungus, not a plant, but close enough). The flavor is mild and takes on whatever seasoning you throw at it.\n\nIt can also make people ill, even when it has been identified correctly and cooked. Reported symptoms include nausea, vomiting and stomach cramps, and some people are allergic to it. Several related species share the name. Some grow on hardwoods such as oak and others on conifers. The tree does not show that a mushroom is safe to eat, and trying a small piece is not a safety test. US Poison Control says it is never safe to eat a wild mushroom unless an expert has identified it.",
  claimLinks: [
    { text: "some people are allergic to it", url: "https://ask.ifas.ufl.edu/publication/PP358" },
    { text: "Several related species share the name", url: "https://ask.ifas.ufl.edu/publication/PP358" },
    { text: "never safe to eat a wild mushroom unless an expert has identified it", url: "https://www.poison.org/articles/wild-mushroom-warning" },
  ],
  identification: {
    cap: "No traditional cap — grows as overlapping shelf-like brackets, 5–60 cm across. Bright orange to salmon on top with a suede-like texture when young. Edges are rounded and wavy, often sulfur yellow. Fades to pale whitish-orange with age and becomes brittle.",
    gills: "No gills. The underside has tiny pores — small round holes that release spores. Pore surface is bright sulfur yellow when fresh, fading to white as it ages.",
    stem: "None. Grows directly from tree trunks, stumps, or buried roots as a sessile bracket fungus. Sometimes a very short stubby attachment point, but never a true stem.",
    sporePrint: "White — though collecting a spore print from a bracket fungus is tricky and rarely necessary for ID.",
  },
  habitat:
    "Grows on living and dead hardwood trees — especially oak, but also cherry, beech, willow, and occasionally conifers or eucalyptus. Found on standing trunks, stumps, and fallen logs. It's a parasite and wood decomposer, causing brown rot in the heartwood.",
  season: "Late spring through autumn. Peak season is May–October in temperate regions. Often appears after rain.",
  range:
    "Widespread across North America, Europe, and parts of Asia. One of the most commonly encountered bracket fungi in the Northern Hemisphere. Particularly abundant in eastern North America and throughout western Europe.",
  lookAlikes: [
    {
      name: "White-pored Chicken of the Woods (Laetiporus cincinnatus)",
      slug: "laetiporus-cincinnatus",
      image: "lookalike-cincinnatus.jpg",
      distinction:
        "Very closely related, with a white to pale salmon pore surface instead of yellow. It tends to grow at the base of trees or from buried roots rather than high up on trunks. People eat it too, and like the yellow one it can make some of them ill.",
      externalUrl: "https://www.inaturalist.org/taxa/487301-Laetiporus-cincinnatus",
      externalSource: "iNaturalist",
    },
    {
      name: "Jack O'Lantern (Omphalotus olearius)",
      slug: "omphalotus-olearius",
      image: "lookalike-jack-o-lantern.jpg",
      distinction:
        "Poisonous. It causes severe stomach illness. It is orange and grows on wood too, but it has true gills, a central stem and a classic mushroom shape. One kind (Omphalotus illudens) grows in eastern North America and another (Omphalotus olearius) in southern Europe.",
      externalUrl: "https://en.wikipedia.org/wiki/Omphalotus_olearius",
      externalSource: "Wikipedia",
    },
    {
      name: "Purple Dye Polypore (Hapalopilus rutilans)",
      distinction:
        "Poisonous. It grows on dead wood and has tiny holes underneath too, but it is smaller and a dull orange-brown. Public Health Ontario lists it as a mushroom that Chicken of the Woods may be mistaken for.",
      externalUrl: "https://www.publichealthontario.ca/-/media/documents/e/2019/eb-foraged-mushroom-consumption.pdf",
      externalSource: "Public Health Ontario",
    },
    {
      name: "Velvet-top Fungus (Phaeolus schweinitzii)",
      slug: "phaeolus-schweinitzii",
      image: "lookalike-velvet-top.jpg",
      distinction:
        "Another bracket fungus found on conifers. Dark brown to greenish-brown with a velvety surface — much darker than Chicken of the Woods. Grows at the base of trees. Not considered edible.",
      externalUrl: "https://www.inaturalist.org/taxa/118084-Phaeolus-schweinitzii",
      externalSource: "iNaturalist",
    },
  ],
  edibility: "edible-with-caution",
  edibilityNote:
    "Some people eat it when it is young, fresh and well cooked, never raw. It can still cause nausea, vomiting and stomach cramps. The tree it grows on does not show that it is safe, and trying a small piece is not a safety test. Expert identification is required.",
  gbifKey: 9072021,
  stories: [
    {
      title: "The 20-Pound Monster in Virginia",
      text: "A forager in Shenandoah Valley found a single Chicken of the Woods fruiting that weighed over 20 pounds on a dying oak tree in 2019. She filled two grocery bags and spent the weekend blanching and freezing portions. Her neighborhood Facebook group lit up with people asking for pieces.",
      location: "Shenandoah Valley, Virginia, USA",
      source: "r/foraging",
      sourceUrl: "https://www.reddit.com/r/foraging/",
    },
    {
      title: "\"Vegan Chicken\" on the Menu in Portland",
      text: "A farm-to-table restaurant in Portland, Oregon briefly offered Chicken of the Woods as a \"forest chicken sandwich\" in 2021. They battered and fried thick slabs and served them on brioche buns. Diners who didn't know it was a mushroom reportedly couldn't tell the difference from actual chicken.",
      location: "Portland, Oregon, USA",
      source: "Portland Mercury",
    },
    {
      title: "The TikTok That Got 8 Million Views",
      text: "In 2022, a forager's TikTok showing them slicing, breading, and frying Chicken of the Woods went massively viral. The video showed the mushroom being peeled apart like actual chicken breast, and the comment section was split between people amazed by nature and people insisting it was staged with real chicken.",
      location: "Appalachian Trail, USA",
      source: "TikTok",
    },
  ],
  seoQueries: [
    "chicken of the woods mushroom",
    "chicken of the woods identification",
    "is chicken of the woods edible",
    "orange mushroom growing on tree",
    "how to cook chicken of the woods",
    "chicken of the woods look alikes",
    "laetiporus sulphureus edible",
    "chicken of the woods taste",
    "orange shelf fungus on oak tree",
    "chicken of the woods poisonous",
    "can you eat chicken of the woods raw",
    "chicken of the woods recipe",
    "chicken of the woods eucalyptus",
    "yellow orange bracket fungus identification",
    "chicken of the woods vs jack o lantern",
  ],
  funFacts: [
    "Chicken of the Woods can produce over 100 pounds of fruiting bodies from a single tree over several years, returning to the same spot each season until the wood is fully decomposed.",
    "The bright orange and yellow pigments are polyene compounds — the same class of molecules that makes carrots orange. They may serve as a UV sunscreen for the fungus.",
    "Some high-end restaurants charge $20+ per pound for fresh Chicken of the Woods, making it one of the most commercially valuable wild mushrooms you can legally forage in most areas.",
    "Despite being called 'Chicken of the Woods,' it's technically causing the tree it grows on to rot from the inside out. It's a parasitic heart-rot fungus that breaks down the cellulose in heartwood.",
    "Ancient Romans reportedly knew about this mushroom — Pliny the Elder described bracket fungi growing on oaks, and modern scholars believe at least some of his descriptions match Laetiporus.",
  ],
  images: [
    {
      filename: "01-shelf-orange.jpg",
      alt: "Vivid orange and yellow Chicken of the Woods bracket fungus on tree bark",
      source: "Wikimedia Commons",
      sourceUrl: "https://commons.wikimedia.org/wiki/File:Laetiporus_sulphureus_2023_G1.jpg",
      author: "George Chernilevsky",
      license: "CC BY 4.0",
      licenseUrl: "https://creativecommons.org/licenses/by/4.0",
    },
    {
      filename: "05-vibrant.jpg",
      alt: "Pristine stacked orange Chicken of the Woods shelves on tree trunk",
      source: "Wikimedia Commons",
      sourceUrl: "https://commons.wikimedia.org/wiki/File:2017.05.13.-04-Bruehl_Rohrhof--Laetiporus_sulphureus_(Gemeiner_Schwefelporling).jpg",
      author: "Andreas Eichler",
      license: "CC BY-SA 4.0",
      licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0",
    },
  ],
};

export default species;
