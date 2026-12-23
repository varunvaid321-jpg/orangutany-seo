import { SpeciesRecord } from "@/lib/types";

const species: SpeciesRecord = {
  slug: "psilocybe-semilanceata",
  commonName: "Liberty Cap",
  scientificName: "Psilocybe semilanceata",
  taxonomy: {
    kingdom: "Fungi",
    phylum: "Basidiomycota",
    class: "Agaricomycetes",
    order: "Agaricales",
    family: "Hymenogastraceae",
    genus: "Psilocybe",
  },
  summary:
    "Liberty Caps are small brown mushrooms that grow in wet grass across Europe. They contain psilocybin, which changes what people see and feel. Having them is a crime in many countries, and poisonous mushrooms look similar.",
  description:
    "Psilocybe semilanceata is a tiny, unassuming mushroom that most people would walk right past. It grows in sheep and cattle pastures — not on dung itself, but in the grass nearby — and fruits after the first cold autumn rains.\n\nThe name 'Liberty Cap' comes from its resemblance to the Phrygian cap, a symbol of freedom during the French and American revolutions. The nipple-shaped peak on the cap is one of its best-known features, but poisonous mushrooms can look similar. In 1996, doctors in Austria reported on a man whose kidneys failed for good after he mistook a webcap for a magic mushroom.\n\nNobody can tell how strong one is by looking. In a study from Norway, some held more than ten times as much psilocybin as others. People have died, too. A study in Australia counted ten deaths linked to psilocybin between 2000 and 2023. Accidents were the most common cause, and most of the people had taken other drugs as well.\n\nHaving them is a crime in many countries. In the UK, magic mushrooms are a Class A drug.",
  claimLinks: [
    { text: "more than ten times as much psilocybin", url: "https://pubmed.ncbi.nlm.nih.gov/17401967/" },
    { text: "ten deaths linked to psilocybin", url: "https://pubmed.ncbi.nlm.nih.gov/38771189/" },
    { text: "a man whose kidneys failed for good after he mistook a webcap for a magic mushroom", url: "https://pubmed.ncbi.nlm.nih.gov/8941602/" },
    { text: "magic mushrooms are a Class A drug", url: "https://www.gov.uk/penalties-drug-possession-dealing" },
  ],
  identification: {
    cap: "0.5–2.5 cm across. Distinctly conical to bell-shaped with a pointed nipple (umbo) at the top that persists even when the cap opens. Cream to light brown when dry, darker olive-brown when wet. The surface has a translucent, slightly sticky quality when moist — you can see the gills through the cap if you hold it up to light. Develops a wavy margin with age.",
    gills: "Narrowly attached to the stem (adnate). Start pale grey, mature to dark purple-brown as spores develop. Edges remain lighter — a white or pale fringe along the gill edge is a good diagnostic feature.",
    stem: "4–10 cm tall but only 1–3 mm thick — extremely slender and wiry. Pale cream to yellowish, often with a slight blue-green tinge at the base when handled. Tough and flexible — you can bend it without it snapping. No ring.",
    sporePrint: "Dark purple-brown to blackish. A spore print alone does not identify a mushroom.",
    odor: "Slightly musty, like damp hay. Nothing distinctive.",
  },
  habitat:
    "Unimproved grasslands — sheep and cattle pastures that haven't been treated with artificial fertilizers. Grows in the grass, not on dung. Loves acidic, boggy soil. Often found on hillsides, moorlands, and old meadows. Doesn't grow in gardens, forests, or plowed fields.",
  season:
    "September through November in the Northern Hemisphere. Triggered by the first cold rains after summer — usually when night temperatures drop below 10°C. Peak season is mid-September to mid-October in the UK and Northern Europe.",
  range:
    "One of the most widely distributed psilocybin mushrooms. Native across temperate Europe (UK, Ireland, Scandinavia, Netherlands, France, Germany, and south to Spain and Italy). Also found in parts of North America (Pacific Northwest, northeastern states), Chile, New Zealand, and Tasmania. Most abundant in oceanic climates with cool, wet autumns.",
  lookAlikes: [
    {
      name: "Webcaps (Cortinarius species)",
      distinction:
        "Some webcaps are DEADLY. Doctors have described four people whose kidneys failed after they took a webcap for a psychoactive mushroom. The illness can start 3 to 20 days later.",
      externalUrl: "https://pubmed.ncbi.nlm.nih.gov/19473617/",
      externalSource: "PubMed",
    },
    {
      name: "Protostropharia semiglobata (Dung Roundhead)",
      image: "lookalike-semiglobata.jpg",
      distinction:
        "Grows directly on dung, not in grass. Rounded cap without a nipple. Has a slimy, sticky cap surface. Most importantly: has a distinct ring on the stem, which Liberty Caps never have. Spore print is dark brown.",
      externalUrl: "https://en.wikipedia.org/wiki/Protostropharia_semiglobata",
      externalSource: "Wikipedia",
    },
    {
      name: "Panaeolus semiovatus (Egghead Mottlegill)",
      image: "",
      distinction:
        "Also found in pastures but much larger and grows on dung. White to cream cap that's smooth and rounded — no nipple. Has a ring on the stem. Spore print is black with a mottled pattern on the gills.",
      externalUrl: "https://en.wikipedia.org/wiki/Panaeolus_semiovatus",
      externalSource: "Wikipedia",
    },
    {
      name: "Conocybe species (Cone Heads)",
      image: "lookalike-conocybe.jpg",
      distinction:
        "Some Conocybe species are dangerously toxic and grow in similar grassland habitats. Key differences: Conocybe caps are more rounded/conical without the distinctive nipple, stems are fragile and snap easily (Liberty Cap stems bend), and spore prints are rusty brown, not purple-brown. No single feature, and no spore print, shows that a small brown mushroom is safe.",
      externalUrl: "https://en.wikipedia.org/wiki/Conocybe",
      externalSource: "Wikipedia",
    },
    {
      name: "Mycena species (Bonnets)",
      image: "lookalike-mycena.jpg",
      distinction:
        "Small conical mushrooms that superficially resemble Liberty Caps. Usually found on wood or leaf litter, not in grass. Caps are more fragile and translucent. Stems snap easily. White spore print — completely different from Liberty Cap's purple-brown.",
      externalUrl: "https://en.wikipedia.org/wiki/Mycena",
      externalSource: "Wikipedia",
    },
  ],
  edibility: "toxic",
  psychoactive: true,
  edibilityNote:
    "Contains psilocybin and baeocystin. They can make people see things that are not there, and feel confused or very frightened. The strength varies widely from one mushroom to the next. It is illegal to have in many countries. Poisonous mushrooms look similar, and one mix-up can destroy a person's kidneys.",
  gbifKey: 5242507,
  stories: [
    {
      title: "The Accidental Trip in a Welsh Hospital",
      text: "In 2005, a groundskeeper at a hospital in South Wales mowed a patch of grass and collected what he thought were ordinary field mushrooms for his lunch. He spent the afternoon experiencing vivid hallucinations in the break room. His colleagues called an ambulance. He recovered fully by evening.",
      location: "South Wales, UK",
      source: "BBC News",
    },
    {
      title: "The Dutch Tightrope",
      text: "The Netherlands banned dried magic mushrooms in 2008 but left fresh 'magic truffles' (sclerotia) legal — a loophole that persists today. Liberty Caps growing wild in Dutch pastures exist in a grey area: picking them is technically illegal, but they fruit abundantly in public grasslands every autumn.",
      location: "Netherlands",
      source: "Dutch Drug Policy Foundation",
    },
    {
      title: "Albert Hofmann's Analysis",
      text: "In 1963, Albert Hofmann — the chemist who first synthesized LSD — analyzed Liberty Caps from Switzerland and confirmed the presence of psilocybin. It was one of the first European species proven to contain the compound, establishing that psychoactive Psilocybe weren't limited to Mexico and Central America.",
      location: "Basel, Switzerland",
      source: "Hofmann & Heim, 1963",
    },
  ],
  seoQueries: [
    "liberty cap mushroom",
    "liberty cap identification",
    "psilocybe semilanceata",
    "liberty cap uk",
    "magic mushrooms in grass",
    "liberty cap season",
    "liberty cap look alikes",
    "small brown mushroom in pasture",
    "liberty cap vs conocybe",
    "how to identify liberty caps",
    "liberty caps where to find",
    "magic mushrooms uk fields",
    "liberty cap spore print",
    "psychedelic mushrooms europe",
  ],
  funFacts: [
    "The name comes from the Phrygian cap, a soft conical hat that became a symbol of liberty during the French Revolution. The mushroom's nippled cap shape is a near-perfect match.",
    "In the UK, a law that took effect on July 18, 2005 made fresh magic mushrooms a Class A drug.",
    "Sheep eat them. There's no documented evidence it affects the sheep in any noticeable way, though the idea has generated considerable internet speculation.",
  ],
  images: [
    { filename: "01-single.jpg", alt: "Liberty cap mushroom single specimen with pointed cap", source: "Wikimedia Commons", sourceUrl: "https://commons.wikimedia.org/wiki/File:Psilocybe.semilanceata.Alan.jpg", author: "Alan Rockefeller", license: "CC BY-SA 3.0", licenseUrl: "https://creativecommons.org/licenses/by-sa/3.0/" },
    { filename: "02-field.jpg", alt: "Psilocybe semilanceata growing in grass", source: "Wikimedia Commons", sourceUrl: "https://commons.wikimedia.org/wiki/File:Psilocybe_semilanceata_6514.jpg", author: "Arp", license: "CC BY-SA 3.0", licenseUrl: "https://creativecommons.org/licenses/by-sa/3.0/" },
    { filename: "03-closeup.jpg", alt: "Liberty cap closeup showing conical cap and slender stem", source: "Wikimedia Commons", sourceUrl: "https://commons.wikimedia.org/wiki/File:Psilocybe_semilanceata_6576.jpg", author: "Arp", license: "CC BY-SA 3.0", licenseUrl: "https://creativecommons.org/licenses/by-sa/3.0/" },
    { filename: "04-ireland.jpg", alt: "Liberty cap mushroom found in Mayo, Ireland", source: "Wikimedia Commons", sourceUrl: "https://commons.wikimedia.org/wiki/File:Psilocybe_Semilanceata_-_Mayo,_Ireland.jpg", author: "Unknown", license: "CC BY-SA 4.0", licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/" },
    { filename: "05-group.jpg", alt: "Group of Psilocybe semilanceata liberty caps in field", source: "Wikimedia Commons", sourceUrl: "https://commons.wikimedia.org/wiki/File:Psilocybe_semilanceata_group.JPG", author: "Unknown", license: "CC BY-SA 3.0", licenseUrl: "https://creativecommons.org/licenses/by-sa/3.0/" },
  ],
};

export default species;
