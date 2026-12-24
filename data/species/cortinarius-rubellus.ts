import { SpeciesRecord } from "@/lib/types";

const species: SpeciesRecord = {
  slug: "cortinarius-rubellus",
  commonName: "Deadly Webcap",
  scientificName: "Cortinarius rubellus",
  taxonomy: {
    kingdom: "Fungi",
    phylum: "Basidiomycota",
    class: "Agaricomycetes",
    order: "Agaricales",
    family: "Cortinariaceae",
    genus: "Cortinarius",
  },
  summary:
    "The Deadly Webcap is a small, plain, tawny-orange mushroom that can cause severe kidney damage. Symptoms can be delayed for days or longer. Call a poison centre immediately if someone may have eaten one, even if they feel well.",
  description:
    "Cortinarius rubellus is proof that the most dangerous mushrooms are not always the ones that look dangerous. This small, rust-orange mushroom with a pointed cap looks like nothing special. It could pass for a dozen harmless woodland species at a glance. But it contains orellanine, a toxin that can badly damage the kidneys. Symptoms can be delayed for days or longer. Some people recover and others need a kidney transplant. Call a poison centre immediately, even if the person feels well.\n\nThe Deadly Webcap grows in coniferous forests across northern Europe, favoring damp mossy ground under spruce and pine. It is most common in Scandinavia, Scotland, and the mountains of central Europe. The mushroom is small and unremarkable, with a conical to convex tawny-orange cap, rusty brown gills, and a fibrous stem. Like all Cortinarius species, young specimens have a cobweb-like partial veil (the cortina) stretching from cap to stem, which leaves faint rusty fibers on the upper stem.\n\nPeople have been poisoned after taking this mushroom for an edible one, such as a chanterelle or a cep.",
  claimLinks: [
    { text: "Symptoms can be delayed for days or longer", url: "https://pubmed.ncbi.nlm.nih.gov/26553321/" },
    { text: "Some people recover and others need a kidney transplant", url: "https://pubmed.ncbi.nlm.nih.gov/6107589/" },
    { text: "such as a chanterelle", url: "https://www.first-nature.com/fungi/cortinarius-rubellus.php" },
  ],
  identification: {
    cap: "3-8 cm across. Conical to convex, often with a distinct pointed umbo (central bump). Tawny orange to rusty brown, with fine radial fibers on the surface. Slightly hygrophanous, becoming paler as it dries.",
    gills: "Broadly attached to the stem. Initially yellow-orange, becoming rusty brown with age as spores mature. Fairly widely spaced.",
    stem: "5-11 cm tall, same color as the cap or slightly paler. Fibrous and often slightly thickened at the base. Young specimens show remnants of the rusty cortina (cobweb veil) on the upper stem.",
    sporePrint: "Rusty brown.",
    odor: "Slightly radish-like or faintly earthy. Not strongly distinctive.",
  },
  habitat:
    "Mycorrhizal with conifers, especially spruce and pine. Found in damp, mossy coniferous forests, often at higher elevations or in northern latitudes. Grows in acidic, nutrient-poor soils.",
  season: "August through November. Most common in September and October in northern Europe.",
  range:
    "Northern and central Europe, including Scandinavia, Scotland, Ireland, and mountainous regions of France, Germany, Austria, and Switzerland. Uncommon in southern Europe. Reported in parts of North America but less well-documented there.",
  lookAlikes: [
    {
      name: "Chanterelle (Cantharellus cibarius)",
      slug: "cantharellus-cibarius",
      distinction:
        "People have been poisoned after taking webcaps for chanterelles, because both can be orange. Chanterelles have blunt, forking ridges instead of true gills, and often a fruity smell. Webcaps have blade-like gills that turn rusty brown, and usually a pointed cap. These are clues only, not a safety check.",
    },
    {
      name: "Fool's Webcap (Cortinarius orellanus)",
      slug: "cortinarius-orellanus",
      distinction:
        "An equally deadly relative. Cortinarius orellanus has a flatter, more reddish-brown cap with a matte, dry surface and grows with broadleaf trees (especially oak and beech) rather than conifers. Contains the same orellanine toxin.",
    },
    {
      name: "Honey Fungus (Armillaria mellea)",
      slug: "armillaria-mellea",
      distinction:
        "Usually grows in clusters on wood, with a ring on the stem and a white spore print. But the wood can be buried, so it can look as if it grows from the soil, and the ring can fall off. The colors of the two overlap. These are clues, not proof.",
    },
  ],
  edibility: "deadly",
  edibilityNote:
    "Contains orellanine, which can cause severe and sometimes permanent kidney damage. Symptoms can be delayed for days or longer and can include stomach upset, thirst, nausea and headache. There is no specific antidote. Treatment supports the kidneys and can include dialysis or a transplant. Cooking does not destroy the toxin.",
  gbifKey: 2528663,
  stories: [
    {
      title: "Nicholas Evans: mistaken identity",
      text: "In 2008 novelist Nicholas Evans picked and cooked wild mushrooms while staying with his wife's family in Scotland. They had been told the mushrooms were ceps. By the end of the next day all four adults were in hospital. Evans later received a kidney from his daughter.",
      location: "Scotland",
      source: "The Naked Scientists, interview with Nicholas Evans",
      sourceUrl: "https://www.thenakedscientists.com/articles/interviews/nicholas-evans-poisonous-mistake",
    },
  ],
  seoQueries: [
    "deadly webcap mushroom",
    "cortinarius rubellus identification",
    "deadly webcap poisoning",
    "mushroom that destroys kidneys",
    "orellanine poisoning symptoms",
    "deadly webcap vs chanterelle",
    "cortinarius rubellus toxin",
    "nicholas evans mushroom poisoning",
    "deadly webcap scotland",
    "orange mushroom kidney failure",
    "how to identify deadly webcap",
    "cortinarius rubellus look alikes",
    "delayed mushroom poisoning symptoms",
  ],
  funFacts: [
    "The genus Cortinarius is the largest genus of mushrooms on Earth, with over 2,000 species. Only a handful contain orellanine, but they are enough to make the entire genus one that most foragers avoid.",
    "There is no specific antidote for orellanine. Treatment supports the kidneys, and some people need a transplant.",
  ],
  images: [
    {
      filename: "01-field.jpg",
      alt: "Deadly Webcap (Cortinarius rubellus) wild specimen",
      source: "Wikimedia Commons",
      sourceUrl: "https://commons.wikimedia.org/wiki/File:2006-07-12_Cortinarius_rubellus_1.jpg",
      author: "Andreas Kunze",
      license: "CC BY-SA 3.0",
      licenseUrl: "https://creativecommons.org/licenses/by-sa/3.0",
    },
    {
      filename: "02-field.jpg",
      alt: "Deadly Webcap (Cortinarius rubellus) wild specimen",
      source: "Wikimedia Commons",
      sourceUrl: "https://commons.wikimedia.org/wiki/File:2006-07-12_Cortinarius_rubellus_2.jpg",
      author: "Andreas Kunze",
      license: "CC BY-SA 3.0",
      licenseUrl: "https://creativecommons.org/licenses/by-sa/3.0",
    },
    {
      filename: "03-field.jpg",
      alt: "Deadly Webcap (Cortinarius rubellus) wild specimen",
      source: "Wikimedia Commons",
      sourceUrl: "https://commons.wikimedia.org/wiki/File:2007-07-07_Cortinarius_rubellus.jpg",
      author: "Andreas Kunze",
      license: "CC BY-SA 3.0",
      licenseUrl: "https://creativecommons.org/licenses/by-sa/3.0",
    },
    {
      filename: "05-field.jpg",
      alt: "Deadly Webcap (Cortinarius rubellus) wild specimen",
      source: "Wikimedia Commons",
      sourceUrl: "https://commons.wikimedia.org/wiki/File:Cortinarius-rubellus063.jpg",
      author: "Danny Steven S.",
      license: "CC BY 3.0",
      licenseUrl: "https://creativecommons.org/licenses/by/3.0",
    },
  ],
};

export default species;
