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
  /** Served at a smaller size than the original (Wikimedia rescale); the credit line says so. */
  resized?: boolean;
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
    intro: "Look at the gills and the base in these photos. A cup can be hidden in soil, so not seeing one proves nothing.",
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
  // Batch: Funeral Bell (Doof DOOF-COMPARE-IMAGES-211). Stems compared directly.
  "flammulina-velutipes-vs-galerina-marginata": {
    heading: "Look at the stem",
    intro: "Check the stem just under the cap and down to the base. A ring can wear away, so a missing ring proves nothing on its own.",
    a: {
      src: "/compare/undersides/flammulina-velutipes-stems.jpg",
      width: 1920,
      height: 1397,
      alt: "Velvet Shank cluster on wood: orange caps, pale gills and dark, velvety stems with no ring",
      caption: "Dark, velvety stem with no ring",
      author: "Lukas from London",
      source: "https://commons.wikimedia.org/wiki/File:Flammulina_velutipes_(31018025743).jpg",
      license: "CC BY-SA 2.0",
      licenseUrl: "https://creativecommons.org/licenses/by-sa/2.0/",
      resized: true,
    },
    b: {
      src: "/compare/undersides/galerina-marginata-ring.jpg",
      width: 1920,
      height: 1920,
      alt: "Funeral Bell held upside down: pale brown gills and a thin ring on the stem dusted with rust-brown spores",
      caption: "A thin ring on the stem, dusted rust-brown",
      author: "Ryan Hodnett",
      source: "https://commons.wikimedia.org/wiki/File:Funeral_Bell_(Galerina_marginata)_-_Gatineau_Park_04.jpg",
      license: "CC BY-SA 4.0",
      licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/",
      resized: true,
    },
  },
  // Batch 4 (CMP-211): each beside the Death Cap collection used in #136.
  "amanita-citrina-vs-amanita-phalloides": {
    heading: "Look at the base",
    intro: "Look at the base of the stem. Both species can show a bulb, and a cup can be hidden in soil, so the base alone proves nothing.",
    a: {
      src: "/compare/undersides/amanita-citrina-bulb.jpg",
      width: 1280,
      height: 960,
      alt: "Three Citron Amanitas in leaf litter: pale cream caps with cream patches, white gills, a ring on the stem and a large rounded bulb at the base",
      caption: "A ring and a large rounded bulb at the base",
      author: "Andreas Gminder",
      source: "https://commons.wikimedia.org/wiki/File:2006-08-09_Amanita_citrina_46465.jpg",
      license: "CC BY-SA 3.0",
      licenseUrl: "https://creativecommons.org/licenses/by-sa/3.0/",
      resized: true,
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
  "amanita-caesarea-vs-amanita-phalloides": {
    heading: "Look at the gills, stem and base",
    intro: "Compare the colour of the gills and stem, then look at the base. Colours fade and a cup can be hidden in soil, so check every feature.",
    a: {
      src: "/compare/undersides/amanita-caesarea-gills-sac.jpg",
      width: 1280,
      height: 960,
      alt: "Two Caesar's Mushrooms on soil: orange caps, yellow gills, a yellow ring and stem, and a thick white sac at the base",
      caption: "Yellow gills and stem; a thick white sac at the base",
      author: "Gljivarsko društvo Niš",
      source: "https://commons.wikimedia.org/wiki/File:AMANITA_CAESAREA_(Scorp._Fr.)_Quelet_(5981754604).jpg",
      license: "CC BY 2.0",
      licenseUrl: "https://creativecommons.org/licenses/by/2.0/",
      resized: true,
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
  "amanita-phalloides-vs-chlorophyllum-molybdites": {
    heading: "Look at the gills",
    intro: "Look at the colour of the gills. Young gills of both can be white, so gill colour alone proves nothing.",
    a: {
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
    b: {
      src: "/compare/undersides/chlorophyllum-molybdites-gills.jpg",
      width: 1280,
      height: 853,
      alt: "Green-spored Parasol turned over on grass: a wide cap with pale grey-green gills and a thick ring on the stem",
      caption: "Grey-green gills and a thick ring",
      author: "Liz Popich",
      source: "https://commons.wikimedia.org/wiki/File:Chlorophyllum_molybdites_(G._Mey.)_Massee_601042.jpg",
      license: "CC BY-SA 3.0",
      licenseUrl: "https://creativecommons.org/licenses/by-sa/3.0/",
      resized: true,
    },
  },
};
