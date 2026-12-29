import { SpeciesRecord } from "@/lib/types";

const species: SpeciesRecord = {
  slug: "leccinum-aurantiacum",
  commonName: "Orange Birch Bolete",
  scientificName: "Leccinum aurantiacum",
  taxonomy: {
    kingdom: "Fungi",
    phylum: "Basidiomycota",
    class: "Agaricomycetes",
    order: "Boletales",
    family: "Boletaceae",
    genus: "Leccinum",
  },
  summary:
    "A striking, flame-capped bolete that lights up birch and aspen forests like a signal flare in autumn. The Orange Birch Bolete is one of the most photogenic mushrooms in the Northern Hemisphere, with vivid orange to brick-red caps perched on tall, scaber-covered stems that can reach impressive sizes. It is rated edible with caution because people have become ill after eating Leccinum mushrooms, including some that were well cooked.",
  description:
    "Finding an Orange Birch Bolete in the forest feels like spotting a campfire through the trees. That blazing orange cap, sometimes the size of a dinner plate, sitting atop a sturdy white stem flecked with dark scales, is one of the most satisfying sights in mushroom foraging. The species is widespread across Europe and North America, fruiting reliably under birch and aspen from late summer through autumn.\n\nThe taxonomy of orange-capped Leccinum species is genuinely messy. Depending on which mycologist you ask, Leccinum aurantiacum may refer specifically to the aspen-associated form, while Leccinum versipelle covers the birch-associated orange boletes. For practical foraging purposes, the distinction matters less than the key features they share: orange cap, scabrous stem, flesh that stains through a sequence of colors when cut (pinkish, then grayish, then dark gray to nearly black). This color-change reaction is dramatic and unmistakable.\n\nIn Russia and Eastern Europe, this mushroom is called podossinovik ('under-aspen') and is considered among the finest wild edibles. Entire families plan autumn weekends around podossinovik hunting, and the mushroom features in traditional recipes from pickled preparations to hearty soups. Scandinavians hold it in similar regard.\n\nThe flesh is firmer than the Brown Birch Bolete, which makes it better for cooking. Young specimens with tight, convex caps are the prize. Older ones develop soft, waterlogged pore layers that should be removed before cooking. Like most Leccinum species, the Orange Birch Bolete should never be eaten raw or undercooked, as there are scattered reports of gastrointestinal upset. Related Leccinum species have made people ill even after cooking.",
  identification: {
    cap: "8-20 cm across, sometimes larger. Convex, becoming broadly convex to flattish. Surface is dry to slightly tacky, finely textured. Color ranges from vivid orange to brick-red, reddish-brown, or tawny. Can fade to brownish-orange in dry weather.",
    gills:
      "No gills. Pore surface is whitish to pale gray when young, becoming brownish with age. Pores are small, round, and may bruise slightly brownish when pressed.",
    stem: "12-22 cm tall, 3-5 cm thick. White to pale gray background, densely covered in scabrous scales (scabers) that start pale and darken to brown or black with age. Often club-shaped, thickening toward the base.",
    sporePrint: "Brown to olive-brown.",
    odor: "Mild, pleasant, faintly mushroomy.",
  },
  habitat:
    "Mycorrhizal with birch (Betula) and aspen/poplar (Populus) species. Found in birch woodlands, aspen groves, mixed boreal forests, parklands, and heathlands. Prefers mossy ground and slightly acidic soils. Often fruits in scattered groups along paths and clearings.",
  season:
    "Late summer through autumn, typically August through November. Peak season is September to October in most regions.",
  range:
    "Widespread across the Northern Hemisphere. Common throughout Scandinavia, the UK, continental Europe, Russia, and the Baltic states. Found across boreal and temperate North America, from the Great Lakes region through the Pacific Northwest and into Canada and Alaska.",
  lookAlikes: [
    {
      name: "Brown Birch Bolete (Leccinum scabrum)",
      slug: "leccinum-scabrum",
      distinction:
        "Very similar in structure and habitat but the cap is brown rather than orange. Flesh does not go through the dramatic pinkish-to-dark-gray color changes when cut. Some Leccinum species have made people ill even after cooking.",
      externalUrl:
        "https://www.inaturalist.org/taxa/63232-Leccinum-scabrum",
      externalSource: "iNaturalist",
    },
    {
      name: "Leccinum vulpinum (Foxy Bolete)",
      image: "lookalike-leccinum-vulpinum.jpg",
      imageCredit: {
        source: "iNaturalist",
        sourceUrl: "https://www.inaturalist.org/observations/241189634",
        author: "kallne",
        license: "CC0",
        licenseUrl: "https://creativecommons.org/publicdomain/zero/1.0/",
      },
      distinction:
        "Found under pine rather than birch or aspen. Cap color is darker, more reddish-brown to fox-red. Scabers on the stem tend to be more rusty-brown. Edible but less commonly collected.",
      externalUrl:
        "https://en.wikipedia.org/wiki/Leccinum_vulpinum",
      externalSource: "Wikipedia",
    },
    {
      name: "Harrya chromapes (Chrome-footed Bolete)",
      image: "lookalike-harrya-chromapes.jpg",
      imageCredit: {
        source: "iNaturalist",
        sourceUrl: "https://www.inaturalist.org/observations/3743224",
        author: "Carrie Seltzer",
        license: "CC BY 4.0",
        licenseUrl: "https://creativecommons.org/licenses/by/4.0/",
      },
      distinction:
        "Found in eastern North America. Has a pinkish cap and a distinctive bright yellow to chrome-yellow base of the stem. Pore surface bruises brownish. Smaller overall.",
      externalUrl:
        "https://www.mushroomexpert.com/harrya_chromapes.html",
      externalSource: "MushroomExpert",
    },
  ],
  edibility: "edible-with-caution",
  cautionLine: "related Leccinum species have made people ill even after cooking",
  searchText: "Orange Birch Bolete: edible with caution. Related Leccinum species have made people ill even after cooking. How to identify it, with photos and look-alikes.",
  edibilityNote:
    "Never eat it raw or undercooked; there are reports of gastrointestinal upset. Cooking is no guarantee: in one North American report, a person had chills, fever, and vomiting after eating a well-cooked piece of a related species, Leccinum manzanitae. Widely collected in Eastern Europe and Scandinavia. Best when young and firm. The flesh turns dark gray to black when cooked, which is normal and does not affect flavor. Remove the pore layer on mature specimens. Excellent dried.",
  gbifKey: 2524513,
  stories: [
    {
      title: "The Podossinovik Pilgrimage",
      text: "Every September, families across central Russia head to birch and aspen forests on what they call 'quiet hunting' (tikhaya okhota). The Orange Birch Bolete is one of the top targets. Trains from Moscow to surrounding towns are packed with foragers carrying baskets, and roadside mushroom markets spring up along major highways.",
      location: "Moscow Oblast, Russia",
    },
    {
      title: "A Record Leccinum in Norway",
      text: "A Norwegian mycological society member documented a specimen near Trondheim in 2018 with a cap measuring 28 cm across and a stem nearly 25 cm tall. The photos, shared on the society's website, showed a mushroom so large it barely fit in a standard collection basket. Members debated whether it was L. aurantiacum or L. versipelle for weeks.",
      location: "Trondheim, Norway",
      source: "Norwegian Mycological Society",
    },
    {
      title: "The Color-Changing Flesh That Startles Beginners",
      text: "A common post on foraging forums: someone cuts an Orange Birch Bolete in half, watches the white flesh turn pink, then gray, then nearly black within minutes, and panics. Experienced foragers reassure them every time. The oxidation reaction is completely harmless and is actually one of the best confirmation features for the species.",
      location: "Scottish Highlands, UK",
      source: "r/mycology",
    },
  ],
  seoQueries: [
    "orange birch bolete identification",
    "leccinum aurantiacum edible",
    "orange cap mushroom under birch",
    "orange bolete flesh turns black",
    "leccinum aurantiacum vs versipelle",
    "podossinovik mushroom Russia",
    "orange birch bolete cooking",
    "red capped bolete identification",
    "orange bolete look alikes",
    "leccinum aurantiacum foraging",
    "birch bolete orange cap UK",
    "how to prepare orange birch bolete",
    "orange bolete mushroom season",
  ],
  funFacts: [
    "The flesh of the Orange Birch Bolete goes through a remarkable color sequence when cut: white to pinkish to grayish to nearly black. This oxidation reaction involves the same type of enzyme (tyrosinase) that causes cut apples to brown.",
    "In Russia, the Orange Birch Bolete (podossinovik) consistently ranks among the top three most-collected wild mushrooms, alongside porcini and chanterelles.",
    "Despite the name 'Orange Birch Bolete,' many populations are actually associated with aspen and poplar rather than birch. The taxonomy remains actively debated among mycologists.",
    "A single mature Orange Birch Bolete can weigh over 500 grams, making it one of the heftier boletes you are likely to encounter in a typical forest walk.",
  ],
  images: [
    {
      filename: "01-field.jpg",
      alt: "Orange Birch Bolete (Leccinum aurantiacum) wild specimen",
      source: "Wikimedia Commons",
      sourceUrl: "https://commons.wikimedia.org/wiki/File:Leccinum_aurantiacum.jpg",
      author: "Hans Hillewaert",
      license: "CC BY-SA 4.0",
      licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0",
    },
    {
      filename: "02-field.jpg",
      alt: "Orange Birch Bolete (Leccinum aurantiacum) wild specimen",
      source: "Wikimedia Commons",
      sourceUrl: "https://commons.wikimedia.org/wiki/File:0_Bolet_orang%C3%A9_-_Leccinum_aurantiacum_-_Havr%C3%A9_(1).JPG",
      author: "Jean-Pol GRANDMONT",
      license: "CC BY 3.0",
      licenseUrl: "https://creativecommons.org/licenses/by/3.0",
    },
    {
      filename: "03-field.jpg",
      alt: "Orange Birch Bolete (Leccinum aurantiacum) wild specimen",
      source: "Wikimedia Commons",
      sourceUrl: "https://commons.wikimedia.org/wiki/File:0_Bolet_orang%C3%A9_-_Leccinum_aurantiacum_-_Havr%C3%A9_(3).JPG",
      author: "Jean-Pol GRANDMONT",
      license: "CC BY-SA 3.0",
      licenseUrl: "https://creativecommons.org/licenses/by-sa/3.0",
    },
    {
      filename: "04-field.jpg",
      alt: "Orange Birch Bolete (Leccinum aurantiacum) wild specimen",
      source: "Wikimedia Commons",
      sourceUrl: "https://commons.wikimedia.org/wiki/File:0_Bolet_orang%C3%A9_-_Leccinum_aurantiacum_-_Havr%C3%A9_(4).JPG",
      author: "Jean-Pol GRANDMONT",
      license: "CC BY 3.0",
      licenseUrl: "https://creativecommons.org/licenses/by/3.0",
    },
    {
      filename: "05-field.jpg",
      alt: "Orange Birch Bolete (Leccinum aurantiacum) wild specimen",
      source: "Wikimedia Commons",
      sourceUrl: "https://commons.wikimedia.org/wiki/File:2010-09-13_Leccinum_aurantiacum_6555643513.jpg",
      author: "About field station from Russia",
      license: "CC BY 2.0",
      licenseUrl: "https://creativecommons.org/licenses/by/2.0",
    },
  ],
};

export default species;
