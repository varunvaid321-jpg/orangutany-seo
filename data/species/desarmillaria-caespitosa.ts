import type { SpeciesImage, SpeciesRecord } from "@/lib/types";

const CC_BY = { license: "CC BY 4.0", licenseUrl: "https://creativecommons.org/licenses/by/4.0/", source: "iNaturalist" };
const identified = "Identified from photos by iNaturalist users, not by microscope or DNA. Honey mushrooms look alike, and they can make people ill.";

const images: SpeciesImage[] = [
  {
    filename: "full.jpg", view: "full", identified, ...CC_BY,
    alt: "Cluster of tan Ringless Honey Mushrooms with darker scales on the caps, growing among grass and dead leaves",
    note: "A whole cluster, with darker scales on the caps.",
    sourceUrl: "https://www.inaturalist.org/observations/7404655", author: "Alan Rockefeller",
  },
  {
    filename: "cap.jpg", view: "cap", identified, ...CC_BY,
    alt: "Ringless Honey Mushroom caps seen from above, pale tan with brown scales gathered in the middle",
    note: "Caps from above. The brown scales sit mostly in the middle.",
    sourceUrl: "https://www.inaturalist.org/observations/57871472", author: "luna2077",
  },
  {
    filename: "underside.jpg", view: "underside", identified, ...CC_BY,
    alt: "Brownish gills of an older Ringless Honey Mushroom lying on its side, with two more standing in grass",
    note: "Older gills, already brownish. Brownish gills are also seen on the deadly Funeral Bell.",
    sourceUrl: "https://www.inaturalist.org/observations/7404655", author: "Alan Rockefeller",
  },
  {
    filename: "stem.jpg", view: "stem", identified, ...CC_BY,
    alt: "Picked cluster of Ringless Honey Mushrooms with whitish gills and long pale stems joined at the base",
    note: "Another cluster, with gills that are still whitish and stems joined at the base.",
    sourceUrl: "https://www.inaturalist.org/observations/126889194", author: "Annie Weissman",
  },
  {
    filename: "habitat.jpg", view: "habitat", identified, ...CC_BY,
    alt: "Large cluster of honey-colored Ringless Honey Mushrooms rising from low green plants on the ground",
    note: "A large cluster that looks as if it grows from soil.",
    sourceUrl: "https://www.inaturalist.org/observations/93059974", author: "Erin Collins",
  },
];

const species: SpeciesRecord = {
  template: 2,
  slug: "desarmillaria-caespitosa",
  commonName: "Ringless Honey Mushroom",
  scientificName: "Desarmillaria caespitosa",
  taxonomy: {
    kingdom: "Fungi",
    phylum: "Basidiomycota",
    class: "Agaricomycetes",
    order: "Agaricales",
    family: "Physalacriaceae",
    genus: "Desarmillaria",
  },
  summary:
    "Do not eat the Ringless Honey Mushroom. Its edibility is uncertain: vomiting, diarrhea and cramps have been reported after people ate cooked ones. The deadly Funeral Bell and the toxic Jack O'Lantern can look like it. In a 2021 study, researchers found that the American ringless honey mushroom and its European namesake look different, belong to separate lines and do not interbreed. It has a tan to cinnamon brown cap, no ring on the stem, and forms large clusters around trees and stumps in eastern North America.",
  glance: {
    size: "Cap 2.5 to 10 cm across, stem 5 to 20 cm tall",
    underside: "Whitish gills that can stain pinkish to brownish",
    sporePrint: "White",
    growsWith: "Trees and stumps, especially oaks and silver maple",
    season: "Late summer and fall in eastern North America",
    range: "Eastern North America, west to Texas and Oklahoma",
  },
  identification: {
    cap: "MushroomExpert gives 3 to 6 cm across, the Missouri Department of Conservation 2.5 to 10 cm. Rounded at first, then flat, with the edge turning up with age. Tan, honey or cinnamon brown, sometimes yellow, and dry. Young caps are covered in darker brown scales, which sit mostly in the middle of mature caps.",
    gills: "Whitish gills that can stain pinkish to brownish. They run down the stem or nearly so, with many short gills in between.",
    stem: "5 to 8 cm tall and 0.5 to 1 cm thick in one guide, 5 to 20 cm tall in another. Off-white near the top, brownish and almost hairy below, narrowing to the base. There is no ring. Stems in a cluster are often joined at the base.",
    flesh: "Whitish to watery tan. It does not change when cut.",
    sporePrint: "White.",
    odor: "Not distinctive.",
  },
  lookAlikes: [
    {
      name: "Funeral Bell (Galerina marginata)",
      slug: "galerina-marginata",
      danger: "deadly",
      distinction:
        "The deadly Funeral Bell usually has a smooth cap and a rusty brown spore print, while Ringless Honey Mushroom usually has brown scales on the cap and a white print. The scales can be few on older caps. A white print does not show that a mushroom is safe: deadly Amanita species have white prints too. Both have brownish caps, often in clusters on wood, in the same months. Both can grow from buried wood and look as if they come from soil. Gill colors can overlap as mushrooms age. A missing ring, a dry cap or any other single feature cannot rule out Funeral Bell. Both can grow in clusters on wood, so check every mushroom, not just one. If the print or the cap is unclear, treat it as deadly. Funeral Bell, also called Deadly Galerina, holds amatoxins, which cooking does not destroy. Symptoms can take 6 to 12 hours or longer to start and can ease for a while, but liver failure, kidney injury and death can follow. Get medical help right away, before any symptoms start.",
      opening:
        "Compare the caps and the spore prints. The deadly Funeral Bell usually has a smooth cap and a rusty brown print. Ringless Honey Mushroom usually has brown scales on the cap, which can be few on older caps, and a white print. A white print does not show that a mushroom is safe: deadly Amanita species have white prints too. Gill colors can overlap as mushrooms age. A missing ring, a dry cap or any other single feature cannot rule out Funeral Bell. Both can grow in clusters on wood, so check every mushroom, not just one. If the print or the cap is unclear, treat it as deadly. Do not eat either one: people have been ill after eating cooked mushrooms identified as Ringless Honey too.",
      pair: { view: "cap", file: "04-field.jpg", shows: "Look at the caps: brown scales in the middle on Ringless Honey, smooth on Funeral Bell. Scales can be few on older caps, so this alone proves nothing." },
    },
    {
      name: "Jack O'Lantern (Omphalotus illudens)",
      danger: "toxic",
      distinction:
        "The toxic Jack O'Lantern has orange to yellowish orange gills and an orange to yellowish orange stem, darker toward the base, while Ringless Honey Mushroom has whitish gills and a stem that is off-white near the top and brownish below. Both grow in dense clusters at the base of trees and over buried wood, oaks among them, with gills running down the stem. Ringless Honey can have a yellowish cap, so cap color does not settle it, and both have pale spore prints. If the gill or stem colors are hard to judge, leave the mushroom unidentified and do not eat it. Jack O'Lantern can cause vomiting, diarrhea and abdominal pain.",
    },
  ],
  edibility: "inedible",
  edibilityNote:
    "Edibility uncertain. Diarrhea, cramps and vomiting have been reported after people ate cooked mushrooms identified as ringless honey mushrooms. In two reports the illness began 5 and 20 hours after the meal. The reports use the older name Armillaria tabescens. One guide lists it as edible with thorough cooking and warns of serious stomach upset, but cooking did not prevent these cases.",
  habitat:
    "Large clusters at the base of trees and stumps, especially oaks and silver maple. Often on lawns, where it looks as if it grows from soil but comes from buried roots or wood.",
  season: "Late summer and fall in eastern North America, September to November in Missouri.",
  range:
    "Eastern North America, from about the Great Lakes south, and west to Texas and Oklahoma. Specimens from the United States and Mexico were part of the 2021 study. The European ringless honey fungus is a different species.",
  description:
    "An old mushroom with a new name. It was described in 1847, but for a long time American ones went under the name of a European species. In 2021 researchers showed that the two look different, belong to separate lines and do not interbreed.\n\nThe underground threads of most Armillaria species glow in the dark. Those of this one don't, according to a University of Florida guide. It is also the most common cause of Armillaria root rot in Florida.\n\nA report from Georgia, 1 November 2020: an older adult ate fewer than 10 well-cooked caps and had diarrhea and cramps 20 hours later. One other person was not affected. The North American Mycological Association recorded this case under the name Armillaria tabescens.",
  onlyHere:
    "A report from Georgia, 1 November 2020: an older adult ate fewer than 10 well-cooked caps and had diarrhea and cramps 20 hours later. One other person was not affected. The North American Mycological Association recorded this case under the name Armillaria tabescens",
  names:
    "The name comes from the Latin caespes, sod or turf, for the way it grows in tufts. It was first described in 1847 as Lentinus caespitosus. Many books and older pages about North America call it Armillaria tabescens or Desarmillaria tabescens, which are names of the European species.",
  sources: [
    { id: "S1", title: "Ringless Honey Mushroom", publisher: "Missouri Department of Conservation", url: "https://mdc.mo.gov/discover-nature/field-guide/ringless-honey-mushroom", opened: "29 December 2026" },
    { id: "S2", title: "Armillaria tabescens", publisher: "MushroomExpert", url: "https://mushroomexpert.com/armillaria_tabescens.html", opened: "29 December 2026" },
    { id: "S3", title: "Desarmillaria caespitosa, on the 2021 study in Mycologia 113:4 by Antonín and others", publisher: "National Plant Diagnostic Network", url: "https://npdn.org/node/854", opened: "29 December 2026" },
    { id: "S5", title: "Armillaria Root Rot, ENH1217", publisher: "University of Florida IFAS Extension", url: "https://journals.flvc.org/edis/article/download/121104/119792/181411", opened: "29 December 2026" },
    { id: "S6", title: "2018 to 2020 Summary of Mushroom Poisoning Reports", publisher: "North American Mycological Association", url: "https://namyco.org/wp-content/uploads/2023/08/2018-2020_Summary_of_Mushroom_Poisoning_Reports_Corrected_final.pdf", opened: "29 December 2026" },
    { id: "S7", title: "Poisonings in Canada and the US, volume 18", publisher: "Fungi magazine, 2025", url: "https://www.fungimag.com/v18i1/v18i1-Poisoning-In-Canada-US.pdf", opened: "29 December 2026" },
    { id: "S8", title: "Mushroom Poisoning Syndromes", publisher: "North American Mycological Association", url: "https://namyco.org/interests/toxicology/mushroom-poisoning-syndromes/", opened: "29 December 2026" },
    { id: "S9", title: "Species match, Desarmillaria caespitosa", publisher: "GBIF", url: "https://api.gbif.org/v1/species/match?name=Desarmillaria%20caespitosa&kingdom=Fungi", opened: "28 December 2026" },
    { id: "S11", title: "Deadly Galerina", publisher: "Missouri Department of Conservation", url: "https://mdc.mo.gov/discover-nature/field-guide/deadly-galerina", opened: "29 December 2026" },
    { id: "S12", title: "Galerina marginata", publisher: "MushroomExpert", url: "https://mushroomexpert.com/galerina_marginata.html", opened: "29 December 2026" },
    { id: "S13", title: "Jack-o'-lantern", publisher: "Missouri Department of Conservation", url: "https://mdc.mo.gov/discover-nature/field-guide/jack-o-lantern", opened: "29 December 2026" },
    { id: "S17", title: "Poisonous Mushrooms", publisher: "California Department of Public Health", url: "https://www.cdph.ca.gov/Programs/CCDPHP/DEODC/EHIB/Pages/EIS/Poisonous-Mushrooms.aspx", opened: "29 December 2026" },
    { id: "S18", title: "Names once used for Desarmillaria caespitosa", publisher: "GBIF", url: "https://api.gbif.org/v1/species/12258431/synonyms", opened: "29 December 2026" },
    { id: "S19", title: "Mushrooms", publisher: "Illinois Poison Center", url: "https://www.illinoispoisoncenter.org/health-safety/house-garden-and-garage/mushrooms/", opened: "29 December 2026" },
    { id: "S20", title: "Omphalotus illudens", publisher: "MushroomExpert", url: "https://www.mushroomexpert.com/omphalotus_illudens.html", opened: "29 December 2026" },
    { id: "S21", title: "Amanita phalloides, Death Cap", publisher: "Beaty Biodiversity Museum, University of British Columbia", url: "https://explore.beatymuseum.ubc.ca/mushroomsup/A_phalloides.html", opened: "29 December 2026" },
    { id: "S22", title: "Amatoxin protocol, revised July 2022", publisher: "Ontario Poison Centre", url: "https://www.ontariopoisoncentre.ca/siteassets/pdfs/english/protocols/amatoxin_revised-july-2022.pdf", opened: "29 December 2026" },
  ],
  cites: {
    summary: ["S1", "S2", "S3", "S6", "S7", "S11", "S13"],
    "identification.cap": ["S1", "S2"],
    "identification.gills": ["S1", "S2"],
    "identification.stem": ["S1", "S2"],
    "identification.flesh": ["S2"],
    "identification.sporePrint": ["S1", "S2"],
    "identification.odor": ["S2"],
    "lookAlikes.0": ["S1", "S2", "S8", "S11", "S12", "S17", "S21", "S22"],
    "lookAlikes.0.opening": ["S1", "S2", "S6", "S7", "S11", "S12", "S21"],
    "lookAlikes.1": ["S1", "S2", "S13", "S19", "S20"],
    edibilityNote: ["S1", "S6", "S7"],
    habitat: ["S1", "S2"],
    season: ["S1", "S2"],
    range: ["S2", "S3"],
    description: ["S3", "S5", "S6", "S18"],
    names: ["S2", "S3", "S9", "S18"],
  },
  gbifKey: 12258431,
  stories: [],
  funFacts: [],
  seoQueries: [],
  images,
};

export default species;
