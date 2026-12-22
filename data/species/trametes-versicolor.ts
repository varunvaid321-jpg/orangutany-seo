import { SpeciesRecord } from "@/lib/types";

const species: SpeciesRecord = {
  slug: "trametes-versicolor",
  commonName: "Turkey Tail",
  scientificName: "Trametes versicolor",
  taxonomy: {
    kingdom: "Fungi",
    phylum: "Basidiomycota",
    class: "Agaricomycetes",
    order: "Polyporales",
    family: "Polyporaceae",
    genus: "Trametes",
  },
  summary:
    "A thin, leathery bracket with bands of color, common on dead wood around the world. An extract called PSK is used in Japan alongside standard cancer treatment, but the US Food and Drug Administration (FDA) has not approved Turkey Tail or PSK to treat cancer or any other condition.",
  description:
    "Turkey Tail forms thin, fan-shaped brackets with concentric rings of brown, tan, blue, green, and white. They grow on dead logs and stumps across every continent except Antarctica. Turkey Tail is a wood-decomposer, one of nature's best recyclers, breaking down lignin in dead hardwoods and returning nutrients to the soil. You'll find it in forests, parks, backyards, woodpiles — basically anywhere there's dead wood. It fruits year-round and the tough, leathery brackets can persist for months.\n\nTurkey Tail is also known for medical research. PSK (polysaccharide K, or krestin) is an extract made from it. According to the US National Cancer Institute, PSK is an approved product in Japan and has been used there alongside standard cancer treatment since the mid-1970s. Some older trials, most of them in Japan, reported longer survival when PSK was added to chemotherapy after stomach or colorectal cancer surgery. Others found no clear difference, and treatment has changed since then. Breast cancer studies have measured changes in immune cells, not whether patients lived longer.\n\nThat research does not show that Turkey Tail tea, powder or supplements treat cancer. The FDA has not approved Turkey Tail or PSK for cancer or any other medical condition, and supplements can vary from batch to batch. Anyone being treated for cancer should ask their care team before taking one.",
  identification: {
    cap: "2-10 cm across, fan-shaped or semicircular brackets growing in overlapping clusters (like roof shingles). The surface has distinct concentric color zones — bands of brown, tan, gray, blue, green, white, and sometimes orange or reddish hues. Texture is thin, flexible when fresh, leathery and tough when dry. The surface feels velvety or slightly fuzzy, never smooth and shiny (that's a key distinguishing feature).",
    gills:
      "No gills. The underside has a pore surface — tiny round pores, about 3-8 per millimeter, white to cream colored. This is critical: if you flip it over and see a smooth surface with no pores, you're probably looking at a False Turkey Tail (Stereum ostrea).",
    stem: "None. Turkey Tail grows directly from the wood surface (sessile). There is no stem at all — the bracket attaches at one edge to the log or stump.",
  },
  habitat:
    "Dead and dying hardwood logs, stumps, fallen branches, and sometimes living trees that are already weakened. Prefers deciduous trees like oak, beech, birch, and maple, but also found on conifers. A white-rot fungus that breaks down lignin. Grows in forests, parks, gardens, woodpiles, and urban areas — basically anywhere there's dead wood.",
  season:
    "Year-round. New growth is most vigorous in fall and spring, but the tough brackets persist through winter and can be found in any month. One of the few mushrooms you can reliably find in every season.",
  range:
    "Worldwide. Found on every continent except Antarctica. Arguably the most common and widespread mushroom species on Earth. Abundant across North America, Europe, Asia, Australia, South America, and Africa.",
  lookAlikes: [
    {
      name: "False Turkey Tail (Stereum ostrea)",
      image: "lookalike-stereum-ostrea.jpg",
      distinction:
        "The most common mix-up. Looks very similar from the top — fan-shaped with concentric color zones. The giveaway is the underside: False Turkey Tail has a smooth underside with NO pores, while true Turkey Tail has tiny visible pores. If the bottom is smooth, it's not Turkey Tail.",
      externalUrl: "https://www.inaturalist.org/taxa/1599131-Stereum-ostrea",
      externalSource: "iNaturalist",
    },
    {
      name: "Ochre Bracket (Trametes ochracea)",
      image: "lookalike-trametes-ochracea.jpg",
      distinction:
        "A close relative that does have pores underneath, making it harder to distinguish. Tends to have less dramatic color variation — mostly ochre, brown, and tan without the vivid blues and greens that Turkey Tail can show. Zones are less sharply defined. Some mycologists consider it a variant of Turkey Tail rather than a separate species.",
      externalUrl:
        "https://en.wikipedia.org/wiki/Trametes_ochracea",
      externalSource: "Wikipedia",
    },
    {
      name: "Hairy Bracket (Trametes hirsuta)",
      image: "lookalike-trametes-hirsuta.jpg",
      distinction:
        "Another close relative with pores underneath. Distinguished by its notably hairy/fuzzy upper surface (more so than Turkey Tail), grayish-white coloring with less distinct color zones, and thicker flesh. Generally paler and less colorful than Turkey Tail, without the vivid concentric banding.",
      externalUrl:
        "https://www.mushroomexpert.com/trametes_hirsuta.html",
      externalSource: "MushroomExpert",
    },
  ],
  edibility: "inedible",
  edibilityNote:
    "Too tough and leathery to eat. It is sold as tea, powder and supplements, but the FDA has not approved Turkey Tail or its extract PSK to treat cancer or any other condition. Do not use a mushroom you picked yourself as medicine, and ask a doctor before taking a supplement, especially during cancer treatment.",
  gbifKey: 2548311,
  stories: [
    {
      title: "A Small Safety Trial in Women with Breast Cancer",
      text: "In 2012, researchers from the University of Minnesota and Bastyr University published a phase 1 trial of a Turkey Tail preparation. Eleven women who had finished radiotherapy joined and nine completed it. They took a prepared extract under supervision for six weeks. Nine side effects were reported, one of them severe. The trial looked at dose and safety. It was too small to show that Turkey Tail is safe for everyone, and it did not test whether it treats cancer.",
      location: "Minnesota and Washington, USA",
      source: "Torkelson et al., ISRN Oncology (2012)",
      sourceUrl: "https://pubmed.ncbi.nlm.nih.gov/22701186/",
    },
    {
      title: "Turkey Tail on a Park Bench in Brooklyn",
      text: "A nature blogger documented finding Turkey Tail growing on a wooden park bench in Prospect Park, Brooklyn. The bench's oak slats had started decomposing, and clusters of Turkey Tail had colonized the underside. The Parks Department replaced the bench, but the blogger's photos went mildly viral — a reminder that fungi don't care whether wood is in a forest or a city park.",
      location: "Brooklyn, New York, USA",
      source: "Urban nature blog",
    },
    {
      title: "Yun Zhi and PSK: From Tradition to Trials",
      text: "Turkey Tail is called Yun Zhi in traditional Chinese medicine, where it has been used for lung diseases. In Japan, an extract called PSK has been used alongside standard cancer treatment since the mid-1970s. The US National Cancer Institute reviews the studies and notes that the FDA has not approved medicinal mushrooms to treat cancer or any other condition.",
      location: "China and Japan",
      source: "US National Cancer Institute, Medicinal Mushrooms (PDQ)",
      sourceUrl: "https://www.cancer.gov/about-cancer/treatment/cam/hp/mushrooms-pdq",
    },
  ],
  seoQueries: [
    "turkey tail mushroom identification",
    "turkey tail vs false turkey tail",
    "turkey tail mushroom facts",
    "is turkey tail FDA approved",
    "what is PSK from turkey tail",
    "how to identify turkey tail mushroom",
    "turkey tail mushroom tea",
    "trametes versicolor research",
    "turkey tail look alikes",
    "mushroom growing on dead log",
    "colorful bracket fungus identification",
    "turkey tail evidence",
    "turkey tail mushroom pores vs smooth",
    "can you eat turkey tail mushroom",
    "most common mushroom in the world",
  ],
  funFacts: [
    "PSK, an extract of Turkey Tail, has been used in Japan alongside standard cancer treatment since the mid-1970s. The US FDA has not approved it.",
    "It's arguably the most common mushroom species on Earth, found on every continent except Antarctica. If there's dead wood, there's probably Turkey Tail nearby.",
    "The name 'Turkey Tail' comes from the concentric color bands on the cap that resemble a wild turkey's fanned tail feathers.",
    "In traditional Chinese medicine Turkey Tail is called Yun Zhi. In Japan it is known as kawaratake, or 'roof tile fungus'.",
    "Turkey Tail is a white-rot fungus — it specifically breaks down lignin in wood, leaving behind pale, spongy cellulose. This decomposition process is essential for forest nutrient cycling.",
  ],
  images: [
    {
      filename: "01-top-view.jpg",
      alt: "Turkey Tail mushroom cluster showing concentric color zones on a log",
      source: "Wikimedia Commons",
      sourceUrl:
        "https://commons.wikimedia.org/wiki/File:Trametes_versicolor_2025_G1.jpg",
      author: "George Chernilevsky",
      license: "CC BY 4.0",
      licenseUrl: "https://creativecommons.org/licenses/by/4.0",
      view: "cap",
      note: "Velvety, banded upper surface with a pale wavy margin. Flip one over: the underside is white with tiny pores, not gills.",
    },
    {
      filename: "02-log-cluster.jpg",
      alt: "Dense overlapping Turkey Tail brackets on a dead hardwood log",
      source: "Wikimedia Commons",
      sourceUrl:
        "https://commons.wikimedia.org/wiki/File:Trametes_versicolor_-_Coriolus_versicolor_-_Polyporus_versicolor_-_Schmetterlingstramete_-_Bunte_Tramete_-_Schmetterlingsporling_-_01.jpg",
      author: "Norbert Nagel",
      license: "CC BY-SA 3.0",
      licenseUrl: "https://creativecommons.org/licenses/by-sa/3.0",
      view: "full",
      note: "Thin, leathery fans in overlapping rosettes on dead hardwood, with bands of brown, grey, blue or rust.",
    },
    {
      filename: "03-close-up.jpg",
      alt: "Close-up of Turkey Tail showing velvety texture and color banding",
      source: "Wikimedia Commons",
      sourceUrl:
        "https://commons.wikimedia.org/wiki/File:Trametes_Versicolor-20191227-RM-145922.jpg",
      author: "Ermell",
      license: "CC BY-SA 4.0",
      licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0",
    },
    {
      filename: "04-stump.jpg",
      alt: "Turkey Tail mushrooms colonizing a tree stump",
      source: "Wikimedia Commons",
      sourceUrl:
        "https://commons.wikimedia.org/wiki/File:Trametes_versicolor_stump.jpg",
      author: "Odinn",
      license: "CC BY-SA 2.5 CA",
      licenseUrl: "https://creativecommons.org/licenses/by-sa/2.5/ca",
      view: "habitat",
      note: "On dead hardwood stumps, logs and branches all year round; it is one of the most common fungi in Ontario.",
    },
  ],
};

export default species;
