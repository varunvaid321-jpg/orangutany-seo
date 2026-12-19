import { SpeciesRecord } from "@/lib/types";

const species: SpeciesRecord = {
  slug: "fomes-fomentarius",
  commonName: "Hoof Fungus",
  scientificName: "Fomes fomentarius",
  taxonomy: {
    kingdom: "Fungi",
    phylum: "Basidiomycota",
    class: "Agaricomycetes",
    order: "Polyporales",
    family: "Polyporaceae",
    genus: "Fomes",
  },
  summary:
    "A hard, grey, horse-hoof-shaped bracket on birch and beech that lives for years and adds a new layer each season. Also called tinder fungus: people have used it to carry fire for at least 5,000 years.",
  description:
    "Fomes fomentarius is a large, perennial bracket fungus found mostly on birch in northern forests and on beech further south. It grows as a hard, hoof-shaped bracket 5 to 45 cm across, with a grey to brownish crust ridged in concentric bands. Each band is a growing season, so old brackets can be read a little like tree rings.\n\nUnderneath is a pale brown pore surface with tiny round pores. Cut it in half and you see stacked tube layers, one for each year, sitting on a soft, brown core. That core is the source of amadou, a felt-like material that catches a spark easily and smoulders for a long time.\n\nThe Iceman Ötzi, who died in the Alps around 5,300 years ago, carried pieces of hoof fungus prepared as tinder. Amadou was later used to make hats and wound dressings, and fly fishers still use it to dry flies.\n\nIt is a parasite and decomposer. It attacks weakened trees and causes a white rot, then keeps fruiting on the dead trunk for years. Research in North America has shown that many of the 'Fomes fomentarius' there are a separate species, Fomes excavatus, so the European and North American hoof fungi are close relatives rather than one species.",
  identification: {
    cap: "5-45 cm wide, hoof-shaped, very hard and woody. Upper surface a hard grey to grey-brown crust with concentric ridges; margin rounded and pale brown when growing.",
    gills:
      "No gills. Pore surface pale brown, with small round pores (2-5 per mm); darkens when scratched. Tubes in distinct annual layers.",
    stem: "Absent; attached broadly to the trunk.",
    sporePrint: "White to pale yellow.",
    odor: "Pleasant, fruity when fresh.",
  },
  habitat:
    "Parasitic and saprotrophic on hardwoods, mainly birch in northern and boreal forests and beech in central and southern Europe; also on maple, poplar and oak. Causes a white rot.",
  season:
    "Year-round. Brackets are perennial and persist for many years.",
  range:
    "Widespread across Europe (including Italy), northern Asia and North America, especially in birch and beech forests; North American collections are now partly placed in Fomes excavatus.",
  lookAlikes: [
    {
      name: "Red-belted Conk (Fomitopsis pinicola / mounceae)",
      slug: "fomitopsis-mounceae",
      distinction:
        "Similar hoof shape, but with a red to orange band near the margin and a cream pore surface; mostly on conifers.",
    },
    {
      name: "Artist's Bracket (Ganoderma applanatum)",
      slug: "ganoderma-applanatum",
      distinction:
        "Flatter, with a white pore surface that turns brown instantly when scratched, and a brown spore dust often coating the top.",
    },
    {
      name: "Birch Polypore (Fomitopsis betulina)",
      slug: "fomitopsis-betulina",
      distinction:
        "Also on birch, but annual, soft and kidney-shaped with a smooth white to tan cap and white pores.",
    },
    {
      name: "Willow Bracket (Phellinus igniarius)",
      distinction:
        "Hoof-shaped and perennial, but the crust is dark grey to black and cracked, and the flesh is rusty brown and very hard.",
      externalUrl: "https://en.wikipedia.org/wiki/Phellinus_igniarius",
      externalSource: "Wikipedia",
    },
  ],
  edibility: "inedible",
  edibilityNote:
    "Inedible: woody and hard. Not known to be toxic; historically used as tinder (amadou) and in folk medicine, not as food.",
  gbifKey: 8068867,
  stories: [
    {
      title: "Ötzi's Fire Kit",
      text: "When the 5,300-year-old Iceman was found in the Ötztal Alps in 1991, his belt pouch held pieces of hoof fungus along with flint and pyrite. It was his fire-starting kit: the fungus catches sparks and keeps an ember alive.",
      location: "Ötztal Alps, Italy-Austria border",
    },
    {
      title: "Hats From a Fungus",
      text: "In Transylvania there is a centuries-old craft of slicing the soft inner layer of hoof fungus, stretching it and sewing it into hats, purses and pads. Only a few artisans still practise it.",
      location: "Romania",
    },
    {
      title: "A Ring for Every Year",
      text: "Each growing season, hoof fungus adds a new layer of tubes beneath the old ones. Cut an old bracket in half and you can count the years it has been alive, sometimes more than 20.",
      location: "Europe and North America",
    },
  ],
  seoQueries: [
    "fomes fomentarius",
    "hoof fungus",
    "tinder fungus",
    "horse hoof fungus on birch",
    "amadou",
    "fomes fomentarius uses",
    "hoof fungus edible",
    "tinder fungus fire starting",
    "fomes fomentarius vs fomitopsis pinicola",
    "grey bracket fungus on birch",
    "otzi tinder fungus",
    "hoof shaped mushroom on tree",
    "fomes fomentarius identification",
    "fomes excavatus",
    "hoof fungus medicinal",
  ],
  funFacts: [
    "Ötzi the Iceman carried it as tinder 5,300 years ago.",
    "Its soft inner layer, amadou, was used for hats, wound dressings and fly-fishing.",
    "A single bracket can live for more than 20 years.",
    "Each year it grows a new layer of tubes, visible when the bracket is cut.",
    "Many North American 'hoof fungi' turned out to be a separate species, Fomes excavatus.",
  ],
  images: [
    {
      filename: "01-field.jpg",
      alt: "Hoof Fungus (Fomes fomentarius) wild specimen",
      source: "Wikimedia Commons",
      sourceUrl: "https://commons.wikimedia.org/wiki/File:Fomes_fomentarius_2010_G2.jpg",
      author: "George Chernilevsky",
      license: "Public domain",
      licenseUrl: "https://creativecommons.org/publicdomain/zero/1.0/",
    },
    {
      filename: "03-field.jpg",
      alt: "Hoof Fungus (Fomes fomentarius) wild specimen",
      source: "Wikimedia Commons",
      sourceUrl: "https://commons.wikimedia.org/wiki/File:Fomes_fomentarius_45113.jpg",
      author: "This image was created by user Paul Derbyshire (Twizzler) at Mushroom Observer, a source for mycological images.You can",
      license: "CC BY-SA 3.0",
      licenseUrl: "https://creativecommons.org/licenses/by-sa/3.0",
    },
    {
      filename: "04-field.jpg",
      alt: "Hoof Fungus (Fomes fomentarius) wild specimen",
      source: "Wikimedia Commons",
      sourceUrl: "https://commons.wikimedia.org/wiki/File:Brzoza_-_hubniak_posp,_park_Szymanskiego,_Wwa,_2021.01.14,_fot_I_Nowicka_(2)fragm_5_CORR.jpg",
      author: "Ivonna Nowicka",
      license: "CC BY-SA 4.0",
      licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0",
    },
    {
      filename: "inat-82856223.jpg",
      alt: "Fomes fomentarius wild specimen",
      source: "iNaturalist",
      sourceUrl: "https://www.inaturalist.org/observations/82856223",
      author: "richyfourtytwo",
      license: "CC BY 4.0",
      licenseUrl: "https://creativecommons.org/licenses/by/4.0/",
    },
    {
      filename: "inat-146684346.jpg",
      alt: "Fomes fomentarius wild specimen",
      source: "iNaturalist",
      sourceUrl: "https://www.inaturalist.org/observations/146684346",
      author: "Jakub \u0160idl\u00edk",
      license: "CC BY 4.0",
      licenseUrl: "https://creativecommons.org/licenses/by/4.0/",
    },
  ],
};

export default species;
