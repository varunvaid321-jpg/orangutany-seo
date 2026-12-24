import { SpeciesRecord } from "@/lib/types";

const species: SpeciesRecord = {
  slug: "amanita-rubescens",
  commonName: "The Blusher",
  scientificName: "Amanita rubescens",
  taxonomy: {
    kingdom: "Fungi",
    phylum: "Basidiomycota",
    class: "Agaricomycetes",
    order: "Agaricales",
    family: "Amanitaceae",
    genus: "Amanita",
  },
  summary:
    "A common woodland Amanita whose damaged flesh often turns pinkish-red. It is poisonous raw, and the poisonous Panther Cap can look very similar.",
  description:
    "The Blusher is a common Amanita in European forests, and one of the few in its genus that some people eat. It is poisonous raw: it contains rubescenslysin, a protein that ruptures red blood cells.\n\nThe name comes from the way damaged flesh slowly turns pinkish-red. The staining can be slow, faint or missing, and it does not show that a mushroom is safe. It happens because damaged cells oxidize on contact with air, producing reddish pigments. Old specimens often show pinkish patches where insects have been feeding.\n\nThe cap starts rounded, almost egg-shaped when young, then flattens out to 5 to 15 centimeters across. The color runs from pinkish-brown to reddish-brown, sometimes with a warm coppery tone. Scattered across the surface are small greyish or pinkish warts, the remnants of the universal veil that once enclosed the whole mushroom. These warts wash off in rain, which is when the Blusher starts looking dangerously similar to its toxic cousins.\n\nUnderneath, the gills are white and crowded, free from the stem. They stain pink when bruised. The stem is stout, 7 to 15 cm tall, white above the ring and flushed pink below. The ring itself is prominent, grooved on top (striate), and hangs like a skirt. The base is bulbous but lacks the distinct volva sac you see on a Death Cap.\n\nThis mushroom forms mycorrhizal partnerships with both deciduous and coniferous trees, particularly oaks, beeches, and pines. It fruits from June through November across temperate Europe and parts of Asia. A 2024 genetic study found that the true Blusher does not occur naturally in the Americas. Similar North American mushrooms that stain pink belong to other species, some not yet named. In good years, you can find dozens under a single oak.",
  identification: {
    cap: "5 to 15 cm across. Rounded when young, flattening with age. Pinkish-brown to reddish-brown with scattered greyish or pinkish wart-like patches (veil remnants). Warts wash off in rain. Flesh beneath the skin turns pink when damaged.",
    gills: "White, crowded, free from the stem. Stain pinkish-red where bruised or cut. Spore print is white.",
    stem: "5 to 15 cm tall, 1.5 to 3 cm thick. White above the ring, pinkish below. Bulbous base without a distinct sac-like volva. Ring is prominent, striate (grooved) on the upper surface.",
    sporePrint: "White.",
    bruising: "Flesh slowly turns pink to reddish when cut, bruised, or damaged by insects. The change can be slow, faint or missing. It is one clue, not proof.",
    odor: "Faint, not distinctive. Some describe a mild, pleasant mushroom smell.",
  },
  habitat:
    "Mycorrhizal with both deciduous and coniferous trees, especially oaks, beeches, birches, and pines. Found in mixed and broadleaf woodlands, parklands, and gardens with mature trees. Prefers well-drained, slightly acidic soils. Often fruits along paths and woodland edges where the soil has been disturbed.",
  season: "June through November. Peak fruiting in August and September across most of its range.",
  range:
    "Temperate Europe and parts of Asia. A 2024 genetic study (Mycologia 116: 642-649) found that it does not occur naturally in the Americas. Similar mushrooms there have often been labelled Amanita rubescens, but belong to other species. Location alone does not identify a mushroom.",
  rangeSource: { label: "Quintero-Corrales and others, Mycologia, 2024", url: "https://pubmed.ncbi.nlm.nih.gov/38913569/" },
  lookAlikes: [
    {
      name: "Panther Cap (Amanita pantherina)",
      slug: "amanita-pantherina",
      image: "lookalike-pantherina.jpg",
      distinction:
        "POISONOUS. The most dangerous confusion. Panther Cap has pure white warts arranged more evenly on a brown cap, and the flesh does NOT turn pink when cut. The volva at the base forms a distinct rim or collar. Contains ibotenic acid and muscimol, causing serious poisoning. Pink staining alone does not rule out a mix-up.",
      externalUrl: "https://en.wikipedia.org/wiki/Amanita_pantherina",
      externalSource: "Wikipedia",
    },
    {
      name: "Grey Spotted Amanita (Amanita excelsa)",
      image: "lookalike-excelsa.jpg",
      distinction:
        "Very similar overall shape and size. The key difference: Grey Spotted Amanita has a greyer cap and does NOT blush pink when cut. The warts are greyer and more angular. Color change alone does not identify either one.",
      externalUrl: "https://en.wikipedia.org/wiki/Amanita_excelsa",
      externalSource: "Wikipedia",
    },
    {
      name: "Gemmed Amanita (Amanita gemmata)",
      slug: "amanita-gemmata",
      image: "lookalike-gemmata.jpg",
      distinction:
        "Smaller and paler, with a yellow to ochre cap and white warts. Does not blush pink. The ring is fragile and often disappears early. Considered mildly toxic. Typically found under conifers rather than broadleaf trees.",
      externalUrl: "https://www.inaturalist.org/taxa/350046-Amanita-junquillea",
      externalSource: "iNaturalist",
    },
    {
      name: "Blushing Bride (Amanita novinupta)",
      slug: "amanita-novinupta",
      distinction:
        "A related species from western North America. Blushing Bride starts white and develops pink tones, while the Blusher has a reddish-brown cap from the start. Blushing Bride is stockier with paler warts. Both can stain pink when cut. Other species that stain pink also grow in North America, so location does not settle which one you have.",
    },
  ],
  edibility: "edible-with-caution",
  lookalikeWarning:
    "The poisonous Panther Cap can be mistaken for a Blusher, and other Amanitas are deadly. Pink staining, a cut, or a photo can't show that a find is safe to eat.",
  edibilityNote:
    "Poisonous raw. Some people eat it cooked, but the poisonous Panther Cap can look very similar and other Amanitas are deadly, so expert identification of the whole mushroom is required. Do not decide whether to eat one from this page, a photo, pink staining or an app.",
  gbifKey: 7496350,
  stories: [
    {
      title: "A Hemolytic Toxin Nobody Expected",
      text: "In the 1960s, French researchers isolated rubescenslysin from raw Blusher tissue and showed it could rupture red blood cells in vitro. The discovery explained why people occasionally became ill after eating undercooked Blushers, something folk wisdom had warned about for generations.",
      location: "France",
      source: "Mycological research, 1960s",
    },
    {
      title: "Mistaken Identity at a Swiss Mushroom Control",
      text: "Switzerland operates official mushroom inspection stations where foragers bring their harvest for expert verification. The Swiss Association of Official Mushroom Inspectors (VAPKO) has reported that Blusher/Panther Cap confusion is one of the most common dangerous misidentifications brought to control points. In several cases, entire baskets had to be discarded because a single Panther Cap had been collected alongside legitimate Blushers.",
      location: "Switzerland",
      source: "Swiss Association of Official Mushroom Inspectors (VAPKO)",
      sourceUrl: "https://www.vapko.ch/",
    },
  ],
  seoQueries: [
    "blusher mushroom identification",
    "amanita rubescens edible",
    "mushroom that turns pink when cut",
    "blusher vs panther cap",
    "amanita rubescens vs amanita pantherina",
    "is the blusher mushroom safe to eat",
    "how to identify the blusher",
    "pink staining amanita",
    "blushing mushroom identification",
    "amanita rubescens look alikes",
    "can you eat amanita rubescens",
    "blusher mushroom poisonous raw",
    "mushroom with pink flesh bruising",
    "grey spotted amanita vs blusher",
    "amanita rubescens habitat",
    "common amanita edible species",
  ],
  funFacts: [
    "The pink blushing reaction happens because damaged cells oxidize on contact with air, producing colored compounds.",
    "Raw Blusher contains rubescenslysin, a protein that can burst red blood cells.",
    "Swiss mushroom inspection stations report that Blusher/Panther Cap confusion is one of the most common dangerous mix-ups brought in by foragers.",
  ],
  images: [
    {
      filename: "01-full-mushroom.jpg",
      alt: "The Blusher mushroom showing brownish cap with veil patches and white stem in woodland",
      source: "Wikimedia Commons",
      sourceUrl:
        "https://commons.wikimedia.org/wiki/File:Amanita_rubescens_2025_G1.jpg",
      author: "George Chernilevsky",
      license: "CC BY 4.0",
      licenseUrl: "https://creativecommons.org/licenses/by/4.0",
    },
    {
      filename: "02-cap-detail.jpg",
      alt: "Blusher cap from above showing pinkish-brown surface with grey veil remnants among leaves",
      source: "Wikimedia Commons",
      sourceUrl:
        "https://commons.wikimedia.org/wiki/File:20210710_Amanita_rubescens_01.jpg",
      author: "Flocci Nivis",
      license: "CC BY 4.0",
      licenseUrl: "https://creativecommons.org/licenses/by/4.0",
    },
    {
      filename: "03-mature-specimen.jpg",
      alt: "Cluster of young Blusher mushrooms with rounded caps heavily covered in veil patches",
      source: "Wikimedia Commons",
      sourceUrl:
        "https://commons.wikimedia.org/wiki/File:Perlpilz_Amanita_rubescens_2.jpg",
      author: "Holger Krisp",
      license: "CC BY 3.0",
      licenseUrl: "https://creativecommons.org/licenses/by/3.0",
    },
    {
      filename: "04-cap-top.jpg",
      alt: "Top-down view of Blusher cap showing pinkish-brown surface among grass",
      source: "Wikimedia Commons",
      sourceUrl:
        "https://commons.wikimedia.org/wiki/File:Schiermonnikoog_-_Parelamaniet_(Amanita_rubescens).jpg",
      author: "Rudolphous",
      license: "CC BY-SA 4.0",
      licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0",
    },
    {
      filename: "05-field-context.jpg",
      alt: "Overturned Blusher specimen showing gills and damaged flesh on forest floor",
      source: "Wikimedia Commons",
      sourceUrl:
        "https://commons.wikimedia.org/wiki/File:Amanita_rubescens_140867620.jpg",
      author: "jensu",
      license: "CC0",
      licenseUrl: "http://creativecommons.org/publicdomain/zero/1.0/deed.en",
    },
  ],
};

export default species;
