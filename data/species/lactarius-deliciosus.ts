import { SpeciesRecord } from "@/lib/types";

const CC_BY = { license: "CC BY 4.0", licenseUrl: "https://creativecommons.org/licenses/by/4.0/" };
const OPENED = "27 December 2026";

const species: SpeciesRecord = {
  template: 2,
  slug: "lactarius-deliciosus",
  commonName: "Saffron Milk Cap",
  scientificName: "Lactarius deliciosus",
  taxonomy: {
    kingdom: "Fungi",
    phylum: "Basidiomycota",
    class: "Agaricomycetes",
    order: "Russulales",
    family: "Russulaceae",
    genus: "Lactarius",
  },
  summary:
    "Saffron Milk Cap is an orange, ringed mushroom of European pine woods. Cut its gills and they leak orange milk, and damaged parts turn green. The poisonous Woolly Milk Cap has a similar shape and rings, but white milk. Similar orange milk caps in North America are different species.",
  glance: {
    size: "Cap 3 to 20 cm across, stem 3 to 8 cm tall",
    underside: "Crowded orange gills that stain green",
    sporePrint: "Pale pinkish buff to pale ochre",
    growsWith: "Pines, usually on the ground in needle litter or grass",
    season: "August to October in Britain and Ireland",
    range: "Europe, and planted pines in the Southern Hemisphere",
  },
  identification: {
    cap: "Orange to pinkish orange with darker rings, often with green patches when old. It starts domed with the edge rolled in, then sinks in the middle like a shallow vase. The surface is grainy and gets sticky when wet. Guides give widths from 3 to 20 cm.",
    gills: "Bright orange, crowded, and running a short way down the stem. They leak orange milk when cut, and turn green where they are bruised.",
    stem: "Short and stout, 3 to 8 cm tall and 1.5 to 2 cm thick, and hollow in older ones. Look for orange pits, especially near the base. The surface can also turn green with age.",
    flesh: "The milk is bright orange to red-orange and can slowly turn wine red, so a change to red does not rule this species out. Cut surfaces go green.",
    sporePrint: "Pale pinkish buff in one guide and pale ochre in another. Both are light, so the print will not separate it from other orange milk caps.",
    odor: "Fruity, according to one guide. Smell alone does not identify it.",
  },
  lookAlikes: [
    {
      name: "Woolly Milk Cap (Lactarius torminosus)",
      slug: "lactarius-torminosus",
      danger: "toxic",
      opening:
        "Cut the gills and look at the edge of the cap. Woolly Milk Cap has white milk and a hairy edge, and grows with birch. Saffron Milk Cap has orange milk and no hairs on the edge, and grows with pine. Both have rings, a rolled-in edge when young and a sunken middle when old, so the shape won't tell you. Woolly Milk Cap can cause serious stomach upset. If any of these points doesn't fit, treat the mushroom as unidentified.",
      pair: {
        view: "cap",
        file: "01-woolly-cap.jpg",
        shows: "Look at the edge of the cap: hairy on the Woolly Milk Cap, without hairs on Saffron Milk Cap.",
      },
      distinction:
        "The Woolly Milk Cap has white milk and a pink cap with a hairy edge, and grows with birch, while Saffron Milk Cap has orange milk, a cap without that wool, and grows with pine. Both have rings, a rolled-in edge when young and a sunken middle when old. If the milk, the cap edge or the tree does not fit, treat the mushroom as unidentified.",
    },
    {
      name: "False Saffron Milk Cap (Lactarius deterrimus)",
      danger: "other",
      distinction:
        "The False Saffron Milk Cap has a smooth stem without pits and grows mainly with spruce, while Saffron Milk Cap has a pitted stem and grows mainly with pine. Milk colour does not separate them: both start orange and can turn wine red. Both also go green with age or handling.",
    },
  ],
  edibility: "edible",
  edibilityNote:
    "European guides list this species as edible, and it is grown as a food crop in New Zealand. That is not advice to eat one you find. The Woolly Milk Cap, which looks similar, can cause serious stomach upset, and no photo, scan or single feature rules it out. NSW Health in Australia does not recommend picking or eating wild mushrooms at all. A related milk cap in western North America, often given the same name, sometimes causes stomach upset too.",
  habitat:
    "It lives in partnership with the roots of pines, including Scots, Aleppo, maritime, stone and Monterey pine. Look on the ground in pine woods and plantations. One guide also records it now and then in oak woodland.",
  season: "August to October in Britain and Ireland. In the pine plantations of New South Wales, Australia, it is most plentiful in autumn after rain.",
  range:
    "Native across Europe, from northern Sweden to southern Spain and east to Turkey and western Russia. It has been brought to Australia, Chile, South Africa and New Zealand with pines. North American records usually mean a relative, so dots there on the map are doubtful.",
  description:
    "This is one of the few woodland mushrooms that can be farmed, because growers can plant its partner tree. In New Zealand, pine seedlings with the fungus already on their roots first produced mushrooms in an Otago plantation in 2002. In a later trial, 42 seedlings were planted at Lincoln in 2007. The first mushrooms came in 2010, and by 2012 the trial had given 569 of them, about 30 kg.\n\nField guides in North America long used the same name for orange milk caps there. DNA work by the mycologist Jorinde Nuytinck found no overlap between the American and the European and Asian ones. The American species still have no settled names, which is why a guide from one continent can mislead you on the other.",
  onlyHere: "The full record of the Lincoln trial: 42 seedlings, 569 mushrooms, about 30 kg",
  names:
    "Linnaeus named it Agaricus deliciosus in 1753, and Samuel Frederick Gray moved it to Lactarius in 1821. Lactarius refers to the milk, and deliciosus suggests Linnaeus thought it tasted good. It is also called Red Pine Mushroom in the USA.",
  sources: [
    { id: "S1", title: "Lactarius deliciosus, Saffron Milkcap", publisher: "First Nature", url: "https://www.first-nature.com/fungi/lactarius-deliciosus.php", opened: OPENED },
    { id: "S2", title: "Lactarius deliciosus", publisher: "Naturalis Biodiversity Center", url: "https://mushrooms.linnaeus.naturalis.nl/linnaeus_ng/app/views/species/taxon.php?id=100461", opened: OPENED },
    { id: "S3", title: "Lactarius deliciosus", publisher: "MushroomExpert", url: "https://www.mushroomexpert.com/lactarius_deliciosus.html", opened: OPENED },
    { id: "S4", title: "Mushrooms in NSW State forests", publisher: "Forestry Corporation of NSW", url: "https://www.forestrycorporation.com.au/__data/assets/pdf_file/0003/438240/mushrooming-in-nsw-state-forests.pdf.pdf", opened: OPENED },
    { id: "S5", title: "The cultivation of Lactarius with edible mushrooms", publisher: "Italian Journal of Mycology, 2021", url: "https://italianmycology.unibo.it/article/download/12908/12803", opened: OPENED },
    { id: "S6", title: "Lactarius deliciosus and Pinus radiata in New Zealand", publisher: "Mycorrhiza, 2014", url: "https://link.springer.com/article/10.1007/s00572-014-0570-y", opened: OPENED },
    { id: "S7", title: "Lactarius torminosus, Woolly Milkcap", publisher: "First Nature", url: "https://www.first-nature.com/fungi/lactarius-torminosus.php", opened: OPENED },
    { id: "S8", title: "Lactarius torminosus", publisher: "Naturalis Biodiversity Center", url: "https://mushrooms.linnaeus.naturalis.nl/linnaeus_ng/app/views/species/taxon.php?id=100473", opened: OPENED },
    { id: "S9", title: "Mushrooms causing gastrointestinal distress", publisher: "Fungi magazine, 2023", url: "https://www.fungimag.com/spring-2023-articles/V16I1-Gastro.pdf", opened: OPENED },
    { id: "S10", title: "Lactarius deterrimus, False Saffron Milkcap", publisher: "First Nature", url: "https://www.first-nature.com/fungi/lactarius-deterrimus.php", opened: OPENED },
    { id: "S11", title: "Lactarius deterrimus", publisher: "MushroomExpert", url: "https://www.mushroomexpert.com/lactarius_deterrimus.html", opened: OPENED },
    { id: "S12", title: "Western saffron milk cap", publisher: "Beaty Biodiversity Museum, University of British Columbia", url: "https://explore.beatymuseum.ubc.ca/mushroomsup/L_deliciosus.html", opened: OPENED },
  ],
  cites: {
    summary: ["S1", "S3", "S7"],
    "identification.cap": ["S1", "S2"],
    "identification.gills": ["S1", "S2"],
    "identification.stem": ["S1", "S2", "S3"],
    "identification.flesh": ["S1", "S5"],
    "identification.sporePrint": ["S1", "S2"],
    "identification.odor": ["S1"],
    "lookAlikes.0.opening": ["S1", "S7", "S8", "S9"],
    "lookAlikes.0": ["S1", "S7", "S8"],
    "lookAlikes.1": ["S1", "S3", "S10", "S11"],
    edibilityNote: ["S1", "S2", "S4", "S6", "S7", "S9", "S12"],
    habitat: ["S1", "S3", "S5"],
    season: ["S1", "S4"],
    range: ["S3", "S5"],
    description: ["S3", "S6"],
    names: ["S1"],
  },
  gbifKey: 5248629,
  stories: [],
  funFacts: [],
  seoQueries: [],
  images: [
    {
      filename: "full-736316795.jpg",
      view: "full",
      alt: "Two Saffron Milk Caps standing in grass, seen from the side, with sunken orange caps and gills running onto the stems",
      note: "Two older ones from the side: sunken caps, and gills running onto the stem.",
      source: "iNaturalist",
      sourceUrl: "https://www.inaturalist.org/observations/401183663",
      author: "Piotr Panek",
      ...CC_BY,
    },
    {
      filename: "cap-563646772.jpg",
      view: "cap",
      alt: "Saffron Milk Cap from above, a round orange cap with paler and darker rings",
      note: "Orange blotches and rings on the cap, seen from above.",
      source: "iNaturalist",
      sourceUrl: "https://www.inaturalist.org/observations/312200661",
      author: "Полина Полежанкина",
      ...CC_BY,
    },
    {
      filename: "underside-243825641.jpg",
      view: "underside",
      alt: "Underside of a Saffron Milk Cap, with crowded pale orange gills meeting a short orange stem",
      note: "Crowded orange gills that run a short way down the stem.",
      source: "iNaturalist",
      sourceUrl: "https://www.inaturalist.org/observations/142238464",
      author: "Katrin Simon",
      ...CC_BY,
    },
    {
      filename: "stem-342913293.jpg",
      view: "stem",
      alt: "Two picked Saffron Milk Caps in grass, one showing its gills and one showing the pitted, pale orange stem",
      note: "The darker orange spots on the stem are the pits.",
      source: "iNaturalist",
      sourceUrl: "https://www.inaturalist.org/observations/194990597",
      author: "Lucian Clanet",
      ...CC_BY,
    },
    {
      filename: "cut-51575513877.jpg",
      view: "cut",
      alt: "Saffron Milk Cap cut in half lengthwise beside a whole one, showing orange flesh and a pitted stem",
      note: "Cut lengthwise, the flesh is orange. The whole one shows the pits.",
      source: "Wikimedia Commons",
      sourceUrl: "https://commons.wikimedia.org/wiki/File:Lactarius_deliciosus_-_Saffron_Milkcap_(51575513877).jpg",
      author: "Lukas Large",
      license: "CC BY-SA 2.0",
      licenseUrl: "https://creativecommons.org/licenses/by-sa/2.0/",
    },
    {
      filename: "habitat-234878069.jpg",
      view: "habitat",
      alt: "A cluster of Saffron Milk Caps in short grass scattered with fallen pine needles",
      note: "In short grass with fallen pine needles, Sweden, October.",
      source: "iNaturalist",
      sourceUrl: "https://www.inaturalist.org/observations/137514052",
      author: "Jens Ullenius",
      license: "CC0",
      licenseUrl: "https://creativecommons.org/publicdomain/zero/1.0/",
    },
  ],
};

export default species;
