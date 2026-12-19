import { SpeciesRecord } from "@/lib/types";

const species: SpeciesRecord = {
  slug: "schizophyllum-commune",
  commonName: "Split Gill",
  scientificName: "Schizophyllum commune",
  taxonomy: {
    kingdom: "Fungi",
    phylum: "Basidiomycota",
    class: "Agaricomycetes",
    order: "Agaricales",
    family: "Schizophyllaceae",
    genus: "Schizophyllum",
  },
  summary:
    "A small, white, fuzzy fan that grows on dead wood almost everywhere on Earth. Turn it over: what look like gills are split down the middle, and in dry weather they curl shut to protect the spore-bearing surface, opening again after rain.",
  description:
    "Schizophyllum commune is probably the most widely distributed mushroom in the world. It has been recorded on every continent except Antarctica and grows on dead branches, logs, stumps, fence posts and even stacked timber and hay bales. It is one of the top-ten most-observed fungi in twelve of the thirteen regions we track.\n\nThe fruit bodies are small, 1 to 4 cm across, fan- or shell-shaped and attached to the wood without a stem. The upper surface is covered in dense white to grey hairs. The underside is the giveaway. It has radiating gill-like folds, and each fold is split lengthwise along its edge, which gives the species its common and scientific names (schizo means split, phyllum means gill).\n\nThose split gills are a drought adaptation. When the air dries, each half curls back over the spore-bearing surface and the whole fan shrivels. When it rains, the gills open again and spore release resumes within hours. Specimens can survive dry for years and revive when wetted.\n\nSplit gill is also one of the best-studied fungi in genetics. It has more than 20,000 mating types, compared with just two sexes in animals, and its genome was sequenced in 2010. It is tough and leathery, and while it is chewed or cooked as food in parts of Mexico, Africa and South-East Asia, it is not a mushroom for the kitchen elsewhere.",
  identification: {
    cap: "1-4 cm wide, fan- to shell-shaped, attached at one side with no stem. Upper surface densely hairy to woolly, white to greyish, often with faint zones; margin wavy and lobed.",
    gills:
      "Radiating gill-like folds, pinkish-grey to grey, each split lengthwise along its edge; the halves curl back over the surface when dry.",
    stem: "Absent or a tiny lateral point of attachment.",
    sporePrint: "White.",
    odor: "Not distinctive.",
  },
  habitat:
    "On dead hardwood and occasionally conifer wood: fallen branches, logs, stumps, fence posts and cut timber, often in sunny, exposed spots. Also on storm-damaged or stressed living trees.",
  season:
    "Year-round. Fruit bodies persist for months and revive after rain.",
  range:
    "Worldwide: recorded on every continent except Antarctica, from the tropics to boreal forests. Very common across North America and Europe, including Italy.",
  lookAlikes: [
    {
      name: "Turkey Tail (Trametes versicolor)",
      slug: "trametes-versicolor",
      distinction:
        "Also forms hairy fans on dead wood, but has strongly coloured bands and a pore surface underneath instead of split gills.",
    },
    {
      name: "Crimped Gill (Plicaturopsis crispa)",
      distinction:
        "Small fans on dead wood with crimped, vein-like gills that are forked but not split; cap orange-brown with a pale margin.",
      externalUrl: "https://en.wikipedia.org/wiki/Plicaturopsis_crispa",
      externalSource: "Wikipedia",
    },
    {
      name: "Bitter Oyster (Panellus stipticus)",
      distinction:
        "Small fan-shaped caps on wood, but tan to brown, not hairy-white, with crowded true gills and a short stub of a stem.",
      externalUrl: "https://en.wikipedia.org/wiki/Panellus_stipticus",
      externalSource: "Wikipedia",
    },
    {
      name: "Hairy Bracket (Trametes hirsuta)",
      distinction:
        "Hairy grey-white caps on dead wood, but larger, thicker and with a white pore surface underneath.",
      externalUrl: "https://en.wikipedia.org/wiki/Trametes_hirsuta",
      externalSource: "Wikipedia",
    },
  ],
  edibility: "inedible",
  edibilityNote:
    "Not recommended. It is tough and leathery. It is chewed or cooked as food in parts of Mexico, Africa and South-East Asia, but it has no culinary value elsewhere. Its spores have very rarely caused lung and sinus infections, mainly in people with weakened immune systems.",
  gbifKey: 5241128,
  stories: [
    {
      title: "Gills That Close in the Dry",
      text: "On a dry day the split gills curl inward and the fan shrivels to a hard, grey button. Add water and within hours it unfurls and starts shedding spores again. Dried specimens kept in herbaria have revived when wetted after decades.",
      location: "Worldwide",
    },
    {
      title: "Twenty Thousand Sexes",
      text: "Animals manage with two sexes. Split gill has more than 20,000 mating types, set by two separate genetic loci with many versions each. Almost any two strains it meets can mate, which helps explain why it is found everywhere.",
      location: "Laboratory genetics",
    },
    {
      title: "Chewing Gum of the Forest",
      text: "In parts of southern Mexico and West Africa, split gill is collected, cooked and chewed for its rubbery texture. In north-east India it is one of the most traded wild mushrooms in local markets.",
      location: "Mexico, West Africa, India",
    },
  ],
  seoQueries: [
    "schizophyllum commune",
    "split gill mushroom",
    "split gill fungus",
    "white fuzzy fungus on wood",
    "small white fan fungus on log",
    "schizophyllum commune edible",
    "split gill mushroom identification",
    "schizophyllum commune vs turkey tail",
    "white hairy mushroom on branch",
    "split gill fungus infection",
    "schizophyllum commune mating types",
    "fan shaped white mushroom",
    "mushroom with split gills",
    "schizophyllum commune habitat",
    "common porecrust",
  ],
  funFacts: [
    "It may be the most widespread mushroom on Earth: it grows on every continent except Antarctica.",
    "Its gills are split along their edges and curl shut when the air dries.",
    "It has more than 20,000 mating types.",
    "Dried fruit bodies can revive and release spores after being wetted.",
    "It is chewed as a food in parts of Mexico, Africa and Asia, though it is far too tough for most cooks.",
  ],
  images: [
    {
      filename: "01-gills.jpg",
      alt: "Split Gill underside showing gill structure",
      source: "Wikimedia Commons",
      sourceUrl: "https://commons.wikimedia.org/wiki/File:Schizophyllum_commune_(Split_gill)_(33389628036).jpg",
      author: "Bernard Spragg. NZ from Christchurch, New Zealand",
      license: "CC0",
      licenseUrl: "http://creativecommons.org/publicdomain/zero/1.0/deed.en",
    },
    {
      filename: "02-gills.jpg",
      alt: "Split Gill underside showing gill structure",
      source: "Wikimedia Commons",
      sourceUrl: "https://commons.wikimedia.org/wiki/File:Split-gill_bottom_shot.jpg",
      author: "TheBeigeKnight",
      license: "CC BY-SA 3.0",
      licenseUrl: "https://creativecommons.org/licenses/by-sa/3.0",
    },
    {
      filename: "03-field.jpg",
      alt: "Split Gill (Schizophyllum commune) wild specimen",
      source: "Wikimedia Commons",
      sourceUrl: "https://commons.wikimedia.org/wiki/File:Schizophyllum_commune_SMCA_02.jpg",
      author: "Snorri2",
      license: "CC BY-SA 4.0",
      licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0",
    },
    {
      filename: "04-field.jpg",
      alt: "Split Gill (Schizophyllum commune) wild specimen",
      source: "Wikimedia Commons",
      sourceUrl: "https://commons.wikimedia.org/wiki/File:Schizophyllum_commune,_Fuzzy_Fungi.jpg",
      author: "Parande",
      license: "CC BY-SA 3.0",
      licenseUrl: "https://creativecommons.org/licenses/by-sa/3.0",
    },
    {
      filename: "05-field.jpg",
      alt: "Split Gill (Schizophyllum commune) wild specimen",
      source: "Wikimedia Commons",
      sourceUrl: "https://commons.wikimedia.org/wiki/File:Schizophyllum_commune_-_Nature_does_pleats.jpg",
      author: "Tonja from Missouri, USA",
      license: "CC BY 2.0",
      licenseUrl: "https://creativecommons.org/licenses/by/2.0",
    },
  ],
};

export default species;
