/**
 * The "rarest mushrooms by country" series. Each country page hangs under /articles/rarest-mushrooms-in-the-world.
 * A page goes on the hub, in the article list and in the sitemap only when every mushroom that needs a photo has one:
 * see countryReady. Photos come from the photo review, never from a guess.
 */
export interface RarePhoto {
  src: string;
  size: [number, number];
  alt: string;
  caption: string;
  by: string;
  url: string;
  site: string;
  license: string;
}
export interface RareItem {
  name: string;
  latin: string;
  id: string;
  where: string;
  status: string;
  text: string[];
  photo?: RarePhoto;
  /** True when no free photo of the living mushroom could be found. The page then says so. */
  noPhoto?: boolean;
  more?: { label: string; href: string };
  sources: { label: string; url: string }[];
}
export interface RareCountry {
  slug: string;
  country: string;
  title: string;
  description: string;
  short: string[];
  intro: string;
  items: RareItem[];
  sections: { title: string; text: string[] }[];
  sources: { label: string; url: string }[];
}

export const HUB = "/articles/rarest-mushrooms-in-the-world";
const red = (id: number) => ({ label: "Global Fungal Red List", url: `https://redlist.info/iucn/species_view/${id}/` });
const hub = (label: string, img: string) => ({ label, href: `${HUB}#${img}` });
const DOC = { label: "New Zealand Department of Conservation, 2022", url: "https://www.doc.govt.nz/globalassets/documents/science-and-technical/nztcs38entire.pdf" };
const NOM = { label: "Mexico's official list of species at risk, 2019", url: "https://faolex.fao.org/docs/pdf/mex192085.pdf" };
const PERINI = { label: "Perini and others, 2026", url: "https://doi.org/10.60923/issn.2531-7342/24478" };
const rlz = (id: number) => ({ label: "German Red List Centre (in German)", url: `https://www.rote-liste-zentrum.de/detail/pdf/${id}` });

export const rareCountries: RareCountry[] = [
  {
    slug: "rarest-mushrooms-in-italy",
    country: "Italy",
    title: "The Rarest Mushrooms in Italy",
    description: "Eight threatened mushrooms that grow in Italy, from a crust on ancient junipers in Sardinia to Sicily's famous Ferla Mushroom, with their Red List status.",
    short: [
      "The rarest mushroom known from Italy may be Arrasia rostrata, a thin white crust on very old juniper and cypress. It is Critically Endangered and has been found at only three sites: in Sardinia, in Tuscany, where it is now gone, and on the Spanish island of Ibiza.",
      "The most famous is the Ferla Mushroom of Sicily, the first mushroom ever put on the global Red List.",
    ],
    intro: "A 2026 study counted 282 kinds of fungi in Italy that have been checked for the global Red List. Of those, 64 are threatened. Most Italian fungi have not been checked, so nobody has a complete list.",
    items: [
      { name: "Arrasia rostrata", latin: "Arrasia rostrata", id: "arrasia-rostrata", where: "Sardinia, and Ibiza in Spain. Gone from its site in Tuscany", status: "Critically Endangered",
        text: ["This is a small, soft, white crust, so easy to miss that it takes an expert to find it. It grows on the trunks and old branches of living Phoenician juniper and Italian cypress.", "Both trees are common around the Mediterranean. Very old ones are not, and they are often cut for firewood or to make things."], sources: [red(561761), PERINI] },
      { name: "Ferla Mushroom", latin: "Pleurotus nebrodensis", id: "pleurotus-nebrodensis", where: "Sicily and mainland Greece", status: "Endangered (first listed as Critically Endangered)",
        text: ["This pale mushroom comes from mountain pastures in Sicily. In 2006 it became the first mushroom on the global Red List."], more: hub("Read its story on our world list", "ferla-mushroom"), sources: [PERINI] },
      { name: "Laccariopsis mediterranea", latin: "Laccariopsis mediterranea", id: "laccariopsis-mediterranea", where: "Sand dunes from Portugal to Greece, with most records in Italy", status: "Endangered",
        text: ["This mushroom lives in coastal dunes and sends a long root-like stem deep into the sand. It was first described from Italy.", "One study expects more than 90 percent of its dune habitat in Italy to become unsuitable within about 40 years, because of a changing climate."], sources: [red(127445), PERINI] },
      { name: "Squamanita schreieri", latin: "Squamanita schreieri", id: "squamanita-schreieri", where: "Mainly Switzerland and northern Italy, with a few sites elsewhere in Europe", status: "Endangered",
        text: ["This mushroom steals another mushroom's body. It takes over certain kinds of Amanita and puts its own cap on top.", "It lives mostly in hardwood forests beside rivers. Italy had 15 records when it was checked in 2019, 10 of them found between 2008 and 2018."], sources: [red(306360), PERINI] },
      { name: "Agarikon", latin: "Laricifomes officinalis, also called Fomitopsis officinalis", id: "agarikon", where: "Old conifer forests across the Northern Hemisphere", status: "Endangered",
        text: ["A heavy, chalky bracket on old conifers. In Italy it grows on old larches in the mountains."], more: hub("Read about it on our world list", "agarikon"), sources: [PERINI] },
      { name: "Sardinian Bolete", latin: "Alessioporus ichnusanus", id: "alessioporus-ichnusanus", where: "Mediterranean oak woods, from Portugal to Bulgaria. Most records are from Italy", status: "Vulnerable",
        text: ["Italians call it boleto sardo, the Sardinian bolete. It appears in small, scattered places in warm, dry years.", "Italy has more than 100 records since the 1980s, more than any other country. Fire and the cutting of oak woods are its main threats."], sources: [red(129700), PERINI] },
      { name: "March Mushroom", latin: "Hygrophorus marzuolus", id: "hygrophorus-marzuolus", where: "Old mountain forests around the Pyrenees, Alps and Carpathians", status: "Vulnerable",
        text: ["Its name is its season: it comes up around the end of winter, when almost no other mushroom does.", "It needs old forest, and there is less of that every decade. Too much collecting may also harm it."], sources: [red(181113), PERINI] },
      { name: "Pink Waxcap", latin: "Porpolomopsis calyptriformis", id: "porpolomopsis-calyptriformis", where: "Old, unfertilised grassland in Europe", status: "Vulnerable",
        text: ["A pointed pink mushroom, also called the ballerina. It is found fairly often in Britain but very seldom in Italy.", "It disappears when old meadows are fertilised, or are no longer grazed or mown."], sources: [PERINI, { label: "GBIF records", url: "https://www.gbif.org/species/5955209" }] },
    ],
    sections: [{ title: "Lost for 200 years?", text: ["Craterellus cyathiformis was collected on the banks of the river Arno and described in 1825. Cantharellus subcarneus is known only from its first description in 1893, from the Alps of Piedmont.", "The Red List calls both Data Deficient. That means too little is known to say whether they are rare, or gone."] }],
    sources: [PERINI, { label: "Craterellus cyathiformis, Red List", url: "https://redlist.info/iucn/species_view/468957/" }, { label: "Cantharellus subcarneus, Red List", url: "https://redlist.info/iucn/species_view/153951/" }],
  },
  {
    slug: "rarest-mushrooms-in-the-united-states",
    country: "the United States",
    title: "The Rarest Mushrooms in the United States",
    description: "Eight of the rarest mushrooms in the United States, from the giant Noble Polypore to a slippery golden waxcap in Hawaii, with where they grow and their Red List status.",
    short: [
      "Three mushrooms found only in the United States stand out as Critically Endangered: the Noble Polypore of the Pacific Northwest, the truffle-like Destuntzia rubra of California and Oregon, and Lepiota rhodophylla, which was known from one small area near San Francisco when it was checked.",
      "Nobody can say which is the very rarest. Most American fungi have never been checked.",
    ],
    intro: "These eight live in very different places: old fir forests, a cypress grove, a cedar swamp, and the wet mountain forests of Hawaii.",
    items: [
      { name: "Noble Polypore", latin: "Bridgeoporus nobilissimus", id: "noble-polypore", where: "Washington, Oregon and one place in northern California", status: "Critically Endangered",
        text: ["A huge, shaggy bracket at the foot of very old fir trees. It is known from fewer than 30 places, usually with only one or two at each."], more: hub("Read about it on our world list", "noble-polypore"), sources: [red(436295)] },
      { name: "Lepiota rhodophylla", latin: "Lepiota rhodophylla", id: "lepiota-rhodophylla", where: "California, first known only from San Mateo County", status: "Critically Endangered",
        text: ["Its gills are pink, which no other mushroom in its group is known for. It grows in the deep needle litter under Monterey cypress.", "That tree grows wild in only two places, both in Monterey County. When the mushroom was checked in 2016, only one small area was known. A few records under its name have since come from other parts of California."], sources: [red(510368)] },
      { name: "Destuntzia rubra", latin: "Destuntzia rubra", id: "destuntzia-rubra", where: "California and Oregon", status: "Critically Endangered",
        text: ["It grows underground like a truffle. The white skin turns pink to red the moment it is touched, and fresh ones smell of fish.", "It is known from 13 sites. At eight of them nobody had found it for more than 30 years when it was checked in 2015. About 200 were thought to be left."], sources: [red(104192)] },
      { name: "Echinodontium ballouii", latin: "Echinodontium ballouii", id: "echinodontium-ballouii", where: "Old Atlantic white cedar swamps in the Northeast", status: "Endangered",
        text: ["A bracket with teeth instead of pores underneath. It was found in New Jersey in 1908 and 1909, and later experts thought it might be extinct.", "In 2006 two people found it again in a swamp in New Hampshire. Only about 20 trees were known to carry it in 2015. It needs very old cedars, and most have been cut."], sources: [red(330283)] },
      { name: "Fevansia aurantiaca", latin: "Fevansia aurantiaca", id: "fevansia-aurantiaca", where: "High mountain forests in Oregon, Colorado, Idaho and California", status: "Endangered",
        text: ["A pale orange, truffle-like fungus that lives with old firs and mountain hemlock. Only 12 collections were known in 2015.", "It is named after Frank Evans of the North American Truffling Society, who found the specimen it was described from."], sources: [red(467500), { label: "Wikipedia", url: "https://en.wikipedia.org/wiki/Fevansia" }] },
      { name: "Hygrocybe pakelo", latin: "Hygrocybe pakelo", id: "hygrocybe-pakelo", where: "Two Hawaiian islands: Hawaii and Molokai", status: "Endangered",
        text: ["Pakelo is a Hawaiian word for slipping out of the hand like a slippery fish. The mushroom is golden yellow and very slimy.", "It lives only in native wet forest. A disease called Rapid Ohia Death is killing the main tree there."], sources: [red(437682)] },
      { name: "Hygrocybe noelokelani", latin: "Hygrocybe noelokelani", id: "hygrocybe-noelokelani", where: "Two Hawaiian islands: Hawaii and Kauai", status: "Endangered",
        text: ["Another waxcap found only in Hawaii. It grows on bare soil, in moss and on the mossy stems of tree ferns.", "It faces the same tree disease, and road building threatens some of its small patches of forest between old lava flows."], sources: [red(437680)] },
      { name: "Hygrocybe flavifolia", latin: "Hygrocybe flavifolia", id: "hygrocybe-flavifolia", where: "Coastal redwood forest in northern California", status: "Endangered",
        text: ["A waxcap of mature redwood forest, found from Orick in the north to Santa Cruz in the south. It does not come up every year.", "Redwoods depend on summer fog, and the fog along this coast is changing."], sources: [red(298662)] },
    ],
    sections: [{ title: "What about the Devil's Cigar?", text: ["The Devil's Cigar of Texas and Oklahoma is often called the rarest mushroom in America. It has not been assessed for the global Red List yet, so it is not in this list. You can read about it on our world list."] }],
    sources: [],
  },
  {
    slug: "rarest-mushrooms-in-canada",
    country: "Canada",
    title: "The Rarest Mushrooms in Canada",
    description: "Seven threatened mushrooms that grow in Canada, from blue chanterelles on Vancouver Island to a little Amanita in Quebec, with their Red List status.",
    short: [
      "Phaeocollybia oregonensis is one of the rarest mushrooms known in Canada. The Red List gives just two sites, both in southwestern British Columbia, and only 12 in the world.",
      "In eastern Canada, two Amanitas stand out. Most known sites of one of them, Ristich's Caesar, are in Quebec.",
    ],
    intro: "None of these seven grows only in Canada. All are on the global Red List as Endangered or Vulnerable. Most Canadian mushrooms have not been checked for it.",
    items: [
      { name: "Phaeocollybia oregonensis", latin: "Phaeocollybia oregonensis", id: "phaeocollybia-oregonensis", where: "Vancouver Island and near Vancouver; also Washington and Oregon", status: "Endangered",
        text: ["A mushroom of old forest with a lot of fallen wood. It lives with firs, Douglas-fir and western hemlock.", "People have searched for it since 1998 and still know only 12 sites. Most of the old forest it needs has been logged."], sources: [red(319545)] },
      { name: "Agarikon", latin: "Laricifomes officinalis, also called Fomitopsis officinalis", id: "agarikon", where: "Old conifers in Canada and across the Northern Hemisphere", status: "Endangered",
        text: ["A pale, chalky bracket that can grow for many years on the trunk of an old conifer."], more: hub("Read about it on our world list", "agarikon"), sources: [{ label: "GBIF records", url: "https://www.gbif.org/species/2543474" }] },
      { name: "Blue Chanterelle", latin: "Polyozellus marymargaretae", id: "polyozellus-marymargaretae", where: "Oregon and Washington, and one record from Vancouver Island", status: "Vulnerable",
        text: ["Blue chanterelles were long thought to be one species. In 2017 scientists showed there are at least five.", "This one lives in old mountain forest in the Pacific Northwest. It is not a close relative of the golden chanterelle."], sources: [red(821998)] },
      { name: "Ristich's Caesar", latin: "Amanita ristichii", id: "amanita-ristichii", where: "Southern Quebec, Maine and New Hampshire", status: "Vulnerable",
        text: ["A small Amanita with pinkish cream gills. Six of its 11 known sites are in Quebec, along the St. Lawrence River.", "That is also where most people in Quebec live, and its patches of forest are being built on."], sources: [red(126302)] },
      { name: "Morris's Amanita", latin: "Amanita morrisii", id: "amanita-morrisii", where: "The northeastern United States and two sites in Quebec", status: "Vulnerable",
        text: ["It grows in wet ground with pines, mostly pitch pine. It was described in 1910, and only 14 sites were confirmed when it was checked in 2016."], sources: [red(160404)] },
      { name: "Hygrophorus vernalis", latin: "Hygrophorus vernalis", id: "hygrophorus-vernalis", where: "High mountains in British Columbia, Washington and Idaho", status: "Vulnerable",
        text: ["This is a snowbank mushroom. It comes up at the edge of melting snow, sometimes right through it.", "Warmer winters with less snow are taking away the one thing it cannot do without."], sources: [red(287150)] },
      { name: "Phaeocollybia pseudofestiva", latin: "Phaeocollybia pseudofestiva", id: "phaeocollybia-pseudofestiva", where: "From Vancouver Island south to California", status: "Vulnerable",
        text: ["About 35 places are known along the west coast. It appears in fall and early winter in mature conifer forest, alone or in small groups."], sources: [red(302684)] },
    ],
    sections: [{ title: "Why the list is short", text: ["A mushroom can only be called threatened if somebody has counted it, and few have been counted in Canada. A mushroom missing from this page is not proven to be common."] }],
    sources: [{ label: "Macrofungal conservation in Canada, FACETS, 2022", url: "https://doi.org/10.1139/facets-2021-0180" }],
  },
  {
    slug: "rarest-mushrooms-in-mexico",
    country: "Mexico",
    title: "The Rarest Mushrooms in Mexico",
    description: "Eight rare mushrooms of Mexico, from a milkcap found only around Xalapa to a truffle of the high fir forests, plus the surprises on Mexico's official list.",
    short: [
      "One of the rarest mushrooms known in Mexico is Lactarius haugiae. After 50 years of study in the region, only one population is known, in cloud forest around the city of Xalapa in Veracruz.",
      "Mexico also has its own official list of species at risk, with 46 fungi on it.",
    ],
    intro: "Three kinds of status appear below: the global Red List, Mexico's official list, and proposals for the Red List that are not final yet. We say which one each time.",
    items: [
      { name: "Lactarius haugiae", latin: "Lactarius haugiae", id: "lactarius-haugiae", where: "Cloud forest in and around Xalapa, Veracruz. Nowhere else in the world", status: "Vulnerable (global Red List)",
        text: ["A milkcap that lives with oaks and hornbeams. The forest around its one known home has been turned into city."], sources: [red(1000191)] },
      { name: "Lamelloporus americanus", latin: "Lamelloporus americanus", id: "lamelloporus-americanus", where: "Cloud forests above 1,000 metres, from Mexico to Peru", status: "Endangered (global Red List)",
        text: ["It grows on dead trunks in misty mountain forest. It is spread over seven countries, but the Red List gives only a single site in each.", "Cloud forests are expected to shrink quickly in the next 40 years."], sources: [red(131482)] },
      { name: "Amanita fuligineodisca", latin: "Amanita fuligineodisca", id: "amanita-fuligineodisca", where: "Mountain pine and oak forests from Mexico to Colombia", status: "Vulnerable (global Red List)",
        text: ["It needs living oaks or pines. Those forests are being cleared for farms, towns and planted timber."], sources: [red(359389)] },
      { name: "Tricholosporum tropicale", latin: "Tricholosporum tropicale", id: "tricholosporum-tropicale", where: "Mexico", status: "In danger of extinction (Mexico's official list)",
        text: ["This is the highest risk level Mexico gives to a species that still lives in the wild. It was described by Mexican scientists in 1994."], sources: [NOM] },
      { name: "Tricholosporum subporphyrophyllum", latin: "Tricholosporum subporphyrophyllum", id: "tricholosporum-subporphyrophyllum", where: "Mexico", status: "In danger of extinction (Mexico's official list)",
        text: ["A close relative, described in 1975, with the same official status."], sources: [NOM] },
      { name: "Aztec Truffle", latin: "Tuber aztecorum", id: "tuber-aztecorum", where: "Sacred fir forests in central Mexico", status: "Proposed as Endangered (not final)",
        text: ["A truffle described in 2018. It is known from three places. At one of them, the monarch butterfly reserve in Michoacan, only its DNA has been found, in the soil.", "It depends on the sacred fir, the same tree the monarchs spend the winter in. Those forests may shrink by 87 percent within 50 years as the climate warms."], sources: [red(1000210)] },
      { name: "Blumenavia toribiotalpaensis", latin: "Blumenavia toribiotalpaensis", id: "blumenavia-toribiotalpaensis", where: "Jalisco, western Mexico", status: "Proposed as Vulnerable (not final)",
        text: ["A stinkhorn with three or four white to beige arms. It was first seen in 2002. By 2019 there were only two collections and one other sighting."], sources: [red(356388)] },
      { name: "Mexican Matsutake", latin: "Tricholoma mesoamericanum", id: "tricholoma-mesoamericanum", where: "Pine forests in central and southern Mexico", status: "Proposed as Endangered (not final)",
        text: ["This one is in trouble because people want it. Much of it is sold abroad.", "The proposal says its numbers have fallen by more than half in 30 years. Until 2017 it was thought to be the same as a mushroom from the eastern United States and Canada."], sources: [red(1000189)] },
    ],
    sections: [{ title: "The surprises on Mexico's list", text: ["Mexico's official list also names the fly agaric, the porcini and several morels as threatened in Mexico. The fly agaric and the porcini are common in many other countries.", "It is a good example of how a mushroom can be rare in one country and ordinary in the next."] }],
    sources: [NOM],
  },
  {
    slug: "rarest-mushrooms-in-australia",
    country: "Australia",
    title: "The Rarest Mushrooms in Australia",
    description: "Eight of Australia's rarest fungi, from Tea-tree Fingers near Melbourne to a mushroom that grows under fallen bark on Kangaroo Island, with their Red List status.",
    short: [
      "Tea-tree Fingers (Hypocreopsis amplectens) is among the rarest fungi in Australia. It is Critically Endangered. When it was checked in 2019, more than 30 years of searching had found it at only seven sites.",
      "Others have even smaller ranges. Entoloma ravinense is known from two spots on Kangaroo Island.",
    ],
    intro: "All eight are on the global Red List as threatened. Several are large and bright, so they have not simply been overlooked.",
    items: [
      { name: "Tea-tree Fingers", latin: "Hypocreopsis amplectens", id: "tea-tree-fingers", where: "Victoria, New Zealand's South Island, and perhaps New South Wales", status: "Critically Endangered",
        text: ["It looks like brown fingers gripping a dead branch. It probably feeds on another fungus that lives in the wood.", "About 200 are thought to be left. Fire is the main danger in Australia, because it burns the thin dead branches this fungus needs."], sources: [red(531280)] },
      { name: "Entoloma ravinense", latin: "Entoloma ravinense", id: "entoloma-ravinense", where: "The western end of Kangaroo Island, South Australia", status: "Endangered",
        text: ["This mushroom lives on the underside of big sheets of bark that fall from sugar gums. It has been found only after bushfires, at two places 18 kilometres apart.", "Counts at one site over 10 years ran from none to 12."], sources: [red(1000203)] },
      { name: "Heimioporus australis", latin: "Heimioporus australis", id: "heimioporus-australis", where: "Coastal dunes in southeast Queensland", status: "Endangered",
        text: ["A bolete of the largest area of coastal dunes in the world. When it was checked in 2019 it was known from four sites, with one found at each.", "Less than a third of its habitat is left."], sources: [red(1000169)] },
      { name: "Hygrocybe boothii", latin: "Hygrocybe boothii", id: "hygrocybe-boothii", where: "The Atherton Tablelands, north Queensland", status: "Endangered",
        text: ["A waxcap of damp, mossy hollows in open eucalypt forest. Six collections were known in 2019, and two special searches had found no more. A few new records have been added since."], sources: [red(373992)] },
      { name: "Fischer's Egg", latin: "Claustula fischeri", id: "claustula-fischeri", where: "Six places near Hobart, Tasmania, and two in New Zealand", status: "Endangered",
        text: ["Also called the Bunyip Egg. It breaks out of its skin as a smooth, pale egg, and it has no close double: it is the only species in its genus.", "Nearly all the Tasmanian records come from one team that searched the island for it."], sources: [red(216632)] },
      { name: "Austroboletus viscidoviridis", latin: "Austroboletus viscidoviridis", id: "austroboletus-viscidoviridis", where: "The Queensland coast, known from three sites in 2019", status: "Vulnerable",
        text: ["A bolete of coastal heath and dunes. Two of its sites are close together. The third, at Cape Tribulation, is 1,600 kilometres away."], sources: [red(1000215)] },
      { name: "Cyttaria septentrionalis", latin: "Cyttaria septentrionalis", id: "cyttaria-septentrionalis", where: "Mountain tops in southern Queensland and northern New South Wales", status: "Vulnerable",
        text: ["It grows on the branches of one tree, the Antarctic beech, on land above 800 metres. That leaves it four or five mountain areas.", "A warmer climate and rainforest fires threaten the tree, and the fungus with it."], sources: [red(277905)] },
      { name: "Gymnogaster boletoides", latin: "Gymnogaster boletoides", id: "gymnogaster-boletoides", where: "Wet eucalypt forests, mostly in eastern Australia", status: "Vulnerable",
        text: ["Bright yellow and lumpy, it turns blue and then dark brown when handled. It is the only species in its genus.", "About 2,700 are thought to exist."], sources: [red(298018), { label: "Wikipedia", url: "https://en.wikipedia.org/wiki/Gymnogaster" }] },
    ],
    sections: [],
    sources: [],
  },
  {
    slug: "rarest-mushrooms-in-new-zealand",
    country: "New Zealand",
    title: "The Rarest Mushrooms in New Zealand",
    description: "Eight of New Zealand's rarest fungi, from a pouch fungus of the southern mountains to a puffball of wild sand dunes, with their conservation status.",
    short: [
      "Deconica baylisiana is the best candidate. In 2021 New Zealand checked 961 kinds of gilled mushrooms, boletes and their relatives, and this was the only one placed in the highest risk group, Nationally Critical.",
      "It lives in mountain grassland in the far south. The government report estimates 60 to 150 are left.",
    ],
    intro: "Two lists matter here: New Zealand's own and the global Red List. They were made in different years, so they do not always agree. We give both where we have them.",
    items: [
      { name: "Deconica baylisiana", latin: "Deconica baylisiana", id: "deconica-baylisiana", where: "Southern South Island and Stewart Island", status: "Nationally Critical in New Zealand; Critically Endangered globally",
        text: ["A bright little pouch that does not open out like other mushrooms. It cannot throw its spores into the air, so an animal has to carry them.", "Nobody knows which animal. Forest fungi like it are thought to rely on flightless birds, such as the kiwi, the kakapo and the extinct moa. Its own carrier may be gone too."], sources: [DOC, red(1000206)] },
      { name: "Tea-tree Fingers", latin: "Hypocreopsis amplectens", id: "tea-tree-fingers", where: "South Island, and southeastern Australia", status: "Critically Endangered globally",
        text: ["It looks like brown fingers wrapped around a dead branch. Only about 200 are thought to exist in both countries together."], sources: [red(531280)] },
      { name: "Xerocomus griseo-olivaceus", latin: "Xerocomus griseo-olivaceus", id: "xerocomus-griseo-olivaceus", where: "The Waitakere Ranges near Auckland", status: "Nationally Endangered in New Zealand; Endangered globally",
        text: ["A bolete known for certain from only three records, all from the same area. It lives with old tea-tree, which is itself at risk from a disease called myrtle rust."], sources: [DOC, red(341085)] },
      { name: "Boletopsis nothofagi", latin: "Boletopsis nothofagi", id: "boletopsis-nothofagi", where: "Forest with old southern beech, known from two places in 2015", status: "Endangered globally",
        text: ["A large grey mushroom with pores, not gills. It is the only one of its kind known in the Southern Hemisphere. The nearest relative on record is in Costa Rica."], sources: [red(550039)] },
      { name: "Abstoma purpureum", latin: "Abstoma purpureum", id: "abstoma-purpureum", where: "Sand dunes, first known near Levin and at Karitane", status: "Endangered globally",
        text: ["A thick-skinned puffball of wild dunes. When it was checked in 2019, its seven accepted records dated from 1920 to 1949.", "So it seemed to have been missing for 70 years. A few records under its name have appeared since 2018, so there is some hope."], sources: [red(275771)] },
      { name: "Fischer's Egg", latin: "Claustula fischeri", id: "claustula-fischeri", where: "Near Nelson and near Gore, and in Tasmania", status: "Endangered globally",
        text: ["A smooth, pale egg that breaks out of its skin. It is the only species in its genus, and was first described in 1926."], sources: [red(216632), { label: "Wikipedia", url: "https://en.wikipedia.org/wiki/Claustula" }] },
      { name: "Lactarius novae-zelandiae", latin: "Lactarius novae-zelandiae", id: "lactarius-novae-zelandiae", where: "Southern beech forest near Lower Hutt, in Nelson and in Buller", status: "Naturally Uncommon in New Zealand (2021); Endangered globally (2017)",
        text: ["This one has some good news. After 1971 it was not recorded again until 2015. Since 2017 it has been found in two new places.", "Because of that, New Zealand's own experts say the global status is out of date."], sources: [DOC, red(316239)] },
      { name: "Berggrenia aurantiaca", latin: "Berggrenia aurantiaca", id: "berggrenia-aurantiaca", where: "Native podocarp forest in widely separated places", status: "Vulnerable globally",
        text: ["Orange and off-white, so not easy to overlook. Even so, the 2019 assessment knew of only four collections, and none from the last 40 years.", "That has changed. More than 40 records under its name have been added since 2021, so it may turn out to be less rare than people thought."], sources: [red(249137)] },
    ],
    sections: [{ title: "What about the blue one?", text: ["The sky blue mushroom on New Zealand's 50 dollar note is famous, and it is not on this list. It is on our world list, among mushrooms that are rare in some ways and not in others."] }],
    sources: [DOC],
  },
  {
    slug: "rarest-mushrooms-in-germany",
    country: "Germany",
    title: "The Rarest Mushrooms in Germany",
    description: "Eight rare mushrooms that grow in Germany, from a mushroom that takes over other mushrooms to the royal bolete, with their German and global Red List status.",
    short: [
      "Squamanita schreieri is one of the rarest mushrooms known in Germany. It takes over other mushrooms and puts its own cap on them. The global Red List counted only four to six places in Germany.",
      "Germany also has its own Red List. It puts Sarcodon regalis in its highest risk group and calls it extremely rare.",
    ],
    intro: "Two lists are used here: the global Red List, and Germany's own from 2016. A mushroom can be doing badly in Germany and better elsewhere, so we say which list each status comes from.",
    items: [
      { name: "Yellow Squamanita", latin: "Squamanita schreieri", id: "squamanita-schreieri", where: "Four to six places in Germany; most sites are in Switzerland and northern Italy", status: "Endangered (global)",
        text: ["It lives on two kinds of Amanita, mostly in hardwood forest beside rivers. That kind of forest is in poor condition in most of Europe.", "Its German name is Gelber Schuppenwulstling."], sources: [red(306360)] },
      { name: "Sarcodon regalis", latin: "Sarcodon regalis", id: "sarcodon-regalis", where: "Extremely rare in Germany", status: "Critically endangered in Germany (vom Aussterben bedroht)",
        text: ["A tooth fungus: it has soft spines under the cap instead of gills. The German Red List expects it to lose more ground."], sources: [rlz(52646)] },
      { name: "Clitocybe glareosa", latin: "Clitocybe glareosa", id: "clitocybe-glareosa", where: "Dry, poor grassland in Germany and other parts of Europe", status: "Endangered (global)",
        text: ["It grows only in Europe and is very rare in every country that has it. It needs old grassland that is grazed or mown and never fertilised."], sources: [red(106024)] },
      { name: "Mealy Meadowcap", latin: "Pseudotricholoma metapodium", id: "pseudotricholoma-metapodium", where: "At most 10 places in Germany; most of the world's sites are in Sweden, Norway and Britain", status: "Endangered (global)",
        text: ["Another mushroom of old meadows. One study put the loss of its kind of grassland in Western Europe at 90 percent over 75 years."], sources: [red(320942)] },
      { name: "Royal Bolete", latin: "Butyriboletus regius, also called Boletus regius", id: "butyriboletus-regius", where: "Rare in Germany", status: "Endangered in Germany (stark gefährdet)",
        text: ["The Königsröhrling, or royal bolete. The German Red List reports a strong long-term decline, and says Germany has a special duty to protect it."], sources: [rlz(48468)] },
      { name: "Giant Knight", latin: "Tricholoma colossus", id: "tricholoma-colossus", where: "Old pine forests, mainly in Sweden, Finland and Russia. Very rare in most of Europe", status: "Vulnerable (global)",
        text: ["One of the biggest knights, with a cap that can reach 30 centimetres. It needs old pine forest on poor, sandy soil, and is seldom seen where such forest has been cleared and replanted."], sources: [red(154603), { label: "Wikipedia", url: "https://en.wikipedia.org/wiki/Tricholoma_colossus" }] },
      { name: "Wood Bolete", latin: "Buchwaldoboletus lignicola", id: "buchwaldoboletus-lignicola", where: "Old conifer wood across Europe, Asia and North America", status: "Vulnerable (global)",
        text: ["Most boletes grow from soil. This one grows on wood, beside a bracket fungus called the dyer's polypore, which it seems to feed on.", "It loses its home when old pine stumps are cleared away."], sources: [red(327206)] },
      { name: "March Mushroom", latin: "Hygrophorus marzuolus", id: "hygrophorus-marzuolus", where: "Old mountain forests around the Alps, Pyrenees and Carpathians", status: "Vulnerable (global)",
        text: ["The März-Schneckling comes up around the end of winter. It lives almost only in old, natural forest."], sources: [red(181113)] },
    ],
    sections: [],
    sources: [{ label: "German Red List Centre: Red List of larger fungi, 2016 (in German)", url: "https://www.rote-liste-zentrum.de/" }],
  },
];

/** Mushrooms still waiting for a photo. */
export const missingPhotos = (c: RareCountry) => c.items.filter((i) => !i.photo && !i.noPhoto);
export const countryReady = (c: RareCountry) => missingPhotos(c).length === 0;
export const readyCountries = rareCountries.filter(countryReady);
export const hrefOf = (c: RareCountry) => `/articles/${c.slug}`;
