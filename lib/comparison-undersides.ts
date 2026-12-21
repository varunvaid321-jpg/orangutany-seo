// Underside photos for comparison pages (Varun via Doof DOOF-CHANTERELLE-UNDERSIDE, Dec 21 2026).
// Only pairs listed here get an underside section. Each photo is served unmodified from Wikimedia Commons
// (SHA-1 checked against Commons at download), with its author, source and licence shown under it.
export interface UndersidePhoto {
  src: string;
  width: number;
  height: number;
  alt: string;
  caption: string;
  author: string;
  source: string;
  license: string;
  licenseUrl: string;
}

export interface UndersidePair {
  /** Section heading; defaults to "Look underneath". */
  heading?: string;
  /** One line above the photos saying which features to compare. */
  intro: string;
  a: UndersidePhoto;
  b: UndersidePhoto;
}

export const COMPARISON_UNDERSIDES: Record<string, UndersidePair> = {
  "cantharellus-cibarius-vs-hygrophoropsis-aurantiaca": {
    intro: "The underside is the clearest difference. Both can fork, so look at shape and spacing, not forking.",
    a: {
      src: "/compare/undersides/cantharellus-cibarius-underside.jpg",
      width: 554,
      height: 548,
      alt: "Underside of a Golden Chanterelle: blunt, shallow, vein-like ridges running down onto the stem",
      caption: "Blunt ridges",
      author: "Japonica",
      source: "https://commons.wikimedia.org/wiki/File:Cantharellus_cibarius_-hym%C3%A9nium_fausses_lamelles.jpg",
      license: "CC BY-SA 4.0",
      licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/",
    },
    b: {
      src: "/compare/undersides/hygrophoropsis-aurantiaca-underside.jpg",
      width: 1154,
      height: 865,
      alt: "Underside of a False Chanterelle: thin, crowded, blade-like orange gills, some forking",
      caption: "Thin, crowded gills",
      author: "Jason Hollinger",
      source: "https://commons.wikimedia.org/wiki/File:Hygrophoropsis_aurantiaca_Lamellen_2009-10-23.jpg",
      license: "CC BY 2.0",
      licenseUrl: "https://creativecommons.org/licenses/by/2.0/",
    },
  },
  // Batch 2 (Doof DOOF-COMPARE-IMAGES-211): both photos show whole collections with gills, stems and bases.
  "agaricus-campestris-vs-amanita-phalloides": {
    heading: "Look at the gills and the base",
    intro: "Compare gill colour and the very bottom of the stem. Dig up the whole base: the cup can stay hidden in the soil.",
    a: {
      src: "/compare/undersides/agaricus-campestris-collection.jpg",
      width: 1024,
      height: 683,
      alt: "Field Mushroom collection in grass: white caps, pink gills, plain stems with no cup at the base",
      caption: "Pink to brown gills, no cup at the base",
      author: "Konrad Schultz",
      source: "https://commons.wikimedia.org/wiki/File:Agaricus_campestris_collection_2.jpg",
      license: "CC BY 4.0",
      licenseUrl: "https://creativecommons.org/licenses/by/4.0/",
    },
    b: {
      src: "/compare/undersides/amanita-phalloides-collection.jpg",
      width: 1754,
      height: 1169,
      alt: "Death Cap collection on leaf litter: greenish caps, white gills, a ring on the stem and a white sac-like cup at the base",
      caption: "White gills, a ring and a cup at the base",
      author: "Davide Puddu",
      source: "https://commons.wikimedia.org/wiki/File:Amanita_phalloides_collection.jpg",
      license: "CC BY 4.0",
      licenseUrl: "https://creativecommons.org/licenses/by/4.0/",
    },
  },
};
