import { SpeciesRecord } from "@/lib/types";

const species: SpeciesRecord = {
  slug: "tylopilus-felleus",
  commonName: "Bitter Bolete",
  scientificName: "Tylopilus felleus",
  taxonomy: {
    kingdom: "Fungi",
    phylum: "Basidiomycota",
    class: "Agaricomycetes",
    order: "Boletales",
    family: "Boletaceae",
    genus: "Tylopilus",
  },
  summary:
    "A large bolete known for its very bitter flesh. It can look a lot like Porcini and grows in many of the same woods.",
  description:
    "Tylopilus felleus is a large, solid bolete that grows in many of the same woods as Porcini (Boletus edulis). The two can look so similar that experienced collectors sometimes mix them up.\n\nIts flesh is known for being intensely bitter. That is a recorded trait of the species, not a test to try: taste cannot show whether a wild mushroom is safe.\n\nThe pores start whitish and turn pink with age, and the stem usually has a dark, raised net pattern. Young specimens may not show the pink yet.",
  identification: {
    cap: "5–15 cm across. Convex, becoming broadly convex with age. Pale tan to pinkish-brown or grayish-brown. Surface is smooth and dry, occasionally slightly tacky in wet weather. Very similar in color to young porcini.",
    gills: "No gills — this is a bolete with pores. Pore surface starts white in young specimens, then turns distinctly pink with age. This is the key field mark — porcini pores go yellow-green, never pink. Pores bruise brownish.",
    stem: "6–12 cm tall, thick and bulbous, often swollen in the middle. Cream to pale brown. Covered with a prominent dark brown net pattern (reticulation) — similar to porcini BUT the net is dark brown on a lighter background, whereas porcini reticulation is pale white on a whitish stem, especially near the cap.",
    sporePrint: "Pinkish-brown to rosy brown — notably different from the olive-brown print of true porcini.",
    odor: "Mild and pleasant when fresh — not helpful for identification.",
  },
  habitat:
    "Mycorrhizal with both conifers (hemlock, pine, spruce) and hardwoods (oak, beech). Found in the same forests and often growing within meters of true porcini. Prefers acidic, well-drained soils. Often found near stumps or along forest paths.",
  season: "Summer through autumn — June to October in most of the Northern Hemisphere. Peak in August and September.",
  range:
    "Widespread across eastern North America and throughout Europe. Also found in parts of East Asia (China, Japan, Korea). Less common in western North America. Particularly abundant in mixed conifer-hardwood forests.",
  lookAlikes: [
    {
      name: "Porcini (Boletus edulis)",
      slug: "boletus-edulis",
      image: "lookalike-edulis.jpg",
      distinction:
        "The mushroom everyone wants. White to yellow-green pores (never pink), white net pattern on the stem (not dark brown).",
      externalUrl: "https://www.inaturalist.org/taxa/48701-Boletus-edulis",
      externalSource: "iNaturalist",
    },
    {
      name: "Pine Bolete (Boletus pinophilus)",
      slug: "boletus-pinophilus",
      image: "lookalike-pinophilus.jpg",
      distinction:
        "Darker, reddish-brown cap compared to the Bitter Bolete's paler tan. Pores are white then yellow-green (not pink). White reticulation on the stem.",
      externalUrl: "https://en.wikipedia.org/wiki/Boletus_pinophilus",
      externalSource: "Wikipedia",
    },
    {
      name: "Summer Cep (Boletus reticulatus)",
      slug: "boletus-reticulatus",
      image: "lookalike-reticulatus.jpg",
      distinction:
        "Very pale, often cracked cap surface (looks 'crazed' like old pottery). White pores aging to yellow-green. White stem reticulation. No bitterness. Fruits earlier in summer than the Bitter Bolete.",
      externalUrl: "https://www.mushroomexpert.com/boletus_reticulatus.html",
      externalSource: "MushroomExpert",
    },
  ],
  edibility: "inedible",
  edibilityNote:
    "Not considered edible, because the flesh is intensely bitter. Do not taste a wild mushroom to identify it, and do not decide whether to eat one from this page, a photo or an app.",
  gbifKey: 2524910,
  stories: [
    {
      title: "The Risotto Disaster of 2019",
      text: "A Reddit user on r/mycology posted a photo of a beautiful porcini risotto that had to be thrown away after one bite. Among 2 kg of foraged porcini, a single Bitter Bolete had slipped through. The bitterness was so intense that even the wine pairing tasted wrong afterward. The post received over 3,000 upvotes and dozens of sympathy comments.",
      location: "Vermont, USA",
      source: "r/mycology",
      sourceUrl: "https://www.reddit.com/r/mycology/",
    },
  ],
  seoQueries: [
    "bitter bolete vs porcini side by side",
    "bitter bolete identification",
    "mushroom that looks like porcini but bitter",
    "tylopilus felleus vs boletus edulis",
    "pink pores bolete",
    "bitter mushroom in forest",
    "how to tell porcini from bitter bolete",
    "mushroom ruined my soup",
    "porcini lookalike bitter",
    "brown net on mushroom stem",
    "is bitter bolete poisonous",
    "tylopilus felleus edible",
    "boletus edulis lookalike",
    "mushroom with dark brown reticulation",
  ],
  funFacts: [
    "The species name 'felleus' comes from the Latin word for bile or gall — a reference to the intensely bitter taste that has been noted since at least the 16th century.",
    "A single Bitter Bolete mixed into a batch of true porcini will make the entire dish inedible.",
    "Mature Bitter Bolete pores turn pink, while Porcini pores go from white to yellow to olive-green. Young specimens of both can have whitish pores, so pore color alone does not identify either one.",
  ],
  images: [
    {
      filename: "01-full-specimen.jpg",
      alt: "Bitter Bolete showing tan cap and thick stem with brown reticulation",
      source: "Wikimedia Commons",
      sourceUrl: "https://commons.wikimedia.org/wiki/File:Gemeine_Gallenr%C3%B6hrling_Tylopilus_felleus.jpg",
      author: "Holger Krisp",
      license: "CC BY 3.0",
      licenseUrl: "https://creativecommons.org/licenses/by/3.0",
    },
    {
      filename: "02-habitat.jpg",
      alt: "Bitter Bolete growing in forest floor showing habitat context",
      source: "Wikimedia Commons",
      sourceUrl: "https://commons.wikimedia.org/wiki/File:Tylopilus_felleus_060914d.jpg",
      author: "Bernd Gliwa",
      license: "CC BY-SA 2.5",
      licenseUrl: "https://creativecommons.org/licenses/by-sa/2.5",
    },
    {
      filename: "03-young.jpg",
      alt: "Young Bitter Bolete specimen showing pale cap and stem",
      source: "Wikimedia Commons",
      sourceUrl: "https://commons.wikimedia.org/wiki/File:Tylopilus_felleus_2.jpg",
      author: "rangersara",
      license: "CC0",
      licenseUrl: "https://creativecommons.org/publicdomain/zero/1.0",
    },
    {
      filename: "04-pores-pink.jpg",
      alt: "Underside of Bitter Bolete showing distinctive pink pore surface",
      source: "Wikimedia Commons",
      sourceUrl: "https://commons.wikimedia.org/wiki/File:Tylopilus_felleus_pores.jpg",
      author: "alexandra241",
      license: "CC0",
      licenseUrl: "https://creativecommons.org/publicdomain/zero/1.0",
    },
    {
      filename: "05-comparison.jpg",
      alt: "Bitter Bolete stem detail",
      source: "Wikimedia Commons",
      sourceUrl: "https://commons.wikimedia.org/wiki/File:Tylopilus_felleus_net.jpg",
      author: "phillymycobeth",
      license: "CC0",
      licenseUrl: "https://creativecommons.org/publicdomain/zero/1.0",
    },
  ],
};

export default species;
