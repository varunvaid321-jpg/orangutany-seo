import { SpeciesRecord } from "@/lib/types";

const species: SpeciesRecord = {
  slug: "amanita-phalloides",
  commonName: "Death Cap",
  scientificName: "Amanita phalloides",
  taxonomy: {
    kingdom: "Fungi",
    phylum: "Basidiomycota",
    class: "Agaricomycetes",
    order: "Agaricales",
    family: "Amanitaceae",
    genus: "Amanita",
  },
  summary:
    "Meet the world's deadliest mushroom. The Death Cap is responsible for roughly 90% of all mushroom-related fatalities worldwide, and it looks disturbingly similar to several edible species.",
  description:
    "The Death Cap is nature's most effective poisoner. It doesn't taste bad. It doesn't smell bad. It doesn't even make you feel sick right away. You eat it, feel totally fine for 6 to 12 hours, maybe even think you dodged a bullet — and then your liver starts shutting down. By the time symptoms hit, the damage is already done. That delayed onset is what makes Amanita phalloides so terrifyingly effective, and why emergency rooms dread it.\n\nThis mushroom has a resume of high-profile kills stretching back centuries. Roman Emperor Claudius almost certainly died from Death Cap poisoning in 54 AD — served by his wife Agrippina, who wanted her son Nero on the throne. Pope Clement VII may have been another victim in 1534. In modern times, immigrants and refugees who mistake it for edible species from their home countries account for a heartbreaking number of deaths every year, particularly in California and Australia where the mushroom thrives under imported oak trees.\n\nOriginally native to Europe, the Death Cap hitched a ride to other continents on the roots of exported trees. It now grows across North America, Australia, parts of South America, and North Africa. It fruits in autumn, often near oaks, and a single cap contains enough amatoxin to kill an adult. There is no reliable antidote, though silybin (from milk thistle) and early liver transplant have saved some people. The bottom line: if you're not 100% certain what you're picking, leave it in the ground.",
  identification: {
    cap: "5-15 cm across. Starts egg-shaped, opens to convex then flat. Color ranges from pale greenish-yellow to olive green, sometimes almost white. Surface is smooth and slightly sticky when wet. No warts or patches (unlike Fly Agaric). It is often greenish, but pale and white forms occur, so colour never rules it out.",
    gills: "White, closely spaced, and free (not attached to the stem). They stay white even as the mushroom ages — no color change.",
    stem: "8-15 cm tall, white to pale green, with a prominent drooping skirt-like ring near the top. The base sits inside a cup-shaped volva (sac) that's often buried underground. Always dig up the base to look for the volva. It is an important feature, but no single feature rules a Death Cap in or out.",
    sporePrint: "White.",
    odor: "Faintly sweet and pleasant when young. Becomes sickly sweet and unpleasant as it ages — sometimes described as honey-like turning to rotting.",
  },
  habitat:
    "Forms mycorrhizal relationships with hardwood trees, especially oaks. Also found near beeches, chestnuts, and occasionally conifers. Prefers well-drained soils in woodlands, parks, and suburban yards with established trees.",
  season: "Late summer through late autumn. Peak fruiting is September through November in the Northern Hemisphere; March through May in Australia.",
  range:
    "Native to Europe. Now established in North America (especially California and the Pacific Northwest), Australia (particularly southeastern states), South America, and North Africa — spread via imported European trees.",
  lookAlikes: [
    {
      name: "Paddy Straw Mushroom (Volvariella volvacea)",
      slug: "volvariella-volvacea",
      image: "lookalike-volvacea.jpg",
      distinction:
        "Both have a volva at the base, but the Straw Mushroom has pinkish-brown spores (not white), a darker grayish-brown cap, and gills that turn pink with age. This confusion has killed Southeast Asian immigrants foraging in the US and Australia.",
      externalUrl: "https://www.inaturalist.org/taxa/179054-Volvariella-volvacea",
      externalSource: "iNaturalist",
    },
    {
      name: "Green-spored Parasol (Chlorophyllum molybdites)",
      slug: "chlorophyllum-molybdites",
      image: "lookalike-molybdites.jpg",
      distinction:
        "The most commonly eaten poisonous mushroom in North America (causes severe GI distress but is rarely fatal). Much larger than the Death Cap, with a shaggy scaly cap and green spore print. Grows in lawns and open grass, not in woodland. No volva at the base.",
      externalUrl: "https://en.wikipedia.org/wiki/Chlorophyllum_molybdites",
      externalSource: "Wikipedia",
    },
    {
      name: "Field Mushroom (Agaricus campestris)",
      slug: "agaricus-campestris",
      image: "lookalike-campestris.jpg",
      distinction:
        "Key differences: Field Mushrooms have pink-to-brown gills (never white), a chocolate-brown spore print, and no volva at the base. If the gills are white and there's a sac at the base, you may be holding a Death Cap.",
      externalUrl: "https://www.mushroomexpert.com/agaricus_campestris.html",
      externalSource: "MushroomExpert",
    },
  ],
  edibility: "deadly",
  edibilityNote:
    "Contains amatoxins (primarily alpha-amanitin) that destroy liver and kidney cells. A single mushroom can contain enough toxin to kill an adult. Symptoms are delayed 6-12 hours, starting with severe vomiting and diarrhea, followed by a deceptive recovery period, then rapid liver failure on days 3-5. Mortality rate without treatment is 50-90%. Cooking does NOT destroy the toxins. There is no reliable antidote. Do not eat this mushroom under any circumstances.",
  gbifKey: 5240325,
  stories: [
    {
      title: "Canberra New Year's Tragedy",
      text: "A chef in Canberra cooked Death Caps for friends on New Year's Eve 2011. Friends believe he had mistaken them for edible straw mushrooms. He and a 52-year-old woman died of liver failure in a Sydney hospital while waiting for transplants.",
      location: "Canberra, ACT, Australia",
      source: "The Canberra Times",
      sourceUrl: "https://www.canberratimes.com.au/story/6177829/deadly-mushroom-meal-was-made-in-a-restaurant-kitchen/",
    },
    {
      title: "Emperor Claudius: A Death Still Debated",
      text: "Roman Emperor Claudius died in October 54 AD. Ancient historians agree he was poisoned, possibly with mushrooms, and nearly all blame his wife Agrippina. Some modern historians doubt he was murdered at all. Which mushroom was involved, if any, is unknown.",
      location: "Rome, Italy",
      source: "Wikipedia: Claudius",
      sourceUrl: "https://en.wikipedia.org/wiki/Claudius#Death",
    },
    {
      title: "Fourteen Poisonings in Northern California",
      text: "In December 2016, California's poison control system recorded 14 Death Cap poisonings in about two weeks. In one household, five people ate grilled wild mushrooms given to them by a stranger. An 18-month-old girl had eaten half a cap. She needed a liver transplant and was left with permanent neurologic impairment.",
      location: "Northern California, USA",
      source: "CDC Morbidity and Mortality Weekly Report",
      sourceUrl: "https://pmc.ncbi.nlm.nih.gov/articles/PMC5657817/",
    },
  ],
  seoQueries: [
    "death cap mushroom",
    "most poisonous mushroom in the world",
    "how to identify death cap",
    "amanita phalloides identification",
    "death cap mushroom poisoning symptoms",
    "death cap vs field mushroom",
    "deadliest mushroom",
    "death cap mushroom california",
    "death cap mushroom australia",
    "mushroom that kills you",
    "death cap look alikes",
    "amanita phalloides toxin",
    "green cap mushroom poisonous",
    "emperor claudius mushroom poisoning",
    "what happens if you eat a death cap",
  ],
  funFacts: [
    "A single Death Cap contains enough amatoxin to kill a healthy adult — and cooking, freezing, or drying does absolutely nothing to break down the poison.",
    "The Death Cap was accidentally introduced to North America on the roots of European cork oaks imported to California. It's been spreading ever since.",
    "Death Caps have a cruel false-recovery phase — after the initial vomiting stops, patients feel better for about 24 hours while their liver is silently being destroyed.",
    "Dogs are highly susceptible to Death Cap poisoning. In the Pacific Northwest, veterinarians see cases every autumn when dogs eat fallen mushrooms in parks.",
  ],
  images: [
    {
      filename: "01-cap-top.jpg",
      alt: "Death Cap mushroom showing olive-green cap from above growing in leaf litter",
      source: "Wikimedia Commons",
      sourceUrl: "https://commons.wikimedia.org/wiki/File:Amanita_phalloides_2011_G1.jpg",
      author: "George Chernilevsky",
      license: "Public domain",
      licenseUrl: "",
      view: "habitat",
      note: "On the ground under oak, beech and other hardwoods, in late summer and autumn. Introduced to parts of North America, notably the Pacific Coast and the northeastern United States.",
    },
    {
      filename: "03-young.jpg",
      alt: "Young Death Cap mushroom with pale greenish cap emerging from volva",
      source: "Wikimedia Commons",
      sourceUrl: "https://commons.wikimedia.org/wiki/File:Amanita_phalloides_168332340.jpg",
      author: "P Holroyd",
      license: "CC BY 4.0",
      licenseUrl: "https://creativecommons.org/licenses/by/4.0",
      view: "stem",
      note: "Dig out the base: a white, sac-like cup (volva) wraps the bulb. It is often hidden underground, so always check.",
    },
    {
      filename: "04-mature.jpg",
      alt: "Mature Death Cap with fully opened olive cap showing smooth surface",
      source: "Wikimedia Commons",
      sourceUrl: "https://commons.wikimedia.org/wiki/File:Gr%C3%BCne_Gift-Wulstling_Amanita_phalloides.jpg",
      author: "Holger Krisp",
      license: "CC BY-SA 4.0",
      licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0",
      view: "full",
      note: "Olive to yellow-green cap, white gills, a skirt-like ring and a bulbous base. Every part is deadly.",
    },
    {
      filename: "05-forest.jpg",
      alt: "Death Cap mushroom fruiting body on forest floor among fallen leaves",
      source: "Wikimedia Commons",
      sourceUrl: "https://commons.wikimedia.org/wiki/File:Amanita_phalloides_2025_G1.jpg",
      author: "George Chernilevsky",
      license: "CC BY 4.0",
      licenseUrl: "https://creativecommons.org/licenses/by/4.0",
      view: "cap",
      note: "Smooth, slightly shiny cap, often with a white veil patch. Colour ranges from olive-green to yellowish or almost white.",
    },
  ],
};

export default species;
