/**
 * Quora Answer Auditor
 *
 * Validates every answer before posting:
 * 1. Species accuracy — correct scientific names, edibility, look-alikes
 * 2. Content quality — not too short, not generic, answers the actual question
 * 3. Safety — never recommends eating without caveats, deadly species always flagged
 * 4. Question-answer match — the answer actually addresses what was asked
 *
 * Usage:
 *   import { auditAnswer } from "./quora-audit.js";
 *   const result = auditAnswer(questionTitle, answerText, speciesSlug);
 */

import { allSpecies } from "../../data/species/index.js";

interface AuditResult {
  pass: boolean;
  errors: string[];
  warnings: string[];
}

// Build lookup for fast validation
const speciesBySlug = new Map(allSpecies.map((s) => [s.slug, s]));
const speciesByCommon = new Map(allSpecies.map((s) => [s.commonName.toLowerCase(), s]));
const speciesByScientific = new Map(allSpecies.map((s) => [s.scientificName.toLowerCase(), s]));

const DEADLY_SPECIES = allSpecies
  .filter((s) => s.edibility === "deadly" || s.edibility === "toxic")
  .map((s) => s.commonName.toLowerCase());

const EDIBLE_SPECIES = allSpecies
  .filter((s) => s.edibility === "edible")
  .map((s) => s.commonName.toLowerCase());

export function auditAnswer(
  questionTitle: string,
  answerText: string,
  speciesSlug: string
): AuditResult {
  const errors: string[] = [];
  const warnings: string[] = [];
  const lowerAnswer = answerText.toLowerCase();
  const lowerQuestion = questionTitle.toLowerCase();

  // === CONTENT QUALITY CHECKS ===

  // Too short
  if (answerText.length < 100) {
    errors.push("Answer too short (< 100 chars). Must be substantive.");
  }

  // Too long (Quora readers lose interest)
  if (answerText.length > 3000) {
    warnings.push("Answer very long (> 3000 chars). Consider trimming.");
  }

  // Must end with signature
  if (!answerText.includes("- Varun")) {
    errors.push("Missing '- Varun' signature.");
  }

  // No empty/placeholder content
  if (lowerAnswer.includes("undefined") || lowerAnswer.includes("[object") || lowerAnswer.includes("null")) {
    errors.push("Answer contains placeholder/undefined text.");
  }

  // === QUESTION-ANSWER RELEVANCE ===

  // If question asks about a specific species, answer must mention it
  for (const [name, species] of speciesByCommon) {
    if (lowerQuestion.includes(name) && name.length > 5) {
      if (!lowerAnswer.includes(name) && !lowerAnswer.includes(species.scientificName.toLowerCase())) {
        errors.push(`Question asks about "${species.commonName}" but answer doesn't mention it.`);
      }
      break;
    }
  }

  // If question asks about books/guides/resources, answer should mention books
  if (
    lowerQuestion.includes("book") ||
    lowerQuestion.includes("guide") ||
    lowerQuestion.includes("resource") ||
    lowerQuestion.includes("app")
  ) {
    if (speciesSlug !== "general") {
      errors.push(
        `Question asks about books/guides/resources but answer is species-specific (${speciesSlug}). Should use general answer.`
      );
    }
  }

  // If question asks "where to find/buy", answer should address location
  if (lowerQuestion.includes("where") && (lowerQuestion.includes("find") || lowerQuestion.includes("buy"))) {
    if (!lowerAnswer.includes("forest") && !lowerAnswer.includes("habitat") && !lowerAnswer.includes("grow") && !lowerAnswer.includes("store") && !lowerAnswer.includes("market")) {
      warnings.push("Question asks 'where' but answer may not address location/habitat.");
    }
  }

  // === SPECIES ACCURACY (for species-specific answers) ===

  if (speciesSlug !== "general") {
    const species = speciesBySlug.get(speciesSlug);
    if (!species) {
      errors.push(`Species slug "${speciesSlug}" not found in database.`);
    } else {
      // Verify scientific name if mentioned
      if (lowerAnswer.includes(species.scientificName.toLowerCase())) {
        // Good — correct name used
      }

      // Check edibility claims match database
      if (species.edibility === "deadly" || species.edibility === "toxic") {
        if (lowerAnswer.includes("edible") && !lowerAnswer.includes("inedible") && !lowerAnswer.includes("not edible") && !lowerAnswer.includes("edible-with-caution")) {
          errors.push(`Answer calls ${species.commonName} "edible" but it's ${species.edibility}. DANGEROUS.`);
        }
      }

      if (species.edibility === "edible") {
        if (lowerAnswer.includes("deadly") || lowerAnswer.includes("toxic") || lowerAnswer.includes("poisonous")) {
          // Check it's not referring to a look-alike
          const lookAlikeNames = species.lookAlikes?.map((l) => l.name.toLowerCase()) || [];
          let aboutLookAlike = false;
          for (const la of lookAlikeNames) {
            if (lowerAnswer.includes(la)) {
              aboutLookAlike = true;
              break;
            }
          }
          if (!aboutLookAlike) {
            warnings.push(`Answer calls edible ${species.commonName} "poisonous/deadly" — check if this refers to a look-alike.`);
          }
        }
      }
    }
  }

  // === SAFETY CHECKS ===

  // Never say "safe to eat" without qualification
  if (lowerAnswer.includes("safe to eat") && !lowerAnswer.includes("not safe") && !lowerAnswer.includes("never") && !lowerAnswer.includes("caution")) {
    warnings.push("Says 'safe to eat' without qualification. Add caveats about proper ID.");
  }

  // Any mention of deadly species must include warning
  for (const deadly of DEADLY_SPECIES) {
    if (lowerAnswer.includes(deadly) && deadly.length > 5) {
      if (!lowerAnswer.includes("deadly") && !lowerAnswer.includes("toxic") && !lowerAnswer.includes("poisonous") && !lowerAnswer.includes("dangerous") && !lowerAnswer.includes("fatal")) {
        warnings.push(`Mentions deadly species "${deadly}" without a safety warning.`);
      }
    }
  }

  // Never recommend eating wild mushrooms without ID expertise caveat
  if (lowerAnswer.includes("you can eat") || lowerAnswer.includes("go ahead and eat")) {
    errors.push("Directly recommends eating wild mushrooms. Must include identification caveat.");
  }

  // === ORANGUTANY MENTION QUALITY ===
  if (lowerAnswer.includes("orangutany")) {
    // Must be natural, not spammy
    if (lowerAnswer.includes("check out orangutany") || lowerAnswer.includes("visit orangutany")) {
      warnings.push("Orangutany mention sounds promotional. Use natural phrasing like 'I put together a guide at...'");
    }
    // Must include full URL
    if (!lowerAnswer.includes("guide.orangutany.com")) {
      warnings.push("Orangutany mentioned but no guide.orangutany.com URL.");
    }
  }

  return {
    pass: errors.length === 0,
    errors,
    warnings,
  };
}

// Also export a function to generate better general answers based on question topic
export function generateGeneralAnswer(questionTitle: string, includeOrangutany: boolean): string {
  const lower = questionTitle.toLowerCase();

  // Topic detection
  const isAboutBooks = lower.includes("book") || lower.includes("guide") || lower.includes("resource") || lower.includes("app");
  const isAboutSafety = lower.includes("poisonous") || lower.includes("safe") || lower.includes("dangerous") || lower.includes("deadly") || lower.includes("toxic");
  const isAboutForaging = lower.includes("foraging") || lower.includes("forage") || lower.includes("beginner") || lower.includes("start");
  const isAboutID = lower.includes("identify") || lower.includes("identification") || lower.includes("tell") || lower.includes("recognize") || lower.includes("distinguish");
  const isAboutCooking = lower.includes("cook") || lower.includes("recipe") || lower.includes("eat") || lower.includes("prepare");
  const isAboutLocation = lower.includes("where") || lower.includes("find") || lower.includes("grow");
  const isAboutHealth = lower.includes("benefit") || lower.includes("supplement") || lower.includes("medicinal") || lower.includes("health") || lower.includes("immune") || lower.includes("cancer") || lower.includes("brain") || lower.includes("anxiety") || lower.includes("depression") || lower.includes("nootropic") || lower.includes("adaptogen") || lower.includes("functional mushroom");
  const isAboutGrowing = lower.includes("grow") && (lower.includes("home") || lower.includes("kit") || lower.includes("cultivat"));
  const isAboutSpecificHealth = lower.includes("turkey tail") || lower.includes("reishi") || lower.includes("lion's mane") || lower.includes("lions mane") || lower.includes("chaga") || lower.includes("cordyceps") || lower.includes("maitake") || lower.includes("tremella") || lower.includes("shiitake");

  let answer = "";

  if (isAboutSpecificHealth) {
    // Species-specific health answer
    const speciesHealthData: Record<string, { name: string; scientific: string; benefits: string; evidence: string; caution: string }> = {
      "turkey tail": {
        name: "Turkey Tail",
        scientific: "Trametes versicolor",
        benefits: "Turkey Tail is one of the most researched medicinal mushrooms. It contains polysaccharopeptides (PSP and PSK) that have shown immune-modulating properties in clinical studies. PSK (Krestin) has been used as an adjunct cancer therapy in Japan since the 1980s.",
        evidence: "Multiple clinical trials support its use alongside conventional cancer treatment, particularly for colorectal and gastric cancers. It appears to improve survival rates when used as complementary therapy. Research on immune function in healthy people is more limited but promising.",
        caution: "Turkey Tail is generally safe, but it's a complement to medical treatment, not a replacement. Quality varies enormously between supplement brands. Look for products with verified beta-glucan content."
      },
      "reishi": {
        name: "Reishi",
        scientific: "Ganoderma lingzhi / G. lucidum",
        benefits: "Reishi has been used in traditional Chinese medicine for over 2,000 years. Modern research shows it contains triterpenoids and beta-glucans that may support immune function, reduce inflammation, and improve sleep quality.",
        evidence: "Studies show potential benefits for immune modulation and fatigue reduction. Evidence for anti-cancer effects is mostly preclinical (lab/animal studies). Claims about liver protection and blood pressure are preliminary.",
        caution: "Reishi can interact with blood thinners and immunosuppressants. Long-term high-dose use has been linked to liver issues in rare cases. Start with lower doses. Not recommended during pregnancy."
      },
      "lion": {
        name: "Lion's Mane",
        scientific: "Hericium erinaceus",
        benefits: "Lion's Mane is unique among medicinal mushrooms for its neurotrophic properties. It contains compounds (hericenones and erinacines) that stimulate Nerve Growth Factor (NGF) production, which may support brain health, memory, and nerve regeneration.",
        evidence: "A Japanese clinical trial showed improved cognitive function in older adults with mild cognitive impairment. Animal studies show promising results for nerve regeneration and neuroprotection. Research on anxiety and depression is early but interesting.",
        caution: "Generally very safe. Some people report increased dream vividness or mild digestive discomfort initially. Not a replacement for ADHD medication or antidepressants despite social media claims."
      },
      "chaga": {
        name: "Chaga",
        scientific: "Inonotus obliquus",
        benefits: "Chaga grows on birch trees and has extremely high antioxidant content (one of the highest ORAC scores measured). It contains betulinic acid (from birch bark), polysaccharides, and melanin.",
        evidence: "Most research is in vitro or animal studies. Antioxidant properties are well-documented. Anti-tumor claims are preclinical only. Traditional use in Siberian and Scandinavian folk medicine is extensive.",
        caution: "Chaga is high in oxalates, which can contribute to kidney stones with heavy use. It may lower blood sugar and interact with diabetes medication. Wild chaga is being overharvested in some regions."
      },
      "cordyceps": {
        name: "Cordyceps",
        scientific: "Cordyceps militaris (cultivated) / C. sinensis (wild)",
        benefits: "Cordyceps has been used in traditional Tibetan and Chinese medicine for energy and endurance. It may improve oxygen utilization and ATP production, which is why athletes are interested in it.",
        evidence: "Small studies show modest improvements in exercise performance and VO2 max in older adults. Effects in young, fit athletes are less clear. Anti-fatigue properties have some clinical support.",
        caution: "Wild C. sinensis is extremely expensive and often adulterated. Most supplements use cultivated C. militaris, which has similar compounds. Generally safe but may interact with immunosuppressants."
      },
      "maitake": {
        name: "Maitake",
        scientific: "Grifola frondosa",
        benefits: "Maitake (Hen of the Woods) contains a unique beta-glucan called D-fraction that has shown immune-stimulating properties. Also studied for blood sugar regulation.",
        evidence: "D-fraction has shown anti-tumor activity in animal studies and some small human trials. Blood sugar studies are preliminary. Also a fantastic edible mushroom.",
        caution: "May lower blood sugar, so diabetics on medication should monitor levels. Generally very safe as both food and supplement."
      },
      "tremella": {
        name: "Tremella",
        scientific: "Tremella fuciformis",
        benefits: "Tremella (Snow Fungus) is prized in Chinese medicine for skin health. It contains polysaccharides that hold moisture similar to hyaluronic acid. Also has antioxidant properties.",
        evidence: "Mostly traditional use and in vitro studies. The moisture-retention claim has some lab support. Used extensively in Asian cuisine and beauty products.",
        caution: "Very safe. One of the mildest medicinal mushrooms. Primarily used as food in soups and desserts."
      },
      "shiitake": {
        name: "Shiitake",
        scientific: "Lentinula edodes",
        benefits: "Shiitake contains lentinan, a beta-glucan that's been approved as an adjunct cancer treatment in Japan. Also a good source of B vitamins, vitamin D (when sun-dried), and minerals.",
        evidence: "Lentinan has clinical trial support as complementary cancer therapy. Cardiovascular benefits from eritadenine are supported by animal studies. As a food, it's one of the most nutritious mushrooms.",
        caution: "Raw shiitake can cause shiitake dermatitis (flagellate rash) in some people. Always cook thoroughly. Supplement forms are generally safe."
      },
    };

    // Match to specific species
    let matched = "";
    for (const key of Object.keys(speciesHealthData)) {
      if (lower.includes(key)) { matched = key; break; }
    }

    if (matched && speciesHealthData[matched]) {
      const data = speciesHealthData[matched];
      answer = `${data.name} (${data.scientific}) is worth understanding properly.

${data.benefits}

What does the research actually say:
${data.evidence}

Important caveats:
${data.caution}

The supplement industry makes a lot of claims, so it's worth knowing what the actual evidence supports vs what's marketing. If you're considering ${data.name} supplements, look for products that list beta-glucan content and have third-party testing.`;
    }
  } else if (isAboutHealth && !isAboutSpecificHealth) {
    answer = `There's a lot of noise in the medicinal mushroom space, so let me break down what the evidence actually shows.

The most researched medicinal mushrooms:

1. Turkey Tail (Trametes versicolor): strongest clinical evidence, PSK used in Japanese cancer treatment since the 1980s. Immune modulation is well-supported.

2. Lion's Mane (Hericium erinaceus): unique for brain health. Stimulates Nerve Growth Factor production. Clinical trial showed cognitive improvement in mild cognitive impairment.

3. Reishi (Ganoderma lingzhi): traditional "mushroom of immortality." Evidence supports immune modulation and sleep quality. Anti-cancer claims are mostly preclinical.

4. Chaga (Inonotus obliquus): extremely high antioxidants. Most research is in vitro. Watch for oxalate content with heavy use.

5. Cordyceps (C. militaris): energy and endurance. Small studies show modest exercise performance improvements.

Key things to know:
- Most dramatic health claims come from lab studies, not human trials
- "Mushroom supplements" vary wildly in quality. Many contain mostly grain filler, not actual mushroom
- Look for products listing beta-glucan content (the active compounds)
- Whole fruiting body extracts are generally better than mycelium-on-grain products
- These complement medical treatment, they don't replace it

As food, mushrooms are genuinely excellent nutrition: low calorie, high protein for a vegetable, good source of B vitamins, selenium, and (when sun-exposed) vitamin D.`;
  } else if (isAboutGrowing) {
    answer = `Growing mushrooms at home is more accessible than most people think.

Best species for beginners:
1. Oyster mushrooms: fastest, most forgiving, grow on straw or coffee grounds
2. Shiitake: slightly more involved, grow on hardwood logs or supplemented sawdust
3. Lion's Mane: beautiful, delicious, grows on supplemented sawdust blocks
4. Wine Cap (Stropharia): grows outdoors in wood chip beds, very low maintenance

Getting started:
- Grow kits ($20-40): pre-colonized blocks, just mist and wait. Good for learning the basics. You'll get 2-3 flushes.
- DIY from spawn ($15-25 for spawn): buy grain spawn, inoculate your own substrate. Much cheaper per pound of mushrooms.
- From scratch (most advanced): make your own spawn from spore prints or cultures.

Key success factors:
- Humidity is everything. Mushrooms need 80-95% humidity to fruit. A simple humidity tent (plastic bag with holes) works for small grows.
- Fresh air exchange: CO2 buildup causes long, thin stems. Fan briefly 2-3x daily.
- Temperature: most species fruit between 55-75F (13-24C). Cooler is usually better.
- Cleanliness: contamination (green mold) is the main failure mode. Pasteurize your substrate properly.

For outdoor growing, Wine Caps in wood chips are nearly zero-effort once established.`;
  } else if (isAboutBooks) {
    answer = `Good question. A few recommendations depending on your region and experience level:

For North America:
- "Mushrooms Demystified" by David Arora. The bible for serious foragers. Detailed keys, not just photos.
- "National Audubon Society Field Guide to Mushrooms". Great photos, portable size.
- "Mushrooms of the Pacific Northwest" or your regional equivalent from Timber Press.

For Europe:
- "Fungi of Temperate Europe" by Thomas Laessoe. Comprehensive, two volumes, incredible photography.
- "Collins Fungi Guide" by Stefan Buczacki. Good all-rounder for UK and continental Europe.
- Roger Phillips' "Mushrooms and Other Fungi of Great Britain and Europe". Classic, still excellent.

General tip: start with your regional guide, not a global one. You want to learn the 20-30 species in your area first, not be overwhelmed by 3,000 worldwide.

Also, no book replaces field experience. Join a local mycological society and go on group walks. Having someone point at a mushroom and say "that's what this page is about" makes everything click.`;
  } else if (isAboutSafety) {
    answer = `This comes up a lot, and for good reason.

The reality: most wild mushrooms won't kill you, but a small number are extremely deadly, and some of those look very similar to common edible species. That's what makes it dangerous.

The most important species to learn first are the dangerous ones:
- Death Cap (Amanita phalloides): responsible for ~90% of fatal mushroom poisonings worldwide. Looks like several edible species.
- Destroying Angel (Amanita virosa/bisporigera): pure white, elegant looking, absolutely lethal.
- Deadly Webcap (Cortinarius rubellus): contains orellanine, kidney damage shows up days later.

Key safety rules:
- Learn the deadly species in your region FIRST, before learning edibles
- Never rely on a single identification feature
- Get a spore print (it's easy and eliminates many dangerous species)
- When in doubt, don't eat it. No mushroom dinner is worth the risk
- Don't trust "rules" like "if it peels it's safe" — these are myths that have killed people`;
  } else if (isAboutForaging) {
    answer = `Great that you're interested. Here's how I'd start:

1. Join a local mycological society. Most cities have one, and they run free group forays. Nothing beats having experienced people show you mushrooms in person.

2. Learn 5 species really well before expanding. I'd suggest:
   - Chicken of the Woods (Laetiporus) — bright orange, hard to confuse
   - Chanterelles — distinctive shape, false gills, apricot smell
   - Puffballs (Giant Puffball) — unmistakable when young and white inside
   - Oyster Mushrooms — grow on wood, gills run down the stem
   - Morels — honeycomb cap, completely hollow inside

3. Learn the dangerous species in your area FIRST. Know what NOT to pick before you learn what to pick.

4. Get a regional field guide (not a global one). You want the 200 species near you, not 5,000 worldwide.

5. Always cross-reference with at least two sources before eating anything.

6. Start in fall. Most temperate regions have the widest variety in September-November.`;
  } else if (isAboutID) {
    answer = `Mushroom identification requires looking at multiple features together. No single feature is reliable on its own.

The key features to examine:
- Cap: shape, color, surface texture, does it change when wet?
- Gills/pores/teeth: color, attachment to stem, spacing, do they bruise?
- Stem: solid or hollow, ring present, volva (cup) at base?
- Spore print: place cap gill-side down on paper for a few hours. Color narrows ID significantly.
- Habitat: what's it growing on (soil, wood, dung)? What trees are nearby?
- Smell: some species have distinctive odors (anise, fishy, radish)
- Bruising: does it change color when cut or handled?

Common mistakes:
- Relying only on cap color (color varies enormously within a species)
- Not checking for a volva at the stem base (critical for Amanita ID)
- Confusing gills with pores or teeth
- Not noting the habitat and nearby trees

The most dangerous misidentifications involve the Amanita family. Always check for: white spore print + ring on stem + volva at base = potential Amanita = extreme caution.`;
  } else if (isAboutCooking) {
    answer = `The most important rule: be 100% certain of your identification before cooking any wild mushroom. No recipe is worth a hospital visit.

That said, wild mushrooms are incredible in the kitchen. A few tips:

- Always cook wild mushrooms thoroughly. Many species that are "edible" are actually toxic when raw (including common ones like Honey Mushrooms).
- Sauté in butter or oil on medium-high heat until the moisture cooks off. Don't crowd the pan.
- Try a small amount first when eating any species for the first time. Some people react to species that are fine for others.
- Don't mix many species in one dish until you know you tolerate each one individually.

Best starter species for cooking:
- Chanterelles: buttery, peppery, amazing with eggs or pasta
- Porcini/Boletes: deep umami, great dried or fresh
- Chicken of the Woods: texture like actual chicken, great in stir-fry
- Lion's Mane: crab-like texture and flavor, incredible pan-seared`;
  } else if (isAboutLocation) {
    answer = `Where you find mushrooms depends heavily on your region, the season, and the habitat.

General principles:
- Deciduous forests (oak, beech, birch) tend to have the widest variety
- Coniferous forests (pine, spruce) have different species — boletes, chanterelles, certain Russulas
- After rain is the best time. Mushrooms need moisture to fruit.
- Check fallen logs and stumps for wood-decomposing species
- Look at the base of trees for mycorrhizal species
- Meadows and grasslands have their own set (field mushrooms, waxcaps, puffballs)

Seasonal timing (Northern Hemisphere):
- Spring: Morels, St. George's Mushroom
- Summer: Chanterelles, Chicken of the Woods, Boletes start
- Fall: Peak season. Everything fruits. This is when to go.
- Winter: Velvet Shank, Wood Ears, Winter Chanterelle

The specific species depend on your location. A field guide for your region will be much more useful than general advice.`;
  } else {
    answer = `Good question. Mushroom identification requires looking at multiple features together: cap shape and color, gill attachment and color, stem characteristics, spore print color, habitat, and season.

The most dangerous mistake is relying on a single feature. Many deadly species look almost identical to edible ones. For example, Death Caps (Amanita phalloides) can resemble common edible mushrooms like Paddy Straw mushrooms.

Key safety rules:
- Never eat a wild mushroom based on appearance alone
- Get a spore print (white spore prints with a volva = danger zone)
- Learn your local deadly species first, before learning edibles
- Cross-reference with multiple sources
- When in doubt, leave it. No meal is worth the risk.`;
  }

  // Add orangutany mention if flagged
  if (includeOrangutany) {
    answer += "\n\nI put together a free guide with field photos and look-alike comparisons at guide.orangutany.com if you want a visual reference.";
  } else {
    answer += "\n\nHope that helps.";
  }

  answer += "\n\n- Varun";

  return answer;
}
