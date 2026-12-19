import { SpeciesRecord } from "@/lib/types";

const species: SpeciesRecord = {
  slug: "phlebia-tremellosa",
  commonName: "Jelly Rot",
  scientificName: "Phlebia tremellosa",
  taxonomy: {
    kingdom: "Fungi",
    phylum: "Basidiomycota",
    class: "Agaricomycetes",
    order: "Polyporales",
    family: "Meruliaceae",
    genus: "Phlebia",
  },
  summary:
    "A soft, rubbery fungus that spreads over rotting logs, with a fuzzy white top edge and a translucent orange-pink underside folded into a net of wrinkles and pits. Its older name is Merulius tremellosus.",
  description:
    "Phlebia tremellosa is a common wood-rotting fungus of dead hardwoods and, less often, conifers. It grows partly as a crust stuck to the wood and partly as narrow shelves that fold out at the top edge. The upper side of those shelves is white and woolly.\n\nThe underside is what people notice. It is translucent, rubbery and orange, pink or salmon, sometimes with an amber or reddish tint, and it is covered in a network of wrinkles, ridges and shallow pits (a merulioid surface). Fresh specimens feel like firm jelly, which is where the common name comes from. They dry hard and darker.\n\nJelly rot causes a white rot, breaking down lignin as well as cellulose. Because it is so efficient at this, it has been studied for biological pulping of wood and for breaking down pollutants.\n\nIt appears in late summer, autumn and early winter in North America, Europe and Asia, and it was among the most-observed fungi in eight of the thirteen regions we track.",
  identification: {
    cap: "Spreading crust with shelf-like edges 1-5 cm wide. Upper surface of the shelves white, hairy to woolly; margin often fringed.",
    gills:
      "No gills. Underside translucent orange, pink or salmon, gelatinous-rubbery when fresh, covered in a network of wrinkles, ridges and pits; darker and hard when dry.",
    stem: "Absent.",
    sporePrint: "White.",
    odor: "Not distinctive.",
  },
  habitat:
    "On dead hardwood logs, stumps and branches (beech, birch, oak, maple, aspen), occasionally on conifers. Causes a white rot.",
  season:
    "Late summer to early winter; old specimens may persist.",
  range:
    "Widespread across North America, Europe (including Italy) and temperate Asia.",
  lookAlikes: [
    {
      name: "Wrinkled Crust (Phlebia radiata)",
      distinction:
        "Also orange-pink and wrinkled, but grows flat against the wood as a crust with radiating ridges and no white, woolly shelves.",
      externalUrl: "https://en.wikipedia.org/wiki/Phlebia_radiata",
      externalSource: "Wikipedia",
    },
    {
      name: "Hairy Curtain Crust (Stereum hirsutum)",
      slug: "stereum-hirsutum",
      distinction:
        "Hairy shelves on dead wood with an orange underside, but the underside is smooth, not wrinkled or gelatinous.",
    },
    {
      name: "Dry Rot (Serpula lacrymans)",
      distinction:
        "Wrinkled, orange-brown surface, but grows on timber inside buildings, not in forests, and produces a rusty-brown spore dust.",
      externalUrl: "https://en.wikipedia.org/wiki/Serpula_lacrymans",
      externalSource: "Wikipedia",
    },
  ],
  edibility: "inedible",
  edibilityNote:
    "Inedible: rubbery and thin. Not known to be toxic, but it has no culinary value.",
  gbifKey: 2544300,
  stories: [
    {
      title: "A Fungus That Looks Like Jelly",
      text: "The species name tremellosa compares it to Tremella, the jelly fungi. Fresh specimens are translucent and bouncy, but jelly rot is actually a relative of polypores, and dries into a hard, brittle crust.",
      location: "Europe",
    },
    {
      title: "Helping Make Paper",
      text: "Jelly rot breaks down lignin, the glue that binds wood fibres. Researchers have tested it and its relatives for biopulping, using fungi to soften wood chips before paper-making so that less energy and fewer chemicals are needed.",
      location: "Industrial research",
    },
  ],
  seoQueries: [
    "phlebia tremellosa",
    "jelly rot fungus",
    "merulius tremellosus",
    "orange wrinkled fungus on log",
    "trembling merulius",
    "jelly rot edible",
    "phlebia tremellosa identification",
    "orange jelly like fungus on wood",
    "white rot fungus orange",
    "phlebia tremellosa vs phlebia radiata",
    "wrinkled orange crust fungus",
    "fungus with pink wrinkled underside",
    "jelly rot habitat",
    "fungus that looks like orange jelly",
    "merulioid fungus",
  ],
  funFacts: [
    "Its old name, Merulius tremellosus, is still widely used.",
    "The underside is folded into a net of wrinkles and pits rather than pores or gills.",
    "Fresh specimens feel like firm jelly; dry ones are hard and brittle.",
    "It breaks down lignin and has been tested for eco-friendly paper-making.",
    "It is a white-rot fungus of dead hardwood logs.",
  ],
  images: [
    {
      filename: "01-field.jpg",
      alt: "Jelly Rot (Phlebia tremellosa) wild specimen",
      source: "Wikimedia Commons",
      sourceUrl: "https://commons.wikimedia.org/wiki/File:Phlebia_tremellosa_63160.jpg",
      author: "This image was created by user Phalluscybe (phonehenge) at Mushroom Observer, a source for mycological images.You can co",
      license: "CC BY-SA 3.0",
      licenseUrl: "https://creativecommons.org/licenses/by-sa/3.0",
    },
    {
      filename: "02-field.jpg",
      alt: "Jelly Rot (Phlebia tremellosa) wild specimen",
      source: "Wikimedia Commons",
      sourceUrl: "https://commons.wikimedia.org/wiki/File:Merulius_tremellosus_(8241223536).jpg",
      author: "Tatiana Bulyonkova from Novosibirsk, Russia",
      license: "CC BY-SA 2.0",
      licenseUrl: "https://creativecommons.org/licenses/by-sa/2.0",
    },
    {
      filename: "03-field.jpg",
      alt: "Jelly Rot (Phlebia tremellosa) wild specimen",
      source: "Wikimedia Commons",
      sourceUrl: "https://commons.wikimedia.org/wiki/File:Spekzwoerdzwam.jpg",
      author: "Garnhami",
      license: "CC BY-SA 4.0",
      licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0",
    },
  ],
};

export default species;
