import { SpeciesRecord } from "@/lib/types";

const species: SpeciesRecord = {
  slug: "amanita-virosa",
  commonName: "Destroying Angel",
  scientificName: "Amanita virosa",
  taxonomy: {
    kingdom: "Fungi",
    phylum: "Basidiomycota",
    class: "Agaricomycetes",
    order: "Agaricales",
    family: "Amanitaceae",
    genus: "Amanita",
  },
  summary:
    "A deadly white mushroom found in woods in Europe and parts of Asia. One cap can be enough to kill an adult. It can look like harmless white mushrooms, above all when young.",
  description:
    "The Destroying Angel holds amatoxins, the same group of poisons as the Death Cap (Amanita phalloides). The US Centers for Disease Control and Prevention (CDC) says cooking does not destroy them.\n\nThe delay is part of the danger. Stomach pain, vomiting and diarrhea usually start about 5 to 24 hours after eating. They can then ease for hours or a day or two, and the person can seem to be getting better while the liver is being damaged. In Death Cap poisoning, which involves the same poisons, the CDC says the liver and other organs typically fail 3 to 5 days after the meal. Early hospital care matters, so call for help before any symptoms start.\n\nSeveral all-white mushrooms share this name. Amanita virosa is the European and Asian one. In North America the destroying angels are other species, mainly Amanita bisporigera in the east and Amanita ocreata in the west. All of them are deadly.",
  identification: {
    cap: "5-12 cm across. Pure white, smooth, and slightly sticky or slimy when wet. Starts egg-shaped when young (enclosed in a universal veil), then opens to convex and eventually flattens out with age. No warts or patches on the surface — just clean, ghostly white.",
    gills: "White, free (not attached to the stem), and closely crowded together. They stay white throughout the mushroom's life — never turning pink or brown like edible Agaricus species do.",
    stem: "10-15 cm tall, white, and slender with a delicate skirt-like ring (annulus) near the top. The base is the critical part: it sits inside a sac-like volva (cup) that's often buried in soil or leaf litter. Dig up the whole base carefully. A volva is a major warning sign, but it can break or stay in the ground, so not seeing one does not make a white mushroom safe.",
    sporePrint: "White. Place the cap gill-side-down on dark paper for several hours to check.",
    odor: "Faint when young. Older ones smell sickly and unpleasant. Smell is not a safety test, and never taste one.",
  },
  habitat:
    "In and beside woods, with trees such as beech, chestnut, pine, spruce and fir. In Scandinavia it is common in conifer forests.",
  season: "July to September in northern Europe and August to November in Britain.",
  range:
    "Europe, with records from northern Asia. It is common in Scandinavia and rare in lowland Britain. Older field guides also use this name for North American destroying angels, which are now treated as separate species.",
  lookAlikes: [
    {
      name: "Field Mushroom (Agaricus campestris)",
      slug: "agaricus-campestris",
      image: "lookalike-campestris.jpg",
      distinction:
        "An easy and dangerous mix-up. Field Mushroom gills turn from pink to dark brown, and it has no cup at the base. The Destroying Angel's gills stay white. When young, the gills of both are hidden, and the cup can stay in the soil, so neither check proves a mushroom is safe.",
      externalUrl: "https://www.inaturalist.org/taxa/143563-Agaricus-campestris",
      externalSource: "iNaturalist",
    },
    {
      name: "Eastern North American Destroying Angel (Amanita bisporigera)",
      image: "lookalike-bisporigera.jpg",
      distinction:
        "Also deadly. This is the common destroying angel of eastern North America. It looks almost the same, and experts use a microscope to tell them apart.",
      externalUrl: "https://www.inaturalist.org/taxa/125390-Amanita-bisporigera",
      externalSource: "iNaturalist",
    },
    {
      name: "White Dapperling (Leucocoprinus leucothites)",
      image: "lookalike-leucothites.jpg",
      distinction:
        "A white mushroom that grows in grass and gardens, sometimes confused with both Field Mushrooms and Destroying Angels. It has no cup at the base, its gills can turn pinkish with age, and it usually grows in grass. Do not use these signs to decide that a white mushroom is safe.",
      externalUrl: "https://www.inaturalist.org/taxa/1558279-Leucocoprinus-leucothites",
      externalSource: "iNaturalist",
    },
  ],
  edibility: "deadly",
  edibilityNote:
    "DEADLY. It holds amatoxins, which damage the liver and kidneys. Cooking does not make it safe. The CDC puts deaths at about 10 to 20 in every 100 people with amatoxin poisoning, and some survivors need a new liver. There is no proven antidote. If anyone may have eaten one, call a poison centre or emergency services now. Do not wait for symptoms, and do not trust it if they start to feel better.",
  gbifKey: 5240323,
  stories: [],
  seoQueries: [
    "destroying angel mushroom",
    "amanita virosa poisonous",
    "amanita virosa identification",
    "destroying angel mushroom europe",
    "destroying angel vs field mushroom",
    "all white poisonous mushroom",
    "mushroom with delayed symptoms",
    "destroying angel look alikes",
    "destroying angel vs death cap",
    "white mushroom with volva",
    "amatoxin mushroom poisoning",
    "destroying angel poisoning treatment",
    "white mushroom in woods poisonous",
    "destroying angel symptoms timeline",
    "destroying angel vs puffball",
  ],
  funFacts: [
    "The young mushroom is wrapped in a white skin and looks like a small egg. Cut in half, it shows the shape of a cap and stem inside, which a puffball does not have.",
    "Its flesh turns yellow with a drop of potassium hydroxide, a chemical that mushroom experts use. This helps experts name it. It is not a safety test.",
    "Destroying angels and the Death Cap cause most deaths from mushroom poisoning.",
    "The poison stops cells from making new proteins. The liver is hit hardest.",
  ],
  images: [
    {
      filename: "02-forest.jpg",
      alt: "Amanita virosa fruiting body in natural forest habitat showing classic white form",
      source: "Wikimedia Commons",
      sourceUrl: "https://commons.wikimedia.org/wiki/File:Amanita_virosa-04.jpg",
      author: "Pieria",
      license: "Public domain",
      licenseUrl: "",
    },
    {
      filename: "03-mature.jpg",
      alt: "Mature Destroying Angel with flattened white cap in woodland setting",
      source: "Wikimedia Commons",
      sourceUrl: "https://commons.wikimedia.org/wiki/File:Destroying_Angel_02.jpg",
      author: "Ben DeRoy",
      license: "Public domain",
      licenseUrl: "",
    },
    {
      filename: "05-group.jpg",
      alt: "Group of Destroying Angel mushrooms growing together in deciduous forest",
      source: "Wikimedia Commons",
      sourceUrl: "https://commons.wikimedia.org/wiki/File:Amanita_virosa_13767279.jpg",
      author: "iNaturalist user",
      license: "CC BY-SA 4.0",
      licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0",
    },
  ],
};

export default species;
