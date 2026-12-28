import { SpeciesRecord } from "@/lib/types";

const species: SpeciesRecord = {
  slug: "hypholoma-lateritium",
  commonName: "Brick Cap",
  scientificName: "Hypholoma lateritium",
  taxonomy: {
    kingdom: "Fungi",
    phylum: "Basidiomycota",
    class: "Agaricomycetes",
    order: "Agaricales",
    family: "Strophariaceae",
    genus: "Hypholoma",
  },
  summary:
    "A handsome brick-red mushroom that grows in dense clusters on hardwood stumps every autumn. Brick Cap is reported as edible, but its dangerous look-alikes include the deadly Funeral Bell and the toxic Sulphur Tuft. This is not a beginner's mushroom.",
  description:
    "Hypholoma lateritium — also known as Brick Tuft or Brick Cap — is one of autumn's most reliable woodland mushrooms, appearing in thick, overlapping clusters on dead hardwood stumps and buried roots from September through the first hard frosts. The caps are a distinctive brick-red to reddish-brown, darker at the center and paler toward the margins, often with remnants of pale veil tissue hanging from the cap edge in young specimens.\n\nThe Brick Cap has a complicated reputation. In North America and parts of Asia (especially Japan, where it's known as kuritake), it's been eaten for centuries and is considered a perfectly good edible mushroom with a mild, slightly nutty flavor. In much of Europe, it's been viewed with more suspicion — older field guides often list it as 'suspect' or 'avoid,' partly because of genuine confusion with the toxic Sulphur Tuft and partly because of an overly cautious mycological tradition.\n\nBrick Cap is reported as edible, but it is very hard to tell apart from Hypholoma fasciculare (Sulphur Tuft), which is toxic and bitter, and from Galerina marginata (Funeral Bell), which contains the same deadly amatoxins as the Death Cap. The Funeral Bell confusion is the truly dangerous one — Galerina can occasionally grow mixed in with Hypholoma clusters on the same stump. Every single mushroom in a cluster must be checked individually.",
  identification: {
    cap: "4–10 cm across, convex when young, flattening with age. Brick-red to reddish-brown, darkest at the center, fading to pale tan or yellowish at the margins. Surface smooth and slightly moist. Young caps often have whitish veil remnants hanging from the edges. The brick-red coloring is the most distinctive feature — Sulphur Tuft is sulfur-yellow, not red.",
    gills:
      "Attached to the stem (adnate). Pale yellowish-white when young, becoming olive-grey, then purplish-brown as spores mature. This color progression is important — Sulphur Tuft gills turn greenish-black. Crowded and thin.",
    stem: "5–12 cm tall, 0.5–1.5 cm wide. Pale yellowish above, darkening to rusty brown toward the base. No true ring (annulus), but may have a faint fibrous zone from the partial veil. The deadly Funeral Bell often has a thin ring, but the ring can wear off or be missing, so a stem without a ring does not rule it out. If you see a proper ring, stop and re-examine.",
    sporePrint: "Purplish-brown to dark purple-grey.",
    odor: "Mild and pleasant, slightly mushroomy. Not distinctive.",
  },
  habitat:
    "Grows exclusively as a saprobe on dead hardwood — stumps, fallen logs, and buried roots of oak, beech, maple, birch, and other deciduous trees. Almost always in dense overlapping clusters of 10–50+ fruiting bodies. Occasionally found on conifer wood but this is unusual. Common in deciduous and mixed forests, parks, and old orchards.",
  season:
    "Autumn through early winter, typically September to December. One of the later-fruiting woodland species — often still producing well into November when many other mushrooms have finished. Tolerates light frosts.",
  range:
    "Widespread across the temperate Northern Hemisphere. Common throughout Europe (UK, France, Germany, Scandinavia, Eastern Europe), across North America (especially the eastern United States and Pacific Northwest), and in East Asia (Japan, Korea, China). In Japan it's commercially harvested and sold as kuritake.",
  lookAlikes: [
    {
      name: "Sulphur Tuft (Hypholoma fasciculare)",
      slug: "hypholoma-fasciculare",
      image: "lookalike-fasciculare.jpg",
      distinction:
        "The most common confusion species. Cap is sulfur-yellow to greenish-yellow — NOT brick-red. Gills turn greenish-black with age (Brick Cap gills go purplish-brown). Never taste a mushroom to tell them apart. Toxic, causing severe gastrointestinal distress and potentially liver damage.",
      externalUrl:
        "https://www.inaturalist.org/taxa/48767-Hypholoma-fasciculare",
      externalSource: "iNaturalist",
    },
    {
      name: "Funeral Bell (Galerina marginata)",
      slug: "galerina-marginata",
      image: "lookalike-marginata.jpg",
      distinction:
        "DEADLY — contains amatoxins that destroy the liver, the same toxins found in the Death Cap. Much smaller than Brick Cap (cap 1.5–4 cm), uniform brown color without the brick-red tones, and often a thin ring on the stem. The ring can wear off, so a missing ring does not rule it out. Grows on decaying wood, sometimes mixed in with Hypholoma clusters. Check every single mushroom individually.",
      externalUrl:
        "https://www.inaturalist.org/taxa/154735-Galerina-marginata",
      externalSource: "iNaturalist",
    },
    {
      name: "Honey Fungus (Armillaria mellea)",
      slug: "armillaria-mellea",
      image: "lookalike-mellea.jpg",
      distinction:
        "Also grows in dense clusters on wood, but Honey Fungus has a prominent white ring on the stem, white spore print (not purplish-brown), and often has small dark scales on the cap center. Can grow on living trees as well as dead wood — it's a serious tree pathogen. Edible when thoroughly cooked but causes GI upset if undercooked.",
      externalUrl:
        "https://www.inaturalist.org/taxa/55950-Armillaria-mellea",
      externalSource: "iNaturalist",
    },
  ],
  edibility: "edible-with-caution",
  lookalikeWarning:
    "Brick Cap can be mistaken for the deadly Funeral Bell and the toxic Sulphur Tuft. Cooking does not make a misidentified mushroom safe.",
  edibilityNote:
    "Reported as a food in Japan and parts of North America. It can be confused with the deadly Funeral Bell (Galerina marginata) and the toxic Sulphur Tuft (Hypholoma fasciculare). Cooking does not make a misidentified mushroom safe. Not for beginners.",
  gbifKey: 2533424,
  stories: [],
  seoQueries: [
    "brick cap mushroom identification",
    "hypholoma lateritium edible",
    "brick tuft mushroom",
    "brick cap vs sulphur tuft",
    "is brick cap mushroom safe to eat",
    "red mushroom growing on stumps in clusters",
    "hypholoma lateritium vs galerina marginata",
    "brick cap mushroom look alikes",
    "kuritake mushroom Japan",
    "mushroom clusters on dead wood autumn",
    "brick cap mushroom recipe",
    "hypholoma lateritium poisonous",
    "how to identify brick cap mushroom",
    "sulphur tuft vs brick cap difference",
    "late season edible mushrooms on stumps",
  ],
  funFacts: [
    "Brick Caps can produce such dense clusters that a single oak stump may yield 2–3 kg of mushrooms in one flush. Foragers sometimes return to the same stump week after week as new flushes appear throughout autumn.",
    "In Japan, Hypholoma lateritium (kuritake) is one of the 'big five' wild mushrooms traditionally foraged in autumn, alongside matsutake, shiitake, enoki, and nameko. It's considered a reliable everyday mushroom rather than a delicacy.",
    "The species name 'lateritium' comes from the Latin word for brick (later = brick), referring to the cap color. It's one of the more accurately named mushrooms — the brick-red color really does look like old fired clay.",
    "Brick Caps are so cold-hardy that they can continue fruiting after light frosts that kill most other mushroom species. In mild winters, fresh specimens have been found as late as January in southern England and the Pacific Northwest.",
    "A single mature Brick Cap cluster can contain over 100 individual fruiting bodies, all connected by a shared mycelial network running through the decaying wood beneath. The entire cluster is essentially one organism putting up dozens of mushrooms simultaneously.",
  ],
  images: [
    {
      filename: "inat-597167155.jpg",
      alt: "Brick Cap in the field",
      source: "iNaturalist",
      sourceUrl: "https://www.inaturalist.org/photos/597167155",
      author: "Denis A",
      license: "CC0 1.0",
      licenseUrl: "https://creativecommons.org/publicdomain/zero/1.0/",
    },
    {
      filename: "inat-445869404.jpg",
      alt: "Brick Cap in the field",
      source: "iNaturalist",
      sourceUrl: "https://www.inaturalist.org/photos/445869404",
      author: "kedgehog",
      license: "CC BY 4.0",
      licenseUrl: "https://creativecommons.org/licenses/by/4.0/",
    },
    {
      filename: "inat-103884624.jpg",
      alt: "Brick Cap in the field",
      source: "iNaturalist",
      sourceUrl: "https://www.inaturalist.org/photos/103884624",
      author: "rainerburkard",
      license: "CC BY 4.0",
      licenseUrl: "https://creativecommons.org/licenses/by/4.0/",
    },
    {
      filename: "inat-337205051.jpg",
      alt: "Brick Cap in the field",
      source: "iNaturalist",
      sourceUrl: "https://www.inaturalist.org/photos/337205051",
      author: "Ross Krisztina",
      license: "CC BY 4.0",
      licenseUrl: "https://creativecommons.org/licenses/by/4.0/",
    },
  ],
};

export default species;
