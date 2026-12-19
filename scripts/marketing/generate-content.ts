/**
 * Content Bank Generator
 *
 * Remixes species data into platform-specific content.
 * Run: npx tsx scripts/marketing/generate-content.ts
 */

import { allSpecies } from "../../data/species/index.js";
import { writeFileSync } from "fs";
import path from "path";

const OUT = path.join(process.cwd(), "public", "marketing", "content-bank.json");

const quoraOpeners = [
  "Great question.",
  "This comes up a lot in foraging circles.",
  "Short answer first, then details.",
  "I've seen this confusion before.",
  "Worth being careful here.",
];

const fbHooks = [
  (name: string) => `Most people walk right past ${name} without realizing what it is.`,
  (name: string) => `${name} is one of those mushrooms every forager should recognize.`,
  (name: string) => `Quick ID tip for ${name} that most guides skip.`,
  (name: string) => `Found ${name} on a recent walk. Here's what to look for.`,
  (name: string) => `${name}: what most people get wrong about this one.`,
];

const dangerHooks = [
  (name: string) => `${name} sends more people to the ER than almost any other mushroom.`,
  (name: string) => `If you see ${name}, do not touch it. Here's why.`,
  (name: string) => `${name} looks harmless. It's not.`,
];

function pick<T>(arr: T[]): T {
  return arr[Math.floor(Math.random() * arr.length)];
}

function buildQuoraAnswers(s: typeof allSpecies[0]) {
  const answers: Array<{ question: string; answer: string; link: string }> = [];
  const link = `https://guide.orangutany.com/mushrooms/${s.slug}`;

  // Build from seoQueries
  const questions = s.seoQueries?.slice(0, 3) || [];
  for (const q of questions) {
    const opener = pick(quoraOpeners);
    const idTips: string[] = [];
    if (s.identification?.cap) idTips.push(`Cap: ${s.identification.cap.slice(0, 120)}`);
    if (s.identification?.gills) idTips.push(`Gills: ${s.identification.gills.slice(0, 120)}`);
    if (s.identification?.stem) idTips.push(`Stem: ${s.identification.stem.slice(0, 120)}`);

    const lookAlikeWarning = s.lookAlikes?.length
      ? `\n\nWatch out for confusion with ${s.lookAlikes.slice(0, 2).map((l) => l.name).join(" and ")}. ${s.lookAlikes[0]?.distinction || ""}`
      : "";

    const safetyNote =
      s.edibility === "deadly" || s.edibility === "toxic"
        ? `\n\nSafety note: ${s.commonName} is ${s.edibility}. ${s.edibilityNote || "Do not consume under any circumstances."}`
        : s.edibility === "edible-with-caution"
          ? `\n\nNote: ${s.commonName} is edible with caution. ${s.edibilityNote || "Proper identification is essential."}`
          : "";

    const answer = `${opener}\n\n${s.commonName} (${s.scientificName}) ${s.summary?.slice(0, 200) || ""}\n\nKey ID features:\n${idTips.join("\n")}${lookAlikeWarning}${safetyNote}\n\nThere's a detailed breakdown with field photos and look-alike comparisons at guide.orangutany.com if you want to double-check your ID.`;

    answers.push({ question: q, answer, link });
  }

  return answers;
}

function buildFacebookPosts(s: typeof allSpecies[0]) {
  const posts: Array<{ type: string; text: string; link: string; image: string }> = [];
  const link = `https://guide.orangutany.com/mushrooms/${s.slug}`;
  const heroImage = s.images?.[0]?.filename || "";

  // Species spotlight
  const isDangerous = s.edibility === "deadly" || s.edibility === "toxic";
  const hookFn = isDangerous ? pick(dangerHooks) : pick(fbHooks);
  const hook = hookFn(s.commonName);

  const funFact = s.funFacts?.[0] || "";
  const text = `${hook}\n\n${funFact}\n\n${s.edibility === "edible" ? "Edible" : s.edibility === "deadly" ? "DEADLY" : s.edibility === "toxic" ? "TOXIC" : s.edibility?.replace(/-/g, " ").toUpperCase() || ""} - know before you forage.\n\nFull guide with photos: ${link}`;

  posts.push({ type: "spotlight", text, link, image: heroImage });

  // Fun fact post (no link - for groups)
  if (s.funFacts && s.funFacts.length > 1) {
    const fact = s.funFacts[1];
    posts.push({
      type: "fun-fact",
      text: `${s.commonName} (${s.scientificName})\n\n${fact}\n\n#mushrooms #mycology #foraging`,
      link: "",
      image: heroImage,
    });
  }

  return posts;
}

function buildTikTokScripts(s: typeof allSpecies[0]) {
  const scripts: Array<{ type: string; script: string; images: string[] }> = [];
  const images = s.images?.slice(0, 4).map((i) => i.filename) || [];

  if (s.edibility === "deadly" || s.edibility === "toxic") {
    scripts.push({
      type: "danger",
      script: `[HOOK - 1s] "This mushroom kills."\n[PHOTO 1 - 3s] Show ${s.commonName} hero photo\n[TEXT - 3s] "${s.commonName} (${s.scientificName})"\n[FACT - 4s] "${s.funFacts?.[0] || s.edibilityNote || ""}"\n[LOOK-ALIKE - 3s] "Often confused with: ${s.lookAlikes?.[0]?.name || "similar species"}"\n[CTA - 2s] "Follow for more mushroom safety. Full guide at orangutany.com"`,
      images,
    });
  }

  if (s.lookAlikes && s.lookAlikes.length > 0) {
    scripts.push({
      type: "look-alike",
      script: `[HOOK - 1s] "Same or different?"\n[PHOTO 1 - 3s] Show ${s.commonName}\n[PHOTO 2 - 3s] Show ${s.lookAlikes[0].name}\n[REVEAL - 4s] "${s.lookAlikes[0].distinction || "One key difference"}"\n[CTA - 2s] "Save this. Could save your life."`,
      images,
    });
  }

  // Did you know
  if (s.funFacts && s.funFacts.length > 0) {
    scripts.push({
      type: "did-you-know",
      script: `[HOOK - 1s] "Did you know?"\n[PHOTO - 4s] Show ${s.commonName}\n[FACT - 5s] "${s.funFacts[0]}"\n[CTA - 2s] "Follow for daily mushroom facts"`,
      images,
    });
  }

  return scripts;
}

// Generate
console.log(`Generating content bank from ${allSpecies.length} species...`);

const bank = allSpecies.map((s) => ({
  slug: s.slug,
  commonName: s.commonName,
  scientificName: s.scientificName,
  edibility: s.edibility,
  quora: buildQuoraAnswers(s),
  facebook: buildFacebookPosts(s),
  tiktok: buildTikTokScripts(s),
}));

writeFileSync(OUT, JSON.stringify(bank, null, 2));

const quoraCount = bank.reduce((n, b) => n + b.quora.length, 0);
const fbCount = bank.reduce((n, b) => n + b.facebook.length, 0);
const ttCount = bank.reduce((n, b) => n + b.tiktok.length, 0);

console.log(`Done! ${bank.length} species processed.`);
console.log(`  Quora answers: ${quoraCount}`);
console.log(`  Facebook posts: ${fbCount}`);
console.log(`  TikTok scripts: ${ttCount}`);
console.log(`Output: ${OUT}`);
