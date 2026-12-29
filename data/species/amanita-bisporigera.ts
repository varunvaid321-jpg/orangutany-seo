import type { SpeciesImage, SpeciesRecord } from "@/lib/types";

const CC_BY = { license: "CC BY 4.0", licenseUrl: "https://creativecommons.org/licenses/by/4.0/", source: "iNaturalist" };
const CC_BY_SA = { license: "CC BY-SA 4.0", licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/", source: "iNaturalist" };
const CC0 = { license: "CC0", licenseUrl: "https://creativecommons.org/publicdomain/zero/1.0/", source: "iNaturalist" };
const fromPhotos = "Identified from photos by iNaturalist users, not by microscope or DNA. The eastern destroying angels look alike, and all of them should be treated as deadly.";
/** The iNaturalist pages of these two carry DNA entries, so "not by DNA" would be wrong. */
const byUsers = "Identified by iNaturalist users. The eastern destroying angels look alike, and all of them should be treated as deadly.";

const images: SpeciesImage[] = [
  {
    filename: "full.jpg", view: "full", identified: fromPhotos, ...CC_BY_SA,
    alt: "Whole white Eastern Destroying Angel lying on pine needles, with cap, ring, long stem and cup at the base",
    note: "The whole mushroom, with the ring near the top and the cup at the base.",
    sourceUrl: "https://www.inaturalist.org/observations/16345075", author: "pinonbistro",
  },
  {
    filename: "cap.jpg", view: "cap", identified: fromPhotos, ...CC0,
    alt: "Young white egg-shaped cap of an Eastern Destroying Angel on a white stem, with soil over its base",
    note: "A young cap, still egg-shaped. Soil covers part of the base.",
    sourceUrl: "https://www.inaturalist.org/observations/60651731", author: "Bethany Teigen",
  },
  {
    filename: "underside.jpg", view: "underside", identified: byUsers, ...CC0,
    alt: "White crowded gills of an Eastern Destroying Angel seen from below, with its white stem and cup on dead leaves",
    note: "White gills, seen from below.",
    sourceUrl: "https://www.inaturalist.org/observations/27955873", author: "Robert Simcox",
  },
  {
    filename: "stem.jpg", view: "stem", identified: byUsers, ...CC0,
    alt: "Two Eastern Destroying Angels lying on dead leaves, showing skirt-like rings and swollen bases in white cups",
    note: "Skirt-like rings near the top, and swollen bases in white cups.",
    sourceUrl: "https://www.inaturalist.org/observations/27476899", author: "Robert Simcox",
  },
  {
    filename: "cut.jpg", view: "cut", identified: fromPhotos, ...CC_BY,
    alt: "Grown Eastern Destroying Angel cut lengthwise, white all the way through the cap, stem and base",
    note: "A grown mushroom cut lengthwise, white throughout.",
    sourceUrl: "https://www.inaturalist.org/observations/28090698", author: "Brian C. Hunt",
  },
  {
    filename: "habitat.jpg", view: "habitat", identified: fromPhotos, ...CC_BY,
    alt: "Two young white Eastern Destroying Angels standing on a woodland floor at the foot of a tree",
    note: "On a woodland floor, at the foot of a tree.",
    sourceUrl: "https://www.inaturalist.org/observations/55164945", author: "Brian C. Hunt",
  },
];

const species: SpeciesRecord = {
  template: 2,
  slug: "amanita-bisporigera",
  commonName: "Eastern Destroying Angel",
  scientificName: "Amanita bisporigera",
  taxonomy: {
    kingdom: "Fungi",
    phylum: "Basidiomycota",
    class: "Agaricomycetes",
    order: "Agaricales",
    family: "Amanitaceae",
    genus: "Amanita",
  },
  summary:
    "The Eastern Destroying Angel is deadly. It is a white mushroom that contains amatoxins, and eating it can destroy the liver and kill. If anyone may have eaten one, get medical help right away and do not wait for symptoms. In a published case, a woman fell ill nine hours after eating mushrooms she had picked, and died of liver failure despite hospital care. It is mistaken for meadow mushrooms, young puffballs and Stubble Rosegill.",
  glance: {
    size: "Cap 2.5 to 13 cm across, stem 5.5 to 14 cm tall",
    underside: "White, crowded gills",
    sporePrint: "White",
    growsWith: "Oaks and possibly other hardwoods",
    season: "Summer and fall in eastern North America",
    range: "Eastern North America, from Texas to the Maritime provinces of Canada",
  },
  identification: {
    cap: "2.5 to 10 cm across in one guide, 5 to 13 cm in another. Egg-shaped at first, flattening with age, sometimes with a low bump in the middle. Smooth, dry or slightly sticky. White to ivory, now and then tinged yellow or pink. The edge is usually without lines.",
    gills: "White gills that stay white. They are crowded, with many short gills in between, and free of the stem or nearly so.",
    stem: "5.5 to 14 cm tall and 0.5 to 2 cm thick. White, with a thin skirt-like ring near the top. The swollen base sits inside a white sac-like cup, which is often below the soil surface.",
    flesh: "White throughout.",
    sporePrint: "White.",
    odor: "None to speak of when young, unpleasant with age.",
  },
  lookAlikes: [
    {
      name: "Eastern meadow mushrooms (Agaricus species)",
      danger: "other",
      distinction:
        "The deadly Eastern Destroying Angel usually has white gills at every age and a swollen stem base in a sac-like cup, while meadow mushrooms have pink, then dark brown gills and no cup. Mistaking a destroying angel for this look-alike can be fatal. White gills are a reason to leave a mushroom alone, and gills of another color do not prove it is safe. Both have a white cap, a ring on the stem and crowded gills free of the stem, and both can grow in the same grassy places. The cup is often below the soil and can be left behind when the mushroom is picked. Rain can destroy the ring and the bulb. A missing cup or ring cannot rule out a destroying angel. A meadow mushroom button hides its gills under a white veil, so gill color can't be seen yet.",
    },
    {
      name: "Common Puffball (Lycoperdon perlatum)",
      slug: "lycoperdon-perlatum",
      danger: "other",
      distinction:
        "The deadly Eastern Destroying Angel button can show a developing cap, gills and stem when cut lengthwise, and has a white sac-like cup at its base, while a Common Puffball has no cup, no cap and no gills. Mistaking a destroying angel for this look-alike can be fatal. If you see that outline, throw it away. A plain white inside does not prove a mushroom is a puffball or safe. The cup can be buried or broken, and not finding a cup proves nothing. Both can be white and rounded at ground level: before it opens, a destroying angel is a white egg-shaped ball. The surface proves nothing. A destroying angel cap is usually bald but can carry a patch of veil, and puffball warts fall off with age. Other Amanita buttons have warts too, Fly Agaric for one. Cutting one open can give a reason to throw it away, but never proof that it is safe.",
      opening:
        "Before it opens, the deadly Eastern Destroying Angel is a white egg-shaped ball at ground level, and mistaking it for a Common Puffball can be fatal. Cut lengthwise, its button can show a developing cap, gills and stem. If you see that outline, throw it away. At its base it has a white sac-like cup, which can be buried or broken. A Common Puffball has no cup, no cap and no gills. Not finding a cup proves nothing, and neither does the surface. Cutting one open can give a reason to throw it away, but never proof that it is safe.",
    },
    {
      name: "Stubble Rosegill (Volvopluteus gloiocephalus)",
      danger: "other",
      distinction:
        "The deadly Eastern Destroying Angel has a skirt-like ring near the top of the stem, which can be lost, and gills that stay white, while Stubble Rosegill has no ring and its gills turn pink with age. A mistake here can kill. A missing ring does not rule out a destroying angel. Both have a whitish cap, free crowded gills, a tall white stem and the same sac-like cup at the base. Young Stubble Rosegill gills are white as well. The ring on a destroying angel can be lost, so no ring does not clear a mushroom.",
    },
  ],
  edibility: "deadly",
  edibilityNote:
    "Contains amatoxins. Symptoms often don't start until 6 to 24 hours after eating: vomiting, diarrhea and cramps. They can ease for a while, but the danger is not over. Severe poisoning can cause liver failure and death, and the kidneys can be harmed too. Anyone who may have eaten one needs medical help right away, before any symptoms start. In one published case symptoms began 9 hours after the meal and the patient died despite hospital care. Pets are at risk too.",
  habitat:
    "Lives with the roots of oaks and possibly other hardwoods. On the ground in mixed woods, and in grass near trees.",
  season: "Summer and fall in eastern North America. June to November in Missouri.",
  range:
    "Eastern North America, from Texas to the northern woods and the Maritime provinces of Canada. Other deadly destroying angels grow elsewhere, including Amanita ocreata in the west.",
  description:
    "Two spores, not four. The spore-bearing cells of this species usually carry two spores each. The other eastern destroying angels usually carry four, but the count can vary, and seeing it takes a microscope.\n\nA drop of potassium hydroxide (KOH) can turn the cap bright yellow. Other deadly destroying angels, such as the western Amanita ocreata, can react the same way, and some do not react at all. The test cannot name the species or show that a mushroom is safe.\n\nTwo cases come from New York. One is the Ithaca poisoning told below. The second was reported by physicians at New York Hospital Queens in 2011: a woman of 53 fell ill 9 hours after eating mushrooms she had picked, and died of liver failure.",
  onlyHere: "Two New York cases. Ithaca, 18 July 2006: a man ate destroying angels he had taken for inky caps, was ill before dawn, and went back to work within two weeks of leaving the hospital. The second was reported by physicians at New York Hospital Queens in 2011: a woman of 53 fell ill 9 hours after eating mushrooms she had picked, and died of liver failure",
  names:
    "Bisporigera means \"bearing two spores\": in this species the spore-bearing cells usually carry two spores instead of four. An older name is Amanitina bisporigera. \"Destroying angel\" is a shared name for several deadly white Amanita species. Older guides called the North American ones Amanita virosa or Amanita verna, which are European species.",
  sources: [
    { id: "S1", title: "Amanita bisporigera", publisher: "MushroomExpert", url: "https://www.mushroomexpert.com/amanita_bisporigera", opened: "28 December 2026" },
    { id: "S2", title: "Destroying Angel", publisher: "Missouri Department of Conservation", url: "https://mdc.mo.gov/discover-nature/field-guide/destroying-angel", opened: "28 December 2026" },
    { id: "S3", title: "Amanitas", publisher: "Missouri Department of Conservation", url: "https://mdc.mo.gov/discover-nature/field-guide/amanitas", opened: "28 December 2026" },
    { id: "S4", title: "Mushroom Poisoning Syndromes", publisher: "North American Mycological Association", url: "https://namyco.org/interests/toxicology/mushroom-poisoning-syndromes/", opened: "28 December 2026" },
    { id: "S5", title: "Amanita bisporigera, pages 66 and 67", publisher: "Oklahoma Native Plant Record, Oklahoma State University", url: "https://ojs.library.okstate.edu/osu/index.php/ONPR/article/download/8321/7633", opened: "28 December 2026" },
    { id: "S6", title: "Amanita bisporigera-Induced Hepatic Failure: A Fatal Case of Mushroom Ingestion (Nici and Kim, 2011)", publisher: "PubMed Central, National Library of Medicine", url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC4411896", opened: "28 December 2026" },
    { id: "S8", title: "Agaricus campestris", publisher: "MushroomExpert", url: "https://www.mushroomexpert.com/agaricus_campestris.html", opened: "28 December 2026" },
    { id: "S9", title: "Gem-Studded Puffball", publisher: "Missouri Department of Conservation", url: "https://mdc.mo.gov/discover-nature/field-guide/gem-studded-puffball", opened: "28 December 2026" },
    { id: "S10", title: "Species match, Amanita bisporigera", publisher: "GBIF", url: "https://api.gbif.org/v1/species/match?name=Amanita%20bisporigera&kingdom=Fungi", opened: "28 December 2026" },
    { id: "S13", title: "Mushroom of the Month, April 2015 (by the author of S1, so not a separate opinion)", publisher: "Wisconsin Mycological Society", url: "https://wisconsinmycologicalsociety.org/mushroomofthemonth/archives/04-2015", opened: "28 December 2026" },
    { id: "S14", title: "Lycoperdon perlatum, Common Puffball", publisher: "First Nature", url: "https://www.first-nature.com/fungi/lycoperdon-perlatum.php", opened: "28 December 2026" },
    { id: "S15", title: "Amanita phalloides, Death cap (on Amanita buttons and puffballs)", publisher: "Beaty Biodiversity Museum, University of British Columbia", url: "https://explore.beatymuseum.ubc.ca/mushroomsup/A_phalloides.html", opened: "28 December 2026" },
    { id: "S16", title: "Volvopluteus gloiocephalus, Stubble Rosegill", publisher: "First Nature", url: "https://www.first-nature.com/fungi/volvopluteus-gloiocephalus.php", opened: "28 December 2026" },
    { id: "S17", title: "Stubble Rosegill", publisher: "Minnesota Seasons", url: "https://www.minnesotaseasons.com/Fungi/Stubble_Rosegill.html", opened: "28 December 2026" },
    { id: "S18", title: "I survived the \"Destroying Angel\" (guest post, 22 November 2006)", publisher: "Cornell Mushroom Blog, Cornell University", url: "https://blog.mycology.cornell.edu/?p=68", opened: "28 December 2026" },
    { id: "S19", title: "Poisonous Mushrooms", publisher: "California Department of Public Health", url: "https://www.cdph.ca.gov/Programs/CCDPHP/DEODC/EHIB/Pages/EIS/Poisonous-Mushrooms.aspx", opened: "29 December 2026" },
    { id: "S20", title: "Mushroom (Toadstool) Poisoning", publisher: "MSD Manuals", url: "https://www.msdmanuals.com/home/injuries-and-poisoning/poisoning/mushroom-toadstool-poisoning", opened: "29 December 2026" },
    { id: "S21", title: "Meadow Mushroom", publisher: "Missouri Department of Conservation", url: "https://mdc.mo.gov/discover-nature/field-guide/meadow-mushroom", opened: "29 December 2026" },
    { id: "S22", title: "Toxic polypeptides, Plants Poisonous to Livestock", publisher: "Cornell University, Animal Science", url: "https://poisonousplants.ansci.cornell.edu/toxicagents/polypeptides.html", opened: "29 December 2026" },
    { id: "S23", title: "Amanita section Phalloideae", publisher: "Mushroom, the Journal", url: "https://www.mushroomthejournal.com/amanita-section-phalloideae/", opened: "29 December 2026" },
    { id: "S24", title: "Amanita ocreata, The Fungi of California", publisher: "MykoWeb", url: "https://mykoweb.com/CAF/species/Amanita_ocreata.html", opened: "29 December 2026" },
  ],
  cites: {
    summary: ["S1", "S2", "S4", "S6", "S9", "S16", "S17", "S19"],
    "identification.cap": ["S1", "S2", "S5"],
    "identification.gills": ["S1", "S2"],
    "identification.stem": ["S1", "S2", "S3"],
    "identification.flesh": ["S1"],
    "identification.sporePrint": ["S1", "S2"],
    "identification.odor": ["S1"],
    "lookAlikes.0": ["S1", "S2", "S3", "S8", "S21", "S22"],
    "lookAlikes.1": ["S1", "S2", "S3", "S9", "S14", "S15", "S22"],
    "lookAlikes.1.opening": ["S1", "S3", "S9", "S14", "S15", "S22"],
    "lookAlikes.2": ["S1", "S2", "S3", "S16", "S17"],
    edibilityNote: ["S2", "S4", "S6", "S19", "S20"],
    habitat: ["S1", "S2", "S5"],
    season: ["S1", "S2"],
    range: ["S1", "S13"],
    description: ["S1", "S6", "S18", "S23", "S24"],
    names: ["S1", "S5", "S10", "S23"],
  },
  gbifKey: 5452051,
  stories: [
    {
      title: "A destroying-angel poisoning",
      text: "In July 2006 a visitor to Upper Buttermilk State Park in Ithaca, New York, picked young mushrooms he took for inky caps and ate them that evening. He had noticed an Amanita nearby. Before dawn he was ill with severe vomiting and diarrhea. Cornell mycologist Kathie Hodge identified a destroying angel. He did not need a transplant and went back to work within two weeks of leaving the hospital, but his kidney values took about six weeks to return to normal, and he likely has some lasting damage.",
      location: "Ithaca, New York, USA",
      source: "Cornell Mushroom Blog, Cornell University",
      sourceUrl: "https://blog.mycology.cornell.edu/?p=68",
    },
  ],
  funFacts: [],
  seoQueries: [],
  images,
};

export default species;
