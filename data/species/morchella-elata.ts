import { SpeciesRecord } from "@/lib/types";

const species: SpeciesRecord = {
  slug: "morchella-elata",
  commonName: "Black Morel",
  scientificName: "Morchella elata",
  taxonomy: {
    kingdom: "Fungi",
    phylum: "Ascomycota",
    class: "Pezizomycetes",
    order: "Pezizales",
    family: "Morchellaceae",
    genus: "Morchella",
  },
  summary:
    "The dark, smoky cousin of the common morel. Black morels are among the first mushrooms to emerge in spring, and their association with forest fires has created an entire subculture of burn-site foragers who chase last year's wildfires across the western landscape. It is rated edible with caution because the toxins in morels aren't fully understood, and cooking may not remove them all.",
  description:
    "Black morels are one of the most sought-after wild mushrooms in North America, and their connection to fire has turned morel hunting into something between a sport and a treasure hunt. The year after a forest fire, black morels can erupt in staggering quantities across the burned landscape, drawing commercial pickers who set up camp for weeks and fill truck beds with mushrooms worth more per pound than most cuts of steak.\n\nEven outside burn sites, black morels appear reliably in spring across conifer forests, riparian areas, and disturbed ground. They are typically the first morel species to emerge each season, sometimes pushing through soil while patches of snow still linger nearby. The dark honeycomb cap, ridged and pitted like a tiny cathedral, is the feature to look for, but don't rely on it alone, because the False Morel can be deadly. Slice every one lengthwise: a true morel is completely hollow.\n\nBlack morels should never be eaten raw, and true morels can make people ill even after cooking. The flavor of black morels is deeper and smokier than yellow morels, with an earthy intensity that stands up to bold preparations. They are spectacular stuffed with cream cheese and herbs, sauteed with wild ramps, or dried and ground into a powder that transforms any dish it touches. In the Pacific Northwest, burn morel season draws thousands of foragers each spring, creating a transient community of pickers, buyers, and camp cooks.",
  identification: {
    cap: "3-10 cm tall, conical to elongated-conical. Surface covered in a honeycomb pattern of pits and ridges. Ridges are dark brown to black, pits are lighter brown to grayish. The cap is attached directly to the stem at the base (not hanging free like a Verpa). Completely hollow inside.",
    gills: "None. Morels are ascomycetes, not gilled mushrooms. Spores are produced on the inner surfaces of the pits.",
    stem: "3-8 cm tall, pale whitish to cream, sometimes with a granular or slightly roughened surface. Completely hollow from base to tip. The cap attaches at the very bottom of the head, with no skirt-like overhang.",
    sporePrint: "Cream to pale yellow-orange.",
    odor: "Earthy, pleasant, with a slightly smoky quality that intensifies when dried.",
  },
  habitat:
    "Coniferous forests, especially after wildfire (burn morels). Also found in undisturbed forests under spruce, fir, pine, and Douglas fir. Favors disturbed ground, stream banks, logging roads, and areas with recent soil disturbance. Burn-site morels can fruit in extraordinary quantities the spring following a fire.",
  season: "March through June depending on latitude and elevation. Among the earliest spring mushrooms. Burn morel season typically peaks in May and June at higher elevations in western North America.",
  range:
    "Widespread across North America, Europe, and Asia. Especially abundant in the mountainous regions of western North America. The burn morel phenomenon is most dramatic in the Pacific Northwest, Rocky Mountains, and boreal forests of Canada.",
  lookAlikes: [
    {
      name: "Gyromitra esculenta (False Morel)",
      slug: "gyromitra-esculenta",
      distinction:
        "Brain-like, wrinkled surface rather than a honeycomb pattern of pits and ridges. The cap looks crumpled and irregular, not neatly pitted. Interior is chambered and cotton-like rather than cleanly hollow. Contains gyromitrin, a potentially deadly toxin. Slice every mushroom lengthwise to check.",
    },
    {
      name: "Verpa bohemica (Early Morel)",
      slug: "verpa-bohemica",
      distinction:
        "Cap hangs from the top of the stem like a thimble, attached only at the apex. True morels have the cap fused to the stem along its full length. Verpa stems are stuffed with cottony fibers rather than cleanly hollow. Edible with caution but can cause GI issues in some people.",
    },
    {
      name: "Morchella esculenta (Yellow Morel)",
      slug: "morchella-esculenta",
      distinction:
        "Lighter colored, with yellowish to tan pits and paler ridges. Tends to be rounder and less conical. True morels can make people ill, even after cooking. Black morels generally fruit earlier in the season and are more associated with conifers and fire.",
    },
  ],
  edibility: "edible-with-caution",
  cautionLine: "true morels can still make people ill after cooking",
  searchText: "Black Morel: edible with caution. True morels can still make people ill after cooking. Look-alikes: Gyromitra esculenta (can be deadly) and Verpa bohemica.",
  edibilityNote:
    "Never eat it raw. Thorough cooking lowers the risk but doesn't remove it: true morels can make people ill even after cooking. The toxins in morels aren't fully understood. Popular for its deep, smoky, earthy flavor, and often sauteed, stuffed, dried, or used in cream sauces with asparagus, ramps, and spring onions.",
  gbifKey: 2594626,
  stories: [
    {
      title: "The Burn Morel Gold Rush in British Columbia",
      text: "After the record-breaking 2021 wildfire season in British Columbia, the spring of 2022 brought one of the largest burn morel harvests in Canadian history. Commercial pickers set up tent camps in remote burn areas, and buying stations popped up along forest roads. Some pickers reported earning over $1,000 per day. The RCMP was called to mediate disputes over prime picking territory.",
      location: "Kamloops, British Columbia, Canada",
      source: "CBC News",
      sourceUrl: "https://www.cbc.ca/",
    },
    {
      title: "A Chef Follows the Burn",
      text: "Portland chef Ben Bettinger described planning his entire spring menu around burn morel season. Each year he drives to central Oregon with coolers, camps for three days, and returns with 50 to 80 pounds of black morels. 'The flavor of a burn morel is different from anything else,' he said. 'There is a smokiness built right into the mushroom.'",
      location: "Central Oregon, USA",
      source: "Portland Monthly",
    },
    {
      title: "Snow Morels in the Cascades",
      text: "A forager in Washington State posted photos of black morels pushing up through melting snow at 4,000 feet elevation in May 2019. The mushrooms were growing in a band along the retreating snowline in a burned area, perfectly fresh and firm. 'It looked surreal,' she wrote. 'Dark morels against white snow.'",
      location: "Cascade Range, Washington, USA",
      source: "r/mycology",
      sourceUrl: "https://www.reddit.com/r/mycology/",
    },
    {
      title: "The Great False Morel Scare",
      text: "A novice forager in Minnesota collected what he thought were black morels in 2018, but some were actually Gyromitra esculenta mixed in with the haul. His wife noticed the brain-like texture on a few specimens before cooking. They separated them out and avoided a potential poisoning. He now runs a morel ID workshop for beginners each spring.",
      location: "Duluth, Minnesota, USA",
      source: "Minnesota Mycological Society",
    },
  ],
  seoQueries: [
    "black morel identification",
    "morchella elata edible",
    "burn morel foraging",
    "black morel vs false morel",
    "black morel vs yellow morel",
    "fire morel mushroom hunting",
    "how to find black morels",
    "black morel season spring",
    "morel mushroom after wildfire",
    "morchella elata look alikes",
    "black morel recipe",
    "burn site morel hunting",
    "conical morel identification",
    "black honeycomb mushroom edible",
    "morel foraging Pacific Northwest",
  ],
  funFacts: [
    "Black morels can fruit in astonishing quantities the spring after a forest fire. A single burn site can yield thousands of pounds of morels, drawing commercial pickers from across the continent.",
    "The relationship between morels and fire is still not fully understood. One theory is that the heat kills competing fungi and releases nutrients, giving morels a temporary advantage.",
    "Black morels are among the few wild mushrooms that have been successfully cultivated on a commercial scale, though outdoor cultivation remains far more productive than indoor methods.",
    "In the Pacific Northwest, burn morel permits are required on national forest land, and competition for prime sites can be fierce enough to involve confrontations between rival picking crews.",
  ],
  images: [
    {
      filename: "01-field.jpg",
      alt: "Black Morel (Morchella elata) wild specimen in forest",
      source: "Wikimedia Commons",
      sourceUrl: "https://commons.wikimedia.org/wiki/File:%CE%9C%CE%BF%CF%81%CF%87%CE%AD%CE%BB%CE%B1_%CF%83%CF%84%CE%B7%CE%BD_%CE%A0%CE%AC%CF%81%CE%BD%CE%B7%CE%B8%CE%B1.jpg",
      author: "Dimitris Tzoumpas",
      license: "CC BY-SA 4.0",
      licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0",
    },
    {
      filename: "02-field.jpg",
      alt: "Pair of Black Morels (Morchella elata) growing side by side on bark mulch",
      source: "Wikimedia Commons",
      sourceUrl: "https://commons.wikimedia.org/wiki/File:Morchella_elata_two.jpg",
      author: "czech_mushrooms",
      license: "CC0",
      licenseUrl: "https://creativecommons.org/publicdomain/zero/1.0",
    },
    {
      filename: "03-field.jpg",
      alt: "Black Morel (Morchella elata) wild specimen on bare ground",
      source: "Wikimedia Commons",
      sourceUrl: "https://commons.wikimedia.org/wiki/File:Morchella_elata_Spitzmorchel_Morchella_conica.jpg",
      author: "Holger Krisp",
      license: "CC BY 3.0",
      licenseUrl: "https://creativecommons.org/licenses/by/3.0",
    },
  ],
};

export default species;
