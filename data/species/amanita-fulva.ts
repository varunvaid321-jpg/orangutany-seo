import { SpeciesRecord } from "@/lib/types";

const species: SpeciesRecord = {
  slug: "amanita-fulva",
  commonName: "Tawny Grisette",
  scientificName: "Amanita fulva",
  taxonomy: {
    kingdom: "Fungi",
    phylum: "Basidiomycota",
    class: "Agaricomycetes",
    order: "Agaricales",
    family: "Amanitaceae",
    genus: "Amanita",
  },
  summary:
    "Reference only, not a guide to eating. The Tawny Grisette is a tawny-orange Amanita with a distinctive striate cap margin and a prominent white sac at the base of its stem — and usually no ring on the stem. A missing ring does not make an Amanita safe: the deadly Death Cap and Destroying Angel can lose theirs. Never eat a mushroom identified from photos.",
  description:
    "The genus Amanita includes the deadliest mushrooms known. Amanita fulva is not one of the deadly species, but it can be confused with them, which is why this page is reference only. The Tawny Grisette belongs to the ringless grisette group (section Vaginatae), a cluster of Amanita species that lack the partial veil (and therefore the ring or annulus) found on the deadly species. Grisettes usually have no ring, but that is a description, not a safety test: a Death Cap's ring is fragile and can tear away, fall off or wash off in rain, leaving a ringless deadly mushroom.\n\nThe mushroom itself is elegant. A smooth, tawny-orange to fulvous-brown cap with a strongly lined (striate) margin sits atop a tall, slender stem that rises from a conspicuous white volval sac — the remains of the universal veil that once enclosed the entire mushroom. The stem is covered in a fine snakeskin-like pattern of tiny scales and has no ring whatsoever. The gills are white and free from the stem.\n\nAmanita fulva is common across Europe, found in mixed woodlands from Scandinavia to the Mediterranean. It forms mycorrhizal associations with birch, oak, beech, and various conifers. It appears from early summer through autumn, often in mossy, damp spots. Field guides disagree about whether any grisette should be collected, and many advise avoiding every Amanita. Cooking does not make a misidentified mushroom safe: Death Cap toxins are not destroyed by cooking.\n\nThe critical safety point cannot be overstated: no single feature, including a missing ring, rules out a Death Cap. A Death Cap can look like a grisette, and that mistake can be fatal. Never eat a mushroom identified from photos. Many field guides recommend that beginners simply avoid all Amanitas until they have significant experience.",
  identification: {
    cap: "4–10 cm across. Initially egg-shaped within the universal veil, expanding to convex then flat. Smooth, slightly sticky when wet. Color is a warm tawny-orange to fulvous-brown, sometimes with a darker center. The margin is distinctly striate (lined) for 1–2 cm — this is a key grisette feature. Usually no remnants of the universal veil on the cap surface.",
    gills:
      "Free (not attached to the stem). White to pale cream. Crowded. Soft and fragile.",
    stem: "8–15 cm tall, 1–1.5 cm thick. Tall and slender, slightly tapering upward. White to pale tawny, covered with a fine granular or snakeskin-like pattern. No ring (annulus). A missing ring proves nothing on its own: the Death Cap's ring can tear away or be lost. Base enclosed in a prominent, persistent, white to slightly brownish volval sac (bag-like structure).",
    sporePrint: "White.",
    odor: "Faint, not distinctive.",
  },
  habitat:
    "Mycorrhizal with birch, oak, beech, pine, and spruce. Found in mixed deciduous and coniferous woodlands, heathlands, and along forest edges. Prefers damp, mossy areas with acidic to neutral soils. Often grows singly or in small groups.",
  season:
    "Early summer through late autumn, typically June through November. Peak season is July–September across most of Europe.",
  range:
    "Widespread across Europe from Scandinavia to southern Europe and into western Asia. Also reported from parts of North America, though many North American records may represent closely related species that have not yet been fully separated taxonomically.",
  lookAlikes: [
    {
      name: "Death Cap (Amanita phalloides)",
      slug: "amanita-phalloides",
      image: "lookalike-phalloides.jpg",
      distinction:
        "THE critical look-alike. The Death Cap usually has a ring on its stem and grisettes do not, but a ring can wear away, so its absence proves nothing. Death Cap also tends to have a greenish-yellow to olive cap (though it can be pale or white), non-striate cap margin, and a more bulbous base. Contains deadly amatoxins. If in doubt, DO NOT EAT.",
      externalUrl:
        "https://en.wikipedia.org/wiki/Amanita_phalloides",
      externalSource: "Wikipedia",
    },
    {
      name: "Orange Grisette (Amanita crocea)",
      image: "lookalike-crocea.jpg",
      distinction:
        "Very similar to A. fulva but brighter orange, with a more vivid orange stem coloring and often a more robust build. Some mycologists consider it a color variant rather than a fully distinct species. Usually the same ringless stem and striate cap margin — the grisette features are the same.",
      externalUrl:
        "https://en.wikipedia.org/wiki/Amanita_crocea",
      externalSource: "Wikipedia",
    },
    {
      name: "Grisette (Amanita vaginata)",
      image: "lookalike-vaginata.jpg",
      distinction:
        "The gray version of the grisette group. Cap is gray to lead-gray instead of tawny-orange. Otherwise identical in structure: striate margin, no ring, white volval sac. The same Death Cap confusion risk applies.",
      externalUrl:
        "https://en.wikipedia.org/wiki/Amanita_vaginata",
      externalSource: "Wikipedia",
    },
  ],
  edibility: "edible-with-caution",
  lookalikeWarning:
    "Reference only. Do not eat a wild mushroom based on this page or any photo ID. The deadly Death Cap and Destroying Angels can look like this mushroom and can lose their ring. Cooking does not make a misidentified mushroom safe.",
  edibilityNote:
    "This page is for reference, not a guide to eating. It can be mistaken for the deadly Death Cap (Amanita phalloides) and Destroying Angels, whose ring can be lost, so a missing ring is not a safety test. Cooking does not make a misidentified mushroom safe; Death Cap toxins survive cooking. Never eat a mushroom identified from photos or from this page.",
  gbifKey: 7765582,
  stories: [
    {
      title: "Why Field Guides Disagree",
      text: "Some European regional guides list grisettes among collected mushrooms, while many North American guides advise avoiding every Amanita. The disagreement is the lesson: a genus that contains the Death Cap is no place for shortcuts, and no single feature makes a ringless Amanita safe.",
      location: "Sweden and Finland",
      source: "Field guide comparison",
    },
    {
      title: "Why the No-Ring Shortcut Fails",
      text: "A popular beginner shortcut says a ringless Amanita is a harmless grisette. It is unsafe: the ring on a Death Cap or Destroying Angel is a thin, fragile skirt that can tear, fall off or be washed away, so a deadly Amanita can be found with no ring at all. That is why the ring is described here as a feature, never as a test for eating.",
      location: "Worldwide",
      source: "Amanita identification guidance (ring loss in Amanita phalloides)",
    },
    {
      title: "Emerging from the Egg",
      text: "Young grisettes emerge from a white universal veil that looks remarkably like an egg. Before the cap expands, the mushroom is entirely enclosed in this membrane. Foragers who collect mushrooms at the 'egg stage' face the greatest danger, because at that point a grisette egg is nearly indistinguishable from a Death Cap egg — and guessing wrong is a potentially fatal mistake.",
      location: "European woodlands",
      source: "North American Mycological Association",
      sourceUrl: "https://namyco.org/",
    },
    {
      title: "A Taxonomic Tangle",
      text: "What European mycologists call Amanita fulva may actually be a complex of several closely related species. Molecular studies published in the 2010s revealed significant genetic diversity within the 'fulva' group, and some populations in North America that were identified as A. fulva are now thought to be distinct species awaiting formal description.",
      location: "Europe and North America",
      source: "Fungal Biology journal",
    },
    {
      title: "Why the Base Matters",
      text: "Experienced Italian mushroom hunters have a saying: 'Always dig up the base.' This applies especially to Amanitas, where the volval sac is buried in soil and can be left behind if the mushroom is carelessly picked. Without seeing the volva, you lose one of the most important identification features. Even with the base in view, no single feature rules out a deadly Amanita.",
      location: "Italy",
      source: "Italian mycological societies",
    },
  ],
  seoQueries: [
    "tawny grisette identification",
    "tawny grisette safety",
    "grisette mushroom vs death cap",
    "amanita without a ring",
    "tawny grisette look alikes",
    "is amanita fulva safe to eat",
    "how to identify grisette mushrooms",
    "amanita fulva vs amanita phalloides",
    "can a death cap lose its ring",
    "tawny grisette habitat",
    "brown amanita no ring look-alikes",
    "amanita fulva season",
    "grisette mushroom field marks",
    "amanita fulva europe",
    "why avoid all amanitas",
  ],
  funFacts: [
    "The Tawny Grisette usually has no ring on its stem, but a Death Cap can lose its ring too, so a ringless stem proves nothing about safety.",
    "The name 'grisette' comes from the French word for gray — originally applied to Amanita vaginata (the gray species). Amanita fulva got lumped in as 'tawny grisette' even though it's decidedly orange-brown, not gray.",
    "Young Amanita fulva emerges from a white egg-like universal veil. At this stage it is virtually impossible to distinguish from a young Death Cap, which is why experienced foragers never collect Amanitas at the button stage.",
    "The striate (lined) cap margin is a grisette hallmark. The lines correspond to the positions of the gills underneath and are caused by the thin cap flesh — in grisettes, the cap is so thin at the margin that the gill pattern shows through.",
  ],
  images: [
    {
      filename: "01-classic.jpg",
      alt: "Tawny Grisette (Amanita fulva) showing orange-brown cap and striate margin in German forest",
      source: "Wikimedia Commons",
      sourceUrl:
        "https://commons.wikimedia.org/wiki/File:Amanita-fulva.jpg",
      author: "Holger Krisp",
      license: "CC BY 3.0",
      licenseUrl: "https://creativecommons.org/licenses/by/3.0",
    },
    {
      filename: "02-german-forest.jpg",
      alt: "Amanita fulva growing in forest floor showing full stem and volval sac",
      source: "Wikimedia Commons",
      sourceUrl:
        "https://commons.wikimedia.org/wiki/File:Fuchsige_Streifling_(Amanita_fulva.JPG",
      author: "Holger Krisp",
      license: "CC BY 3.0",
      licenseUrl: "https://creativecommons.org/licenses/by/3.0",
    },
    {
      filename: "05-habitat.jpg",
      alt: "Amanita fulva mushroom with visible volval sac at base growing among forest moss",
      source: "Wikimedia Commons",
      sourceUrl:
        "https://commons.wikimedia.org/wiki/File:Amanita_fulva_060820w.jpg",
      author: "Strobilomyces",
      license: "CC BY-SA 3.0",
      licenseUrl: "https://creativecommons.org/licenses/by-sa/3.0",
    },
  ],
};

export default species;
