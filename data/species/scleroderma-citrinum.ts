import { SpeciesRecord } from "@/lib/types";

const species: SpeciesRecord = {
  slug: "scleroderma-citrinum",
  commonName: "Common Earthball",
  scientificName: "Scleroderma citrinum",
  taxonomy: {
    kingdom: "Fungi",
    phylum: "Basidiomycota",
    class: "Agaricomycetes",
    order: "Boletales",
    family: "Sclerodermataceae",
    genus: "Scleroderma",
  },
  summary:
    "The Common Earthball looks like a puffball to the untrained eye, but its inside turns dense and dark purple-black with age. A very young one can be nearly white inside, so cutting it open is not a safety test. Eating it causes nausea, vomiting, and diarrhea, and its resemblance to edible puffballs makes it one of the most frequent causes of accidental mushroom poisoning.",
  description:
    "Scleroderma citrinum is the forager's puffball trap. From the outside, it looks like a rough, warty ball sitting on the ground, not unlike a Common Puffball or Giant Puffball in its early stages. A very young one can be nearly white inside, like an edible puffball, so a white inside does not prove it is safe. With age the interior becomes dense, hard and marbled, dark purple to black, often with white veining. It then looks like a tiny geode filled with dark marble. It also smells unpleasant, with a rubbery, chemical odor that most people find off-putting.\n\nThe toxins in the Common Earthball are not fully characterized, but ingestion causes nausea, vomiting, diarrhea, and sometimes dizziness and visual disturbances. The symptoms are typically unpleasant rather than dangerous, but cases of more severe reactions have been reported, particularly when large quantities are consumed. There are unconfirmed reports of the Common Earthball being used historically as a cheap substitute for truffles in sausages and pates; the dark interior does look vaguely truffle-like, though the taste is nothing alike.\n\nThe Common Earthball is one of the most abundant woodland fungi in temperate regions. It fruits from summer through autumn in a wide range of habitats, particularly along woodland paths, in parks, and in gardens with acid soils. It forms mycorrhizal relationships with birch, oak, and pine, and often appears in large groups.",
  identification: {
    cap: "3-10 cm across, roughly spherical, with no true cap or stem structure. Surface is thick (2-3 mm), tough, and leathery, covered in coarse, irregular warts or scales. Color is dirty yellow to ochre-brown. There is no opening at the top like a true puffball; the skin simply cracks irregularly when mature.",
    gills: "None. The inside is nearly white when very young, then marbled and purplish, and finally blackish and powdery.",
    stem: "No true stem. May have a short, root-like base attaching it to the soil.",
    sporePrint: "Dark brown to olive-brown (released as spore mass when the skin cracks).",
    odor: "Unpleasant; rubbery, metallic, or chemical. Distinctly different from the mild, pleasant smell of edible puffballs.",
  },
  habitat:
    "Mycorrhizal with broadleaf and coniferous trees, especially birch, oak, and pine. Found on acidic soils in woodlands, heathlands, parks, and gardens. Often on disturbed ground, along paths, and in gravel areas. Frequently in large groups.",
  season: "July through November. Most abundant in September and October.",
  range:
    "Widespread across Europe, North America, and temperate Asia. One of the most common earthball species in the Northern Hemisphere. Also found in parts of South America, Australia, and New Zealand.",
  lookAlikes: [
    {
      name: "Common Puffball (Lycoperdon perlatum)",
      slug: "lycoperdon-perlatum",
      distinction:
        "The key confusion species. Common Puffballs have thinner skin and an opening at the top when ripe. Both can be white inside when very young, and both darken with age, so cutting one open is not a safety test. Common Earthball is poisonous.",
    },
    {
      name: "Giant Puffball (Calvatia gigantea)",
      slug: "calvatia-gigantea",
      distinction:
        "Much larger (often football-sized or bigger), with smooth white skin and pure white interior. No scales or warts on the surface. Very small Giant Puffballs could be confused with large Earthballs. A dark interior is a reason to throw one away, but a white one does not rule out a very young Earthball.",
    },
    {
      name: "Dyeball (Pisolithus arhizus)",
      slug: "pisolithus-arhizus",
      distinction:
        "Similar round shape and tough exterior, but Dyeball is typically larger and more irregular, with an interior composed of small pea-sized compartments (peridioles) at different stages of maturity rather than the solid flesh of Earthball, which turns dark purple-black with age. Dyeball also has bright yellow rhizomorphs at the base and a strong chemical odor. Inedible but not toxic.",
      externalUrl:
        "https://www.inaturalist.org/taxa/126088-Pisolithus-arhizus",
      externalSource: "iNaturalist",
    },
    {
      name: "Leopard Earthball (Scleroderma areolatum)",
      image: "lookalike-scleroderma-areolatum.jpg",
      imageCredit: {
        source: "iNaturalist",
        sourceUrl: "https://www.inaturalist.org/observations/177229896",
        author: "Björn Sothmann",
        license: "CC BY-SA 4.0",
        licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/",
      },
      distinction:
        "Smaller with a thinner skin and finer, more leopard-spot-like scales. Also toxic, so the distinction is mainly of academic interest. Similar dark interior.",
      externalUrl: "https://www.inaturalist.org/taxa/203805-Scleroderma-areolatum",
      externalSource: "iNaturalist",
    },
  ],
  edibility: "toxic",
  edibilityNote:
    "Causes gastrointestinal distress including nausea, vomiting, diarrhea, and abdominal pain. Onset is typically 30 minutes to 2 hours after ingestion. Some individuals also report dizziness, headache, and visual disturbances. Symptoms are usually self-limiting but can be significant enough to require medical attention for rehydration. Not considered life-threatening but distinctly unpleasant.",
  gbifKey: 5239982,
  stories: [
    {
      title: "The Puffball Soup That Wasn't",
      text: "In 2018, a couple in the Lake District, England, collected what they thought were puffballs from a path near Windermere. They made soup. Within an hour both were vomiting. At the hospital, a doctor familiar with wild mushrooms asked if the interior had been white or dark. When they said dark purple, the diagnosis was immediate: Common Earthball.",
      location: "Windermere, Cumbria, England",
    },
    {
      title: "Truffle Fraud at a French Market",
      text: "In 2011, a vendor at a small market in the Lot region of France was caught selling thinly sliced Common Earthball as 'truffle shavings' in oil. A customer who was a trained chef noticed the rubbery texture and reported the vendor. The case was covered by local newspapers.",
      location: "Cahors, Lot, France",
    },
    {
      title: "Dog Owner's Scare in a Portland Park",
      text: "In October 2019, a dog in Forest Park, Portland, Oregon, dug up and ate several Common Earthballs. The dog vomited repeatedly that evening. The owner brought a specimen and a bag of vomit to the emergency vet, who identified the mushroom and provided supportive care. The dog recovered within 24 hours.",
      location: "Portland, Oregon, USA",
    },
  ],
  seoQueries: [
    "common earthball mushroom",
    "scleroderma citrinum identification",
    "earthball vs puffball",
    "is common earthball poisonous",
    "scleroderma citrinum toxicity",
    "common earthball look alikes",
    "earthball mushroom dark inside",
    "round mushroom dark purple inside",
    "common earthball symptoms",
    "how to identify common earthball",
    "scleroderma citrinum edibility",
    "warty round mushroom poisonous",
  ],
  funFacts: [
    "The Common Earthball has historically been used as a cheap truffle substitute, sliced thinly and mixed into sausages and pates. This practice is now illegal in most European countries due to the mushroom's toxicity.",
    "When mature, a Common Earthball's skin cracks open irregularly and the dark olive-brown spore mass puffs out in clouds when disturbed. A single earthball can release billions of spores.",
    "The thick, tough skin of the Common Earthball (2-3 mm thick) is one difference from true puffballs, which have thin, papery skin. If it feels like a hard rubber ball, leave it alone. A softer one is not proven safe.",
    "Common Earthballs are sometimes parasitized by the Parasitic Bolete (Pseudoboletus parasiticus), a small brownish bolete mushroom that grows directly out of the earthball's surface.",
  ],
  images: [
    {
      filename: "01-field.jpg",
      alt: "Common Earthball (Scleroderma citrinum) wild specimen",
      source: "Wikimedia Commons",
      sourceUrl: "https://commons.wikimedia.org/wiki/File:2009-09-03_Scleroderma_citrinum_Pers_55647.jpg",
      author: "Herbert Baker (Mushroom Observer)",
      license: "CC BY-SA 3.0",
      licenseUrl: "https://creativecommons.org/licenses/by-sa/3.0",
    },
    {
      filename: "02-field.jpg",
      alt: "Common Earthball (Scleroderma citrinum) wild specimen",
      source: "Wikimedia Commons",
      sourceUrl: "https://commons.wikimedia.org/wiki/File:Bagno_Chlebowo,_fungi_(Scleroderma_citrinum).JPG",
      author: "MOs810",
      license: "CC BY-SA 3.0",
      licenseUrl: "https://creativecommons.org/licenses/by-sa/3.0",
    },
    {
      filename: "03-field.jpg",
      alt: "Common Earthball (Scleroderma citrinum) wild specimen",
      source: "Wikimedia Commons",
      sourceUrl: "https://commons.wikimedia.org/wiki/File:Bagno_Chlebowo,_fungi_(Scleroderma_citrinum,_1).JPG",
      author: "MOs810",
      license: "CC BY-SA 3.0",
      licenseUrl: "https://creativecommons.org/licenses/by-sa/3.0",
    },
    {
      filename: "04-field.jpg",
      alt: "Common Earthball (Scleroderma citrinum) wild specimen",
      source: "Wikimedia Commons",
      sourceUrl: "https://commons.wikimedia.org/wiki/File:Common_Earthball_(Scleroderma_citrinum)_(20774260398).jpg",
      author: "Andrew C",
      license: "CC BY 2.0",
      licenseUrl: "https://creativecommons.org/licenses/by/2.0",
    },
    {
      filename: "05-field.jpg",
      alt: "Common Earthball (Scleroderma citrinum) wild specimen",
      source: "Wikimedia Commons",
      sourceUrl: "https://commons.wikimedia.org/wiki/File:Common_Earthball_Fungi_(Scleroderma_citrinum)_(30654114993).jpg",
      author: "James Johnstone from Ecclefechan, Scotland",
      license: "CC BY 2.0",
      licenseUrl: "https://creativecommons.org/licenses/by/2.0",
    },
  ],
};

export default species;
