import { SpeciesRecord } from "@/lib/types";

const species: SpeciesRecord = {
  slug: "clitocybe-nebularis",
  commonName: "Clouded Funnel",
  scientificName: "Clitocybe nebularis",
  taxonomy: {
    kingdom: "Fungi",
    phylum: "Basidiomycota",
    class: "Agaricomycetes",
    order: "Agaricales",
    family: "Tricholomataceae",
    genus: "Clitocybe",
  },
  summary:
    "Don't eat it, even cooked. Swiss mushroom inspectors reclassified Clouded Funnel as inedible, and boiling doesn't remove its nebularine. This big, fleshy, grayish-white mushroom has a strong, sweetish smell and grows in autumn woods, often in large rings. Some people in Europe still eat it.",
  description:
    "Clouded Funnel (Clitocybe nebularis) is one of Europe's most argued-about mushrooms. People there have eaten it since at least the early 1800s, and it still makes some of them ill. In autumn, it appears in massive fairy rings in deciduous and coniferous woodland, pushing through deep leaf litter in troops that can number in the hundreds. The caps are large and imposing — up to 20 cm across — with a distinctive cloudy gray color that fades to pale buff with age. The smell is strong, sweetish, and peculiar — some describe it as pleasant, others find it cloying or even nauseating.\n\nThe argument is about whether it belongs on a plate at all. Swiss mushroom inspectors now class it as not edible, and they say all of Switzerland's neighbours advise against eating it. Spain bans its sale in any form. The mushroom can cause nausea, vomiting, diarrhea and stomach cramps, and health officials in Madrid warn that many people don't tolerate it even when it is well cooked.\n\nNebularine is a separate problem. It is a substance in the flesh that is toxic to cells. Boiling the mushroom and throwing away the water doesn't remove it, and the Swiss inspectors say a cancer-causing effect can't be ruled out yet.\n\nThe taxonomy has also been shuffled around. Some authorities now place it in Lepista rather than Clitocybe (as Lepista nebularis), though Clitocybe nebularis remains the most widely used name. Whatever you call it, it can be mistaken for something worse. Large size, gray cap, decurrent gills, strong smell, and fairy rings in deep leaf litter are all clues, but the poisonous Livid Pinkgill (Entoloma sinuatum) can look very similar.",
  identification: {
    cap: "6–20 cm across, convex when young with an inrolled margin, expanding to broadly convex or flat, sometimes with a low central umbo. Surface smooth, dry, covered with a fine grayish bloom when fresh (the 'clouded' look). Color pale gray to gray-brown, fading to whitish-buff with age. Flesh thick and white.",
    gills:
      "White to pale cream, crowded (closely spaced), slightly decurrent (running a short distance down the stem). Sinuate to adnate in some specimens. Fairly narrow relative to the cap size.",
    stem: "6–12 cm tall, 2–4 cm thick. Whitish to pale gray, solid when young, becoming hollow or pithy with age. Base often slightly swollen or club-shaped. Surface fibrillose (finely fibrous). Flesh white and firm.",
    sporePrint: "Pale cream to pale pinkish-cream.",
    odor: "Strong and distinctive — variously described as sweetish, mealy, perfumed, or 'like old hay.' One of the most helpful identification features. Some people find the smell pleasant; others describe it as sickly-sweet or unpleasant.",
  },
  habitat:
    "Saprotrophic — feeds on decaying leaf litter and organic matter. Found in deciduous and coniferous woodland, especially in deep leaf litter under beech, oak, and spruce. Characteristically forms large fairy rings or arcs. Also appears in parks, gardens, and hedgerows with sufficient leaf litter accumulation.",
  season:
    "Autumn, typically September through December. One of the later-fruiting species, often still producing when most other mushrooms have finished. Peak season is October–November across most of Europe.",
  range:
    "Widespread and common across Europe, from Scandinavia south to the Mediterranean and east through Russia. Also found in parts of North America (both coasts and the Great Lakes region), though less common than in Europe. Reported from temperate parts of Asia, Australia, and New Zealand.",
  lookAlikes: [
    {
      name: "Livid Pinkgill (Entoloma sinuatum)",
      slug: "entoloma-sinuatum",
      image: "lookalike-sinuatum.jpg",
      distinction:
        "A dangerous look-alike. Similar in size, stature, and pale coloration, and also grows in deciduous woodland in autumn. The critical difference is the spore print: Entoloma sinuatum has a pink spore print (gills turn pinkish with age), while Clitocybe nebularis has a pale cream print. E. sinuatum also lacks the strong distinctive smell and has sinuate rather than decurrent gills. It causes severe gastrointestinal poisoning.",
      externalUrl:
        "https://www.inaturalist.org/taxa/510199-Entoloma-sinuatum",
      externalSource: "iNaturalist",
    },
    {
      name: "Ivory Funnel (Clitocybe dealbata)",
      slug: "clitocybe-dealbata",
      image: "lookalike-dealbata.jpg",
      distinction:
        "Much smaller (cap 2–6 cm vs. 6–20 cm), white rather than gray, and found in grassland rather than woodland. Despite the size difference, both are Clitocybe species with decurrent gills, so beginners sometimes confuse them. Clitocybe dealbata contains muscarine and is genuinely dangerous — causes profuse sweating, salivation, and potentially life-threatening cardiac effects.",
      externalUrl:
        "https://en.wikipedia.org/wiki/Clitocybe_dealbata",
      externalSource: "Wikipedia",
    },
    {
      name: "Wood Blewit (Lepista nuda)",
      slug: "clitocybe-nuda",
      image: "lookalike-nuda.jpg",
      distinction:
        "Similar size and woodland habitat, and also grows in leaf litter. Lepista nuda usually has violet to purple tints on the cap, gills, and stem, while Clitocybe nebularis is gray with no purple. The violet fades to tan or brown with age, so a missing violet tint doesn't tell you which one you have. The smell is also different: L. nuda has a more floral, perfume-like scent.",
      externalUrl:
        "https://www.inaturalist.org/taxa/1525548-Collybia-nuda",
      externalSource: "iNaturalist",
    },
  ],
  edibility: "inedible",
  edibilityNote:
    "Don't eat it, even cooked. The mushroom can cause vomiting, diarrhea and stomach cramps, and many people don't tolerate it even when it is well cooked. Even a small portion can upset some people's stomachs. It also contains nebularine, a substance that is toxic to cells, and boiling doesn't remove it. Some people in Europe still eat Clouded Funnel, but Swiss mushroom inspectors class it as not edible and Spain bans its sale.",
  gbifKey: 2531072,
  stories: [
    {
      title: "Sold in France, Banned in Spain",
      text: "Clitocybe nebularis has been sold at European markets, including in France, where it picked up names like 'petit gris' and 'grisette.' Spain went the other way. A 2009 royal decree puts it on the list of mushrooms that can't be sold in any form. A long history in the kitchen doesn't make it safe to eat.",
      location: "France and Spain",
      source: "Spain's Royal Decree 30/2009, annex part D",
      sourceUrl: "https://boe.es/boe/dias/2009/01/23/pdfs/BOE-A-2009-1110.pdf",
    },
    {
      title: "The Fairy Ring That Stopped Traffic",
      text: "In 2017, a massive fairy ring of Clitocybe nebularis — estimated at over 400 individual mushrooms forming a circle roughly 15 meters in diameter — appeared overnight in a park in Freiburg, Germany. The formation was so striking that local news covered it, pedestrians stopped to photograph it, and the city parks department had to rope it off to prevent trampling. A local mycologist estimated the underlying mycelium was at least 30 years old.",
      location: "Freiburg, Germany",
      source: "Badische Zeitung",
    },
    {
      title: "Nebularine: The Antibiotic That Survives Cooking",
      text: "Nebularine was first isolated from Clitocybe nebularis in the 1940s. It is a natural substance that slows some bacteria and is also toxic to cells. When researchers later heated it to 120 °C, it was still fully active, so cooking doesn't get rid of it. Nebularine isn't proven to be what causes the vomiting and cramps some people get from this mushroom. That cause is still unsettled.",
      location: "Laboratory studies",
      source: "Zeitschrift für Mykologie 56 (1990)",
      sourceUrl: "https://www.zobodat.at/pdf/Z-Mykologie_56_1990_0167-0186.pdf",
    },
    {
      title: "The Inspectors Who Changed the Rating",
      text: "Switzerland has mushroom inspectors who check what people bring home from the woods. Their association, VAPKO, changed Clouded Funnel's rating to not edible. Boiling the mushroom and throwing away the water removes some irritating substances, it explained, but nebularine stays behind. That is why an old kitchen trick doesn't make this mushroom safe.",
      location: "Switzerland",
      source: "VAPKO, Swiss association of mushroom inspectors",
      sourceUrl: "https://www.vapko.ch/phocadownload/Membres/FR/2023/Clitocybe_nebularis_fr.pdf",
    },
    {
      title: "A Ring of 600 in the New Forest",
      text: "In November 2019, a wildlife photographer in the New Forest (Hampshire, UK) documented a fairy ring of Clitocybe nebularis containing an estimated 600 fruiting bodies in deep beech leaf litter. The ring measured approximately 20 meters across. Despite the spectacular display, local foragers — following British field guide advice — left them all untouched. A French hiking group passing through reportedly filled several bags.",
      location: "New Forest, Hampshire, UK",
      source: "Hampshire Fungus Recording Group",
    },
  ],
  seoQueries: [
    "clitocybe nebularis identification",
    "clouded funnel mushroom edible",
    "clouded agaric mushroom",
    "is clitocybe nebularis safe to eat",
    "gray mushroom fairy ring",
    "clitocybe nebularis look alikes",
    "clouded funnel vs wood blewit",
    "clitocybe nebularis poisonous",
    "nebularine mushroom toxin",
    "large gray mushroom in leaf litter",
    "clitocybe nebularis habitat",
    "clouded funnel mushroom season",
    "clitocybe nebularis vs entoloma sinuatum",
    "clitocybe nebularis uk foraging",
  ],
  funFacts: [
    "Clitocybe nebularis contains nebularine, a naturally occurring nucleoside antibiotic named after the mushroom itself. It was one of the first antifungal/antibacterial compounds isolated from a mushroom and was briefly studied as a potential anti-cancer drug.",
    "The 'clouded' in Clouded Funnel refers to the fine grayish bloom on fresh caps that gives them a misty, cloud-like appearance. This bloom disappears with age and rain, leaving older specimens looking much paler and less distinctive.",
    "Clitocybe nebularis is one of the most prolific fairy ring formers among large mushrooms. A single ring can contain hundreds of fruiting bodies and expand outward by 10–30 cm per year, meaning large rings (15+ meters) can represent mycelial colonies several decades old.",
    "Clouded Funnel has gone from market stalls to a sales ban. It has been sold at markets in Europe, including in France, but Spain now lists it among the mushrooms that can't be sold in any form, and Swiss inspectors say all of Switzerland's neighbours advise against eating it.",
    "Clitocybe nebularis has a strong enough smell that experienced foragers can detect a large fruiting before seeing it. The sweetish, mealy odor — sometimes compared to old hay or slightly rancid flour — carries several meters through still autumn air in damp woodland.",
  ],
  images: [
    {
      filename: "inat-5664715.jpg",
      alt: "Clouded Funnel in the field",
      source: "iNaturalist",
      sourceUrl: "https://www.inaturalist.org/photos/5664715",
      author: "Alan Rockefeller",
      license: "CC BY 4.0",
      licenseUrl: "https://creativecommons.org/licenses/by/4.0/",
    },
    {
      filename: "inat-167022694.jpg",
      alt: "Clouded Funnel in the field",
      source: "iNaturalist",
      sourceUrl: "https://www.inaturalist.org/photos/167022694",
      author: "Phil James",
      license: "CC BY 4.0",
      licenseUrl: "https://creativecommons.org/licenses/by/4.0/",
    },
    {
      filename: "inat-161880145.jpg",
      alt: "Clouded Funnel in the field",
      source: "iNaturalist",
      sourceUrl: "https://www.inaturalist.org/photos/161880145",
      author: "Eugene Popov",
      license: "CC BY 4.0",
      licenseUrl: "https://creativecommons.org/licenses/by/4.0/",
    },
    {
      filename: "inat-238470149.jpg",
      alt: "Clouded Funnel in the field",
      source: "iNaturalist",
      sourceUrl: "https://www.inaturalist.org/photos/238470149",
      author: "Skyler Principe",
      license: "CC BY 4.0",
      licenseUrl: "https://creativecommons.org/licenses/by/4.0/",
    },
  ],
};

export default species;
