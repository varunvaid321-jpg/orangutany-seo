import { SpeciesRecord } from "@/lib/types";

const species: SpeciesRecord = {
  slug: "phyllotopsis-nidulans",
  commonName: "Mock Oyster",
  scientificName: "Phyllotopsis nidulans",
  taxonomy: {
    kingdom: "Fungi",
    phylum: "Basidiomycota",
    class: "Agaricomycetes",
    order: "Agaricales",
    family: "Phyllotopsidaceae",
    genus: "Phyllotopsis",
  },
  summary:
    "A bright orange, fuzzy, oyster-shaped mushroom on dead wood with no stem and a powerful smell of rotten cabbage or sewer gas. It looks tempting but is inedible.",
  description:
    "Phyllotopsis nidulans, the orange mock oyster, is one of the most colourful mushrooms on dead wood in autumn. It grows in overlapping clusters on fallen logs and stumps of both conifers and hardwoods.\n\nThe caps are 2 to 8 cm wide, fan- or shell-shaped and attached directly to the wood with no stem. The upper surface is pale to bright orange and densely hairy or woolly, especially toward the point of attachment. The gills are crowded and deep orange.\n\nThe smell is the clincher. Fresh specimens smell strongly of rotten cabbage, sulphur or natural gas, though a few are milder. The spore print is pale pink to pinkish-brown, which separates it from oyster mushrooms (white to lilac) and the late oyster (white to yellowish).\n\nIt appears from late summer into winter and is widespread in North America, Europe and Asia. It is not known to be toxic, but its smell and taste make it inedible.",
  identification: {
    cap: "2-8 cm wide, fan- to shell-shaped, attached at one side with no stem. Upper surface pale to bright orange, densely hairy to woolly, fading with age; margin inrolled when young.",
    gills:
      "Crowded, deep orange to orange-yellow.",
    stem: "Absent.",
    sporePrint: "Pale pink to pinkish-brown.",
    odor: "Strong and unpleasant: rotten cabbage, sulphur or gas; occasionally weak.",
  },
  habitat:
    "On dead wood of both conifers and hardwoods: logs, stumps and fallen branches, often in overlapping clusters.",
  season:
    "Late summer to winter; can fruit during mild spells.",
  range:
    "Widespread across North America (including Canada), Europe and northern Asia.",
  lookAlikes: [
    {
      name: "Late Oyster (Sarcomyxa serotina)",
      slug: "sarcomyxa-serotina",
      distinction:
        "Olive-green to brownish cap that is slimy rather than hairy, a short stem, orange-yellow gills and a mild smell.",
    },
    {
      name: "Oyster Mushroom (Pleurotus ostreatus)",
      slug: "pleurotus-ostreatus",
      distinction:
        "Grey to brown smooth caps, white gills and a mild smell; no bright orange colour.",
    },
    {
      name: "Jack-o'-lantern (Omphalotus olearius)",
      slug: "omphalotus-olearius",
      distinction:
        "Also orange, but has a central stem, grows in large clusters at the base of trees or on buried roots and is toxic.",
    },
    {
      name: "Velvet Rollrim (Tapinella panuoides)",
      distinction:
        "Brown, fan-shaped caps on conifer wood with crimped, wavy orange-brown gills; no strong smell.",
      externalUrl: "https://en.wikipedia.org/wiki/Tapinella_panuoides",
      externalSource: "Wikipedia",
    },
  ],
  edibility: "inedible",
  edibilityNote:
    "Inedible: strong unpleasant smell and taste. Not known to be toxic.",
  gbifKey: 2531625,
  stories: [
    {
      title: "Follow Your Nose",
      text: "Many beginners spot a bright orange fan on a log and think they have found an oyster mushroom. One sniff usually settles it: the mock oyster's smell of rotten cabbage or gas is unmistakable.",
      location: "North America and Europe",
    },
    {
      title: "Nest Builder",
      text: "Nidulans means nesting, after the way young caps grow in tight, overlapping clusters, like a nest of orange shells tucked onto the log.",
      location: "Europe",
    },
  ],
  seoQueries: [
    "phyllotopsis nidulans",
    "mock oyster mushroom",
    "orange mock oyster",
    "orange oyster mushroom on log",
    "mock oyster edible",
    "fuzzy orange mushroom on wood",
    "phyllotopsis nidulans smell",
    "orange fan mushroom no stem",
    "mock oyster vs oyster mushroom",
    "mushroom that smells like rotten cabbage",
    "orange shelf mushroom on log",
    "phyllotopsis nidulans identification",
    "mock oyster look alike",
    "orange gills mushroom on wood",
    "is orange oyster mushroom edible",
  ],
  funFacts: [
    "It smells strongly of rotten cabbage or sulphur.",
    "It has no stem; the fuzzy orange caps attach directly to wood.",
    "Its spore print is pale pink, unlike oyster mushrooms.",
    "Nidulans means nesting, after its tight overlapping clusters.",
    "It is often mistaken for an edible oyster but is inedible.",
  ],
  images: [
    {
      filename: "inat-37469864.jpg",
      alt: "Phyllotopsis nidulans wild specimen",
      source: "iNaturalist",
      sourceUrl: "https://www.inaturalist.org/observations/37469864",
      author: "no rights reserved",
      license: "CC0",
      licenseUrl: "https://creativecommons.org/publicdomain/zero/1.0/",
    },
    {
      filename: "01-cap-top.jpg",
      alt: "Mock Oyster cap viewed from above showing surface texture",
      source: "Wikimedia Commons",
      sourceUrl: "https://commons.wikimedia.org/wiki/File:Phyllotopsis_nidulans_60083.jpg",
      author: "Bob Zuberbuhler (Bob Z)",
      license: "CC BY-SA 3.0",
      licenseUrl: "https://creativecommons.org/licenses/by-sa/3.0",
    },
    {
      filename: "inat-38236014.jpg",
      alt: "Phyllotopsis nidulans wild specimen",
      source: "iNaturalist",
      sourceUrl: "https://www.inaturalist.org/observations/38236014",
      author: "Mark Richman",
      license: "CC BY 4.0",
      licenseUrl: "https://creativecommons.org/licenses/by/4.0/",
    },
    {
      filename: "inat-37594492.jpg",
      alt: "Phyllotopsis nidulans wild specimen",
      source: "iNaturalist",
      sourceUrl: "https://www.inaturalist.org/observations/37594492",
      author: "no rights reserved",
      license: "CC0",
      licenseUrl: "https://creativecommons.org/publicdomain/zero/1.0/",
    },
    {
      filename: "inat-360203592.jpg",
      alt: "Phyllotopsis nidulans wild specimen",
      source: "iNaturalist",
      sourceUrl: "https://www.inaturalist.org/observations/360203592",
      author: "Jacob Fauvelle",
      license: "CC BY 4.0",
      licenseUrl: "https://creativecommons.org/licenses/by/4.0/",
    },
  ],
};

export default species;
