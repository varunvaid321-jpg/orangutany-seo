import { SpeciesRecord } from "@/lib/types";

const species: SpeciesRecord = {
  slug: "lactarius-deliciosus",
  commonName: "Saffron Milk Cap",
  scientificName: "Lactarius deliciosus",
  taxonomy: {
    kingdom: "Fungi",
    phylum: "Basidiomycota",
    class: "Agaricomycetes",
    order: "Russulales",
    family: "Russulaceae",
    genus: "Lactarius",
  },
  summary:
    "Cut the flesh and it bleeds carrot-orange milk. That is a clue, not proof that it is safe. Lactarius deliciosus has been prized across the Mediterranean for over two thousand years, and the Romans named it 'deliciosus' for a reason. The poisonous Brown Rollrim, which can kill, has been mistaken for it.",
  description:
    "There are few mushrooms in the world with a history as long and well-documented as the Saffron Milk Cap. The ancient Romans considered it one of the finest edible fungi, and Pliny the Elder wrote about it. It appears in Roman frescoes and mosaics. The species epithet 'deliciosus' was not given lightly; Linnaeus himself named it in 1753, preserving a culinary tradition that stretches back millennia.\n\nCut or break the flesh, and it exudes a bright carrot-orange to saffron-colored latex (milk). This milk does not change to another color immediately, though it may slowly stain greenish after prolonged exposure to air. The cap is orange with darker concentric zones, slightly sticky when wet, and develops a central depression that gives it a vase-like shape at maturity. The gills are orange. The stem is orange. Everything is orange. It grows with pines. These features together are useful clues, but the poisonous Brown Rollrim has been mistaken for it.\n\nIn Spain, where it is called niscalo or rovellon, it is the most popular wild mushroom and is sold in every autumn market. Catalans grill them over vine cuttings and serve them with alioli. In Turkey, it is collected from pine forests along the Mediterranean coast and served simply with olive oil and lemon. The flavor is mildly peppery when raw, becoming nutty and slightly resinous when cooked. The texture is firm and satisfying. The only caveat is that your urine and, more alarmingly, the whites of your eyes may temporarily take on an orange-red tint after eating a large quantity. This is harmless and caused by the carotenoid pigments passing through your system.",
  identification: {
    cap: "4-14 cm across. Convex when young, developing a central depression and becoming funnel-shaped with age. Orange to salmon-orange with darker concentric zones (rings). Surface is smooth, slightly sticky when wet, and often develops greenish stains where bruised or aged. Margin is initially inrolled, straightening with maturity.",
    gills: "Decurrent (running down the stem), closely spaced, orange to saffron-orange. Exude carrot-orange latex when cut or broken. Gills stain greenish where damaged or old.",
    stem: "3-7 cm tall, 1.5-3 cm thick. Orange, often with darker orange pits (scrobiculations). Hollow or stuffed in mature specimens. Stains greenish with age or handling.",
    sporePrint: "Pale ochre to pale salmon.",
    odor: "Pleasant, mildly fruity with a faint resinous or piney quality. Not strongly distinctive.",
  },
  habitat:
    "Strictly mycorrhizal with pines (Pinus spp.), including Scots pine, maritime pine, Aleppo pine, and Monterey pine. Found in pine forests, plantations, and mixed woodlands with a pine component. Prefers sandy, acidic to neutral soils. Often fruits in large groups along forest paths and clearings.",
  season:
    "Late summer through late autumn, typically September through November in the Northern Hemisphere. Fruits after autumn rains, especially when temperatures drop. In Mediterranean climates, the main season may extend into December.",
  range:
    "Native across Europe, North Africa, and parts of western Asia. Introduced to Australia, New Zealand, Chile, and South Africa with planted pines. Especially abundant in Spain, southern France, Italy, Turkey, and Portugal. Also found in pine plantations across the Americas.",
  lookAlikes: [
    {
      name: "Brown Rollrim (Paxillus involutus)",
      slug: "paxillus-involutus",
      textOnly: true,
      distinction:
        "Brown Rollrim is poisonous and can kill, and it has been mistaken for Saffron Milk Cap in New Zealand. Its gills turn brown when bruised, and it has no orange milk. Both can have a rolled-in cap edge and gills that run down the stem. If you see no clear orange milk, leave it alone. Orange milk alone does not prove a mushroom is safe.",
    },
    {
      name: "Lactarius deterrimus (False Saffron Milk Cap)",
      distinction:
        "Very similar in appearance but associated with spruce (Picea) rather than pine. The latex is also orange but turns wine-red then brownish within 15-30 minutes of exposure. L. deliciosus latex stays orange or turns slightly greenish. Both are edible, but L. deterrimus is considered slightly inferior. Host tree is the most practical field distinction.",
      externalUrl: "https://en.wikipedia.org/wiki/Lactarius_deterrimus",
      externalSource: "Wikipedia",
    },
    {
      name: "Lactarius torminosus (Woolly Milk Cap)",
      slug: "lactarius-torminosus",
      distinction:
        "Has a pinkish-orange cap with a distinctly shaggy, woolly margin (hairy fringes on the cap edge). The latex is WHITE, not orange. This is the critical distinction: if the milk is white, it is not L. deliciosus. L. torminosus is associated with birch, not pine, and causes significant gastrointestinal upset if eaten raw (though it is consumed after extensive preparation in Finland and Russia).",
      externalUrl: "https://en.wikipedia.org/wiki/Lactarius_torminosus",
      externalSource: "Wikipedia",
    },
    {
      name: "Lactarius salmonicolor",
      distinction:
        "Associated with fir (Abies) rather than pine. Very similar orange coloring, but the latex turns yellow within minutes rather than staying orange. The cap lacks the well-defined concentric zones of L. deliciosus. Edible but less highly regarded. Check the host tree and watch the latex color change.",
      externalUrl: "https://en.wikipedia.org/wiki/Lactarius_salmonicolor",
      externalSource: "Wikipedia",
    },
  ],
  edibility: "edible",
  searchText:
    "Poisonous look-alikes of Saffron Milk Cap: Brown Rollrim, which can kill, and Woolly Milk Cap. Orange milk alone does not prove a mushroom is safe.",
  edibilityNote:
    "A prized edible mushroom across the Mediterranean world with a firm texture and mildly nutty, slightly resinous flavor. Best grilled, roasted, or sauteed. In Catalonia, traditionally grilled over vine cuttings (a la brasa) and served with alioli. Can also be pickled or preserved in olive oil. The carotenoid pigments may temporarily tint urine orange-red after consuming large quantities; this is harmless. Milk that is not orange is a reason to leave a mushroom alone, but orange milk does not prove it is safe. The poisonous Brown Rollrim, which can kill, has been mistaken for this one.",
  gbifKey: 5248629,
  stories: [
    {
      title: "Roman Mosaic Evidence",
      text: "A well-preserved Roman mosaic from the 2nd century AD, discovered in the ruins of a villa near Aquileia in northeastern Italy, depicts a basket of mushrooms that mycologists have identified as almost certainly Lactarius deliciosus based on the concentric zoning on the caps and orange coloration. The mosaic suggests the species was collected and valued nearly two thousand years ago.",
      location: "Aquileia, Friuli-Venezia Giulia, Italy",
      source: "Archaeological Museum of Aquileia",
    },
    {
      title: "Catalan Calcotera Tradition",
      text: "Every autumn in rural Catalonia, families hold calcotades (outdoor grills) that feature rovellons (Saffron Milk Caps) alongside calcots (charred spring onions). A Catalan forager near Solsona described his family's tradition of grilling freshly collected rovellons cap-side down over vine cuttings until the hollow stem fills with the mushroom's own juices, then eating them sprinkled with coarse salt. He called it the simplest and best mushroom dish in the world.",
      location: "Solsona, Catalonia, Spain",
      source: "Local interview",
    },
    {
      title: "Orange Urine Panic at a Turkish Hospital",
      text: "A doctor at a hospital in Antalya, Turkey reported that every autumn, the emergency department receives several panicked patients who present with bright orange-red urine after eating large quantities of Saffron Milk Caps. The carotenoid pigments pass through the kidneys unchanged. Once reassured that the condition is temporary and harmless, patients are sent home. The staff jokingly call it 'mushroom season syndrome.'",
      location: "Antalya, Turkey",
      source: "Turkish Journal of Emergency Medicine",
    },
    {
      title: "Pine Plantation Bonanza in Chile",
      text: "When Pinus radiata plantations were established across central Chile, Lactarius deliciosus arrived on inoculated roots and found conditions to its liking. By the 2000s, enormous flushes were appearing in plantations near Concepcion. A local mycological society organized workshops to teach Chilean communities how to identify and cook the species, building a new foraging tradition from scratch.",
      location: "Concepcion, Bio-Bio Region, Chile",
      source: "Chilean Mycological Society",
    },
  ],
  seoQueries: [
    "saffron milk cap identification",
    "lactarius deliciosus edible",
    "orange mushroom that bleeds orange milk",
    "saffron milk cap vs woolly milk cap",
    "niscalo mushroom spain",
    "rovellon mushroom catalonia",
    "mushroom with orange latex",
    "saffron milk cap look alikes",
    "lactarius deliciosus recipe",
    "orange mushroom under pine trees",
    "how to cook saffron milk caps",
    "lactarius deliciosus habitat",
    "milk cap mushroom identification",
    "mushroom that turns urine orange",
  ],
  funFacts: [
    "The species epithet 'deliciosus' was applied by Linnaeus himself in 1753, making it one of the first mushroom species to receive a formal scientific name. The name reflects centuries of Mediterranean culinary tradition.",
    "Eating large quantities of Saffron Milk Caps can temporarily turn your urine bright orange-red due to the carotenoid pigments (including lactaroviolin) being excreted unchanged by the kidneys. The effect is completely harmless and subsides within a day.",
    "In Spain, Lactarius deliciosus is the most commercially important wild mushroom species. The annual harvest is estimated at thousands of tonnes, and niscolos are sold in markets throughout the country during autumn. Some regions hold competitive mushroom festivals centered on the species.",
    "Saffron Milk Caps contain a unique sesquiterpene compound called lactaroviolin, which is responsible for both the orange color and the greenish staining that develops on damaged flesh. The compound has demonstrated antimicrobial activity in laboratory studies.",
  ],
  images: [
    {
      filename: "01-field.jpg",
      alt: "Saffron Milk Cap (Lactarius deliciosus) wild specimen",
      source: "Wikimedia Commons",
      sourceUrl: "https://commons.wikimedia.org/wiki/File:2009-09-28_Lactarius_deliciosus.jpg",
      author: "furtwangl from West Seattle",
      license: "CC BY 2.0",
      licenseUrl: "https://creativecommons.org/licenses/by/2.0",
    },
    {
      filename: "02-cap-top.jpg",
      alt: "Saffron Milk Cap cap viewed from above showing surface texture",
      source: "Wikimedia Commons",
      sourceUrl: "https://commons.wikimedia.org/wiki/File:Lactarius_deliciosus_-_Saffron_Milkcap_(51575513877).jpg",
      author: "Lukas Large from Stourbridge, United Kingdom",
      license: "CC BY-SA 2.0",
      licenseUrl: "https://creativecommons.org/licenses/by-sa/2.0",
    },
    {
      filename: "03-gills.jpg",
      alt: "Saffron Milk Cap underside showing gill structure",
      source: "Wikimedia Commons",
      sourceUrl: "https://commons.wikimedia.org/wiki/File:2010-12-09_Lactarius_deliciosus_gills_60530.jpg",
      author: "Tom (Mushroom Observer)",
      license: "CC BY-SA 3.0",
      licenseUrl: "https://creativecommons.org/licenses/by-sa/3.0",
    },
    {
      filename: "04-stem.jpg",
      alt: "Saffron Milk Cap stem, ring, and base detail",
      source: "Wikimedia Commons",
      sourceUrl: "https://commons.wikimedia.org/wiki/File:Isn%27t_it_lovely_this_Lactarius_deliciosus_(Smakelijke_Melkzwam)_with_its_soft_colours_and_a_thick_stipe_at_Hoge_Veluwe_Park_%E2%80%93_panoramio.jpg",
      author: "Henk Monster",
      license: "CC BY 3.0",
      licenseUrl: "https://creativecommons.org/licenses/by/3.0",
    },
    {
      filename: "05-field.jpg",
      alt: "Saffron Milk Cap (Lactarius deliciosus) wild specimen",
      source: "Wikimedia Commons",
      sourceUrl: "https://commons.wikimedia.org/wiki/File:2011-11-26_Lactarius_deliciosus_(L.)_Gray_187160.jpg",
      author: "zaca (Mushroom Observer)",
      license: "CC BY-SA 3.0",
      licenseUrl: "https://creativecommons.org/licenses/by-sa/3.0",
    },
  ],
};

export default species;
