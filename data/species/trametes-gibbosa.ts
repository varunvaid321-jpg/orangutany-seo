import { SpeciesRecord } from "@/lib/types";

const species: SpeciesRecord = {
  slug: "trametes-gibbosa",
  commonName: "Lumpy Bracket",
  scientificName: "Trametes gibbosa",
  taxonomy: {
    kingdom: "Fungi",
    phylum: "Basidiomycota",
    class: "Agaricomycetes",
    order: "Polyporales",
    family: "Polyporaceae",
    genus: "Trametes",
  },
  summary:
    "A thick, creamy-white bracket with a lump near where it joins the wood, often stained green by algae. It grows mostly on beech stumps, and the pores underneath are drawn out into long slots.",
  description:
    "Trametes gibbosa is a large, thick relative of turkey tail. Its brackets are 5 to 20 cm wide and up to 4 cm thick, pale cream to grey-white and finely velvety, with faint concentric zones. There is usually a raised hump at the point of attachment, which gives it its name (gibbosa means humped).\n\nOlder brackets are often coloured green by algae growing on the upper surface. Underneath, the pore surface is white to cream, and the pores are elongated and slot-like, running outward from the attachment. This slotted, almost maze-like pore surface is the best field character.\n\nIt grows on cut stumps and fallen trunks, most often of beech, and also on other hardwoods. It is a white-rot fungus and one of the common decomposers of beech in European forests. It also appears in the northeastern United States and eastern Canada.\n\nIt is tough and corky. Like other Trametes species it has been studied for its polysaccharides, but it is not a food mushroom.",
  identification: {
    cap: "5-20 cm wide, up to 4 cm thick, semicircular to fan-shaped with a lump (umbo) at the attachment. Upper surface finely velvety, white to cream or grey, faintly zoned; often green with algae when older.",
    gills:
      "No gills. Pore surface white to cream; pores elongated, slot-like and radially arranged (about 1-2 per mm across), sometimes almost maze-like.",
    stem: "Absent; attached broadly, often in tiers.",
    sporePrint: "White.",
    odor: "Mild, slightly fungal.",
  },
  habitat:
    "On dead hardwood, especially beech stumps and fallen trunks; also on birch, oak, hornbeam and maple. Causes a white rot.",
  season:
    "Year-round; fresh growth in summer and autumn, persisting through winter.",
  range:
    "Common across Europe (including Italy) and temperate Asia; also in eastern North America, especially the Northeast and eastern Canada.",
  lookAlikes: [
    {
      name: "Turkey Tail (Trametes versicolor)",
      slug: "trametes-versicolor",
      distinction:
        "Much thinner, with vivid multicoloured bands and tiny round pores rather than slots.",
    },
    {
      name: "Blushing Bracket (Daedaleopsis confragosa)",
      image: "lookalike-daedaleopsis-confragosa.jpg",
      imageAlt: "Blushing Bracket (Daedaleopsis confragosa) from below: long, slot-like pores",
      imageCredit: {
        source: "iNaturalist",
        sourceUrl: "https://www.inaturalist.org/observations/400090984",
        author: "Gwen Englebach",
        license: "CC0",
        licenseUrl: "https://creativecommons.org/publicdomain/zero/1.0/",
      },
      distinction:
        "Similar shape and slot-like pores, but the pore surface turns pink to red when bruised and the cap is brownish.",
      externalUrl: "https://en.wikipedia.org/wiki/Daedaleopsis_confragosa",
      externalSource: "Wikipedia",
    },
    {
      name: "Hairy Bracket (Trametes hirsuta)",
      image: "lookalike-trametes-hirsuta.jpg",
      imageAlt: "Hairy Bracket (Trametes hirsuta) from below: small, round pores",
      imageCredit: {
        source: "iNaturalist",
        sourceUrl: "https://www.inaturalist.org/observations/422132592",
        author: "chrischalfant",
        license: "CC BY 4.0",
        licenseUrl: "https://creativecommons.org/licenses/by/4.0/",
      },
      distinction:
        "Hairier, greyer cap and thinner; pores small and round, not slot-like.",
      externalUrl: "https://en.wikipedia.org/wiki/Trametes_hirsuta",
      externalSource: "Wikipedia",
    },
    {
      name: "Birch Mazegill (Lenzites betulinus)",
      image: "lookalike-trametes-betulina.jpg",
      imageAlt: "Birch Mazegill (Lenzites betulinus) from below: gill-like plates",
      imageCredit: {
        source: "iNaturalist",
        sourceUrl: "https://www.inaturalist.org/observations/142214615",
        author: "Anne Parker",
        license: "CC BY 4.0",
        licenseUrl: "https://creativecommons.org/licenses/by/4.0/",
      },
      distinction:
        "Zoned, hairy caps, but with true gill-like plates underneath instead of pores.",
      externalUrl: "https://en.wikipedia.org/wiki/Lenzites_betulinus",
      externalSource: "Wikipedia",
    },
  ],
  edibility: "inedible",
  edibilityNote:
    "Inedible: tough and corky. Not known to be toxic, but it has no culinary value.",
  gbifKey: 9208081,
  stories: [
    {
      title: "A Green Disguise",
      text: "Lumpy brackets are slow-growing and long-lasting, so single-celled green algae colonise their upper surface. An old bracket can look more like a mossy stone than a fungus until you turn it over.",
      location: "European beech woods",
    },
    {
      title: "Beech Stump Specialist",
      text: "Walk through a recently thinned beech wood and the fresh-cut stumps are often crowned with tiers of lumpy brackets within a year or two. It is one of the first polypores to arrive after felling.",
      location: "Europe",
    },
  ],
  seoQueries: [
    "trametes gibbosa",
    "lumpy bracket",
    "lumpy bracket fungus",
    "white bracket fungus beech",
    "bracket fungus green algae",
    "trametes gibbosa edible",
    "trametes gibbosa identification",
    "slot pores bracket fungus",
    "trametes gibbosa vs trametes versicolor",
    "white polypore on stump",
    "beech stump fungus",
    "thick white shelf fungus",
    "lumpy bracket uses",
    "trametes gibbosa medicinal",
    "white shelf fungus with green top",
  ],
  funFacts: [
    "Gibbosa means humped, after the lump where it joins the wood.",
    "Old brackets often turn green with algae.",
    "Its pores are stretched into long slots radiating from the base.",
    "It is especially fond of beech stumps.",
    "It is a thicker, paler cousin of turkey tail.",
  ],
  images: [
    {
      filename: "01-field.jpg",
      alt: "Lumpy Bracket (Trametes gibbosa) wild specimen",
      source: "Wikimedia Commons",
      sourceUrl: "https://commons.wikimedia.org/wiki/File:Trametes_gibbosa_JPG1.jpg",
      author: "Jean-Pol GRANDMONT",
      license: "CC BY-SA 3.0",
      licenseUrl: "https://creativecommons.org/licenses/by-sa/3.0",
    },
    {
      filename: "inat-17530413.jpg",
      alt: "Trametes gibbosa wild specimen",
      source: "iNaturalist",
      sourceUrl: "https://www.inaturalist.org/observations/17530413",
      author: "tlaloc27",
      license: "CC BY 4.0",
      licenseUrl: "https://creativecommons.org/licenses/by/4.0/",
    },
    {
      filename: "inat-325108762.jpg",
      alt: "Trametes gibbosa wild specimen",
      source: "iNaturalist",
      sourceUrl: "https://www.inaturalist.org/observations/325108762",
      author: "Nick Chirico",
      license: "CC BY 4.0",
      licenseUrl: "https://creativecommons.org/licenses/by/4.0/",
    },
    {
      filename: "inat-243400997.jpg",
      alt: "Trametes gibbosa wild specimen",
      source: "iNaturalist",
      sourceUrl: "https://www.inaturalist.org/observations/243400997",
      author: "no rights reserved",
      license: "CC0",
      licenseUrl: "https://creativecommons.org/publicdomain/zero/1.0/",
    },
    {
      filename: "inat-5081299.jpg",
      alt: "Trametes gibbosa wild specimen",
      source: "iNaturalist",
      sourceUrl: "https://www.inaturalist.org/observations/5081299",
      author: "no rights reserved",
      license: "CC0",
      licenseUrl: "https://creativecommons.org/publicdomain/zero/1.0/",
    },
  ],
};

export default species;
