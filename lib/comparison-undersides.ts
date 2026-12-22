// Underside photos for comparison pages (Varun via Doof DOOF-CHANTERELLE-UNDERSIDE, Dec 21 2026).
// Only pairs listed here get an underside section. Photos come from Wikimedia Commons or iNaturalist and are
// unmodified unless marked resized or cropped; colours are never changed. Author, source and licence are shown under each.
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
  /** Cropped to the part being compared (colours untouched); the credit line says so. */
  cropped?: boolean;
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
  // Batch 3 (CMP-211): Horse Mushroom beside the Death Cap collection used in batch 2.
  "agaricus-arvensis-vs-amanita-phalloides": {
    heading: "Look at the gills and the base",
    intro: "Look at the gills and the base in these photos. A cup can be hidden in soil, so not seeing one proves nothing.",
    a: {
      src: "/compare/undersides/agaricus-arvensis-collection.jpg",
      width: 1280,
      height: 960,
      alt: "Horse Mushroom collection on a wooden table, young to mature: white caps, gills from pale to dark brown, a ring on the stem and no cup at the base",
      caption: "Gills darken to brown with age; a ring, no cup at the base",
      author: "Salix",
      source: "https://commons.wikimedia.org/wiki/File:2008-08-Agaricus-Stuttgartx8-side.JPG",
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
  // Batch 6 (DOOF-0005, DOOF-0033, DOOF-0204): same body part in both photos, close up.
  "armillaria-mellea-vs-hypholoma-fasciculare": {
    heading: "Look at the gills and the stem",
    intro: "Start with the gills, then look for a ring on the stem. The photos are not to the same scale, gills change colour with age and a ring can fall off, so these are clues, not proof.",
    a: {
      src: "/compare/undersides/armillaria-mellea-underside.jpg",
      width: 1280,
      height: 1109,
      alt: "Underside of a Honey Fungus: pale cream to pinkish gills and a thick whitish ring high on the stem",
      caption: "Gills reach the stem and show no green tint; ring just below them",
      author: "Michel Langeveld",
      source: "https://commons.wikimedia.org/wiki/File:Armillaria_mellea_168217981.jpg",
      license: "CC BY-SA 4.0",
      licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/",
      cropped: true,
    },
    b: {
      src: "/compare/undersides/hypholoma-fasciculare-underside.jpg",
      width: 1211,
      height: 908,
      alt: "Undersides of several Sulphur Tufts on pine needles: greenish-yellow gills and slender yellow stems",
      caption: "Greenish-yellow gills; slender yellow stems",
      author: "Alan Rockefeller",
      source: "https://commons.wikimedia.org/wiki/File:Hypholoma_fasciculare_Queteraro.jpg",
      license: "CC BY-SA 4.0",
      licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/",
      cropped: true,
    },
  },
  "lycoperdon-perlatum-vs-scleroderma-citrinum": {
    heading: "Cut in half, top to bottom",
    intro: "These are different ages: a young puffball and a ripe earthball. The inside of both changes with age, and a white inside does not make any mushroom safe.",
    a: {
      src: "/compare/undersides/lycoperdon-perlatum-cut.jpg",
      width: 1280,
      height: 1126,
      alt: "Common Puffball, 5 cm high, shown whole on the left and cut in half on the right: a thin skin and solid white inside",
      caption: "Young: thin skin, white inside (whole at left, cut at right)",
      author: "Dwergenpaartje",
      source: "https://commons.wikimedia.org/wiki/File:Lycoperdon_perlatum_sideview_and_cross_section.JPG",
      license: "CC BY-SA 4.0",
      licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/",
      cropped: true,
    },
    b: {
      src: "/compare/undersides/scleroderma-citrinum-cut.jpg",
      width: 1280,
      height: 817,
      alt: "Common Earthball cut into two halves on moss: a thick pale rind around a purple-black inside",
      caption: "Ripe: thick pale rind, purple-black inside",
      author: "Hans-Martin Scheibner",
      source: "https://commons.wikimedia.org/wiki/File:Dickschaliger_Kartoffelbovist_(Scleroderma_citrinum).jpg",
      license: "CC BY-SA 3.0",
      licenseUrl: "https://creativecommons.org/licenses/by-sa/3.0/",
      cropped: true,
    },
  },
  // Batch 10: both seen from below, two or three caps, same scale.
  "galerina-marginata-vs-psilocybe-cyanescens": {
    heading: "Look at the gills, the ring and the stem",
    intro: "Funeral Bell is deadly, and the two can grow in the same place. Its stem can also be pale, and its ring can wear off, so neither photo can rule out Funeral Bell.",
    a: {
      src: "/compare/undersides/galerina-marginata-gills.jpg",
      width: 1280,
      height: 938,
      alt: "Three Funeral Bells seen from below: tan gills, a thin ring near the cap and dark brown stems with white fibres",
      caption: "Tan gills, a thin ring, a brown stem with white fibres",
      author: "Gilles San Martin",
      source: "https://www.inaturalist.org/observations/330789976",
      license: "CC BY-SA 4.0",
      licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/",
      resized: true,
    },
    b: {
      src: "/compare/undersides/psilocybe-cyanescens-gills.jpg",
      width: 1280,
      height: 960,
      alt: "Two Wavy Caps seen from below: tan gills and white stems with grey-blue marks",
      caption: "Tan gills, a white stem with grey-blue marks",
      author: "Mandy Hackney",
      source: "https://www.inaturalist.org/observations/191233589",
      license: "CC BY 4.0",
      licenseUrl: "https://creativecommons.org/licenses/by/4.0/",
      resized: true,
    },
  },
  "galerina-marginata-vs-kuehneromyces-mutabilis": {
    heading: "Look at the ring and the stem",
    intro: "Funeral Bell is deadly, and the two look very alike: both have brownish gills and a ring. Stem scales can wear off, so neither photo can rule out Funeral Bell.",
    a: {
      src: "/compare/undersides/galerina-marginata-underside.jpg",
      width: 1280,
      height: 960,
      alt: "Funeral Bell lying on moss: tan gills, a ring near the cap and a stem with fine pale fibres",
      caption: "Tan gills, a ring, fine pale fibres on the stem",
      author: "Dan Molter",
      source: "https://commons.wikimedia.org/wiki/File:Galerina_marginata_61108.jpg",
      license: "CC BY-SA 3.0",
      licenseUrl: "https://creativecommons.org/licenses/by-sa/3.0/",
      cropped: true,
    },
    b: {
      src: "/compare/undersides/kuehneromyces-mutabilis-underside.jpg",
      width: 979,
      height: 733,
      alt: "Underside of a Sheathed Woodtuft: tan gills, a ragged ring and small scales on the stem below the ring",
      caption: "Tan gills, a ragged ring, small scales below it",
      author: "Björn S...",
      source: "https://commons.wikimedia.org/wiki/File:Sheathed_Woodtuft_-_Kuehneromyces_mutabilis_(24115500478).jpg",
      license: "CC BY-SA 2.0",
      licenseUrl: "https://creativecommons.org/licenses/by-sa/2.0/",
      cropped: true,
    },
  },
  // Batch 7 (DOOF-COMPARE-IMAGES-211): same body part in both photos, close up.
  "boletus-edulis-vs-tylopilus-felleus": {
    heading: "Look at the net on the stem",
    intro: "Both have a net pattern on the stem, so compare its colour. It can be faint or worn, and other boletes have nets too, so this is a clue, not proof.",
    a: {
      src: "/compare/undersides/boletus-edulis-stem.jpg",
      width: 1280,
      height: 960,
      alt: "Stem of a Porcini standing in leaf litter: a fine whitish net over pale brown, clearest just under the cap",
      caption: "Fine whitish net, clearest near the cap",
      author: "Bernard Spragg. NZ",
      source: "https://commons.wikimedia.org/wiki/File:King_Bolete_(Boletus_edulis)_(33540493432).jpg",
      license: "CC0",
      licenseUrl: "https://creativecommons.org/publicdomain/zero/1.0/",
      cropped: true,
    },
    b: {
      src: "/compare/undersides/tylopilus-felleus-stem.jpg",
      width: 1280,
      height: 960,
      alt: "Bitter Bolete lying on moss: a coarse brown net on a pale stem, and whitish pores under the cap",
      caption: "Coarse brown net. The pores here are still whitish; they turn pink with age",
      author: "Claude PAGE",
      source: "https://commons.wikimedia.org/wiki/File:Tylopilus_felleus_(2023-06-28).jpg",
      license: "CC BY-SA 4.0",
      licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/",
      cropped: true,
    },
  },
  "cantharellus-cibarius-vs-omphalotus-olearius": {
    intro: "Jack O'Lantern is poisonous. Compare blunt ridges with thin, blade-like gills. Both run down the stem, and photos can mislead, so this is a clue, not proof.",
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
      src: "/compare/undersides/omphalotus-olearius-gills.jpg",
      width: 1280,
      height: 960,
      alt: "Underside of a Jack O'Lantern beside a mossy trunk: thin, crowded orange gills running down onto the stem",
      caption: "Thin, crowded, blade-like gills",
      author: "Sarah Faulwetter",
      source: "https://commons.wikimedia.org/wiki/File:Omphalotus_olearius_23058140.jpg",
      license: "CC BY 4.0",
      licenseUrl: "https://creativecommons.org/licenses/by/4.0/",
      cropped: true,
    },
  },
  // Batch 8 (Doof DOOF-0802-159): both from below at a similar angle, showing gills, ring and upper stem.
  "chlorophyllum-molybdites-vs-macrolepiota-procera": {
    heading: "Look underneath",
    intro: "Compare the gills and the stem. Green-spored Parasol gills turn greenish as the spores ripen, but young ones are pale like a Parasol's, so pale gills do not rule it out.",
    a: {
      src: "/compare/undersides/chlorophyllum-molybdites-gills.jpg",
      width: 960,
      height: 853,
      alt: "Green-spored Parasol from below: pale green gills, a ring, and a smooth brownish stem",
      caption: "Greenish gills, smooth stem",
      author: "Liz Popich (Lizzie) at Mushroom Observer",
      source: "https://commons.wikimedia.org/wiki/File:Chlorophyllum_molybdites_(G._Mey.)_Massee_601042.jpg",
      license: "CC BY-SA 3.0",
      licenseUrl: "https://creativecommons.org/licenses/by-sa/3.0/",
      resized: true,
      cropped: true,
    },
    b: {
      src: "/compare/undersides/macrolepiota-procera-gills.jpg",
      width: 960,
      height: 853,
      alt: "Parasol Mushroom from below: cream gills, a thick ring, and a stem with brown bands",
      caption: "Cream gills, banded stem",
      author: "Pierre Mirosa",
      source: "https://commons.wikimedia.org/wiki/File:Coulemelle_ou_l%C3%A9piote.jpg",
      license: "CC BY-SA 4.0",
      licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/",
      resized: true,
      cropped: true,
    },
  },
  // Batch 9: both upright from the side, showing cap, ring, stem and base.
  "amanita-pantherina-vs-amanita-rubescens": {
    heading: "Look at the ring, stem and base",
    intro: "This Panther Cap has a white stem with a rough rim of tissue around the base. This Blusher has a creamy stem with pinkish-red stains. Stains can be faint or missing and the base can break off in the soil, so none of this rules out a Panther Cap.",
    a: {
      src: "/compare/undersides/amanita-pantherina-stem.jpg",
      width: 960,
      height: 1280,
      alt: "Panther Cap from the side: brown cap with white flecks, white ring, white stem and a rough rim around the base",
      caption: "White stem, rough rim at the base",
      author: "Thomas Pruß",
      source: "https://commons.wikimedia.org/wiki/File:Amanita_pantherina_(1).JPG",
      license: "CC BY-SA 3.0",
      licenseUrl: "https://creativecommons.org/licenses/by-sa/3.0/",
      resized: true,
      cropped: true,
    },
    b: {
      src: "/compare/undersides/amanita-rubescens-stem.jpg",
      width: 960,
      height: 1280,
      alt: "Blusher from the side: pale warty cap, hanging ring, and a creamy stem with pinkish-red stains near the base",
      caption: "Creamy stem, pinkish-red stains",
      author: "Björn Sothmann (Bjoerns)",
      source: "https://commons.wikimedia.org/wiki/File:Amanita_rubescens_-_micrographic_study_(Nordrhein-Westfalen,_Germany)_1.jpg",
      license: "CC BY-SA 4.0",
      licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/",
      resized: true,
      cropped: true,
    },
  },
};
