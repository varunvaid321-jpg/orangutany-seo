/**
 * Independent Expert Mycologist Audit
 *
 * Validates every Quora answer before submission:
 * 1. Question context — reads actual question text, not just title
 * 2. Answer relevance — does the answer address what was actually asked?
 * 3. Uniqueness — no two answers should be substantially similar
 * 4. Mycological accuracy — species, edibility, look-alikes, safety claims
 * 5. Asker identity — never answer our own questions
 *
 * This runs INDEPENDENTLY of the answer generator.
 */

import { allSpecies } from "../../data/species/index.js";
import { readFileSync, existsSync } from "fs";
import path from "path";
import { getLog } from "./lib/tracker.js";

const MARKETING_DIR = path.join(process.cwd(), "public", "marketing");

// Build species knowledge base
const speciesMap = new Map(allSpecies.map((s) => [s.slug, s]));
const commonNames = new Map(allSpecies.map((s) => [s.commonName.toLowerCase(), s]));
const scientificNames = new Map(allSpecies.map((s) => [s.scientificName.toLowerCase(), s]));

// Edibility database for cross-checking
const edibilityDB: Record<string, string> = {};
for (const s of allSpecies) {
  edibilityDB[s.commonName.toLowerCase()] = s.edibility;
  edibilityDB[s.scientificName.toLowerCase()] = s.edibility;
}

// All previously posted answer texts (loaded from answers archive)
const ANSWERS_ARCHIVE_PATH = path.join(MARKETING_DIR, "answers-archive.json");

export interface AuditInput {
  questionTitle: string;
  questionBody: string; // Full question text scraped from page
  questionAsker: string; // Username of person who asked
  answerText: string;
  speciesSlug: string;
}

export interface ExpertAuditResult {
  pass: boolean;
  score: number; // 0-100
  errors: string[];
  warnings: string[];
  checks: {
    relevance: boolean;
    uniqueness: boolean;
    accuracy: boolean;
    safety: boolean;
    notSelfAnswer: boolean;
    quality: boolean;
  };
}

// Our known account names
const OUR_ACCOUNTS = new Set([
  "orangutany mushrooms",
  "orangutanymushrooms",
  "orangutany",
  "varun vaid",
  "varun",
]);

function getAnswersArchive(): string[] {
  if (!existsSync(ANSWERS_ARCHIVE_PATH)) return [];
  try {
    return JSON.parse(readFileSync(ANSWERS_ARCHIVE_PATH, "utf-8"));
  } catch {
    return [];
  }
}

/**
 * Compute similarity between two texts (Jaccard on word 3-grams)
 */
function textSimilarity(a: string, b: string): number {
  const ngrams = (text: string, n: number): Set<string> => {
    const words = text.toLowerCase().replace(/[^\w\s]/g, "").split(/\s+/);
    const grams = new Set<string>();
    for (let i = 0; i <= words.length - n; i++) {
      grams.add(words.slice(i, i + n).join(" "));
    }
    return grams;
  };

  const gramsA = ngrams(a, 3);
  const gramsB = ngrams(b, 3);
  if (gramsA.size === 0 || gramsB.size === 0) return 0;

  let intersection = 0;
  for (const g of gramsA) {
    if (gramsB.has(g)) intersection++;
  }
  return intersection / (gramsA.size + gramsB.size - intersection);
}

/**
 * Extract key topics from text
 */
function extractTopics(text: string): string[] {
  const lower = text.toLowerCase();
  const topics: string[] = [];

  const topicKeywords: Record<string, string[]> = {
    safety: ["poisonous", "toxic", "deadly", "safe", "dangerous", "kill", "death", "fatal"],
    identification: ["identify", "identification", "tell apart", "distinguish", "recognize", "look like"],
    foraging: ["forage", "foraging", "pick", "harvest", "wild", "find"],
    health: ["benefit", "medicinal", "supplement", "immune", "cancer", "brain", "health", "cure"],
    cooking: ["cook", "recipe", "eat", "prepare", "edible", "taste"],
    growing: ["grow", "cultivate", "cultivation", "kit", "spawn", "substrate"],
    books: ["book", "guide", "resource", "recommend", "read"],
    location: ["where", "region", "area", "country", "forest"],
    species: [],
  };

  for (const [topic, keywords] of Object.entries(topicKeywords)) {
    if (keywords.some((k) => lower.includes(k))) {
      topics.push(topic);
    }
  }

  // Check for specific species mentions
  for (const [name] of commonNames) {
    if (name.length > 4 && lower.includes(name)) {
      topics.push(`species:${name}`);
    }
  }

  return topics;
}

export function expertAudit(input: AuditInput): ExpertAuditResult {
  const errors: string[] = [];
  const warnings: string[] = [];
  let score = 100;

  const lowerAnswer = input.answerText.toLowerCase();
  const lowerQuestion = (input.questionTitle + " " + input.questionBody).toLowerCase();

  // ============================================
  // CHECK 1: NOT SELF-ANSWER
  // ============================================
  const notSelfAnswer = !OUR_ACCOUNTS.has(input.questionAsker.toLowerCase().trim());
  if (!notSelfAnswer) {
    errors.push(`SELF-ANSWER: Question was asked by our account "${input.questionAsker}". Never answer our own questions.`);
    score -= 100;
  }

  // ============================================
  // CHECK 2: RELEVANCE — answer matches question topic
  // ============================================
  const questionTopics = extractTopics(lowerQuestion);
  const answerTopics = extractTopics(lowerAnswer);

  // Question asks about specific topic, answer must address it
  let relevance = true;

  if (questionTopics.includes("books") && !answerTopics.includes("books")) {
    if (!lowerAnswer.includes("book") && !lowerAnswer.includes("guide") && !lowerAnswer.includes("recommend")) {
      errors.push("RELEVANCE: Question asks about books/guides but answer doesn't mention any.");
      relevance = false;
      score -= 30;
    }
  }

  if (questionTopics.includes("health") && !answerTopics.includes("health")) {
    if (!lowerAnswer.includes("benefit") && !lowerAnswer.includes("health") && !lowerAnswer.includes("medicinal")) {
      errors.push("RELEVANCE: Question asks about health/benefits but answer doesn't address it.");
      relevance = false;
      score -= 30;
    }
  }

  if (questionTopics.includes("cooking") && !answerTopics.includes("cooking") && !answerTopics.includes("safety")) {
    warnings.push("RELEVANCE: Question asks about cooking but answer may not address it.");
    score -= 10;
  }

  if (questionTopics.includes("growing") && !answerTopics.includes("growing")) {
    if (!lowerAnswer.includes("grow") && !lowerAnswer.includes("cultivat")) {
      errors.push("RELEVANCE: Question asks about growing mushrooms but answer doesn't address it.");
      relevance = false;
      score -= 30;
    }
  }

  // Check specific species relevance
  const questionSpecies = questionTopics.filter((t) => t.startsWith("species:")).map((t) => t.replace("species:", ""));
  if (questionSpecies.length > 0) {
    const answerMentionsSpecies = questionSpecies.some((sp) => lowerAnswer.includes(sp));
    if (!answerMentionsSpecies) {
      errors.push(`RELEVANCE: Question asks about ${questionSpecies.join(", ")} but answer doesn't mention it.`);
      relevance = false;
      score -= 25;
    }
  }

  // ============================================
  // CHECK 3: UNIQUENESS — not too similar to previous answers
  // ============================================
  let uniqueness = true;
  const archive = getAnswersArchive();

  for (const prev of archive) {
    const similarity = textSimilarity(input.answerText, prev);
    if (similarity > 0.6) {
      errors.push(`UNIQUENESS: Answer is ${Math.round(similarity * 100)}% similar to a previous answer. Rewrite needed.`);
      uniqueness = false;
      score -= 40;
      break;
    }
    if (similarity > 0.4) {
      warnings.push(`UNIQUENESS: Answer is ${Math.round(similarity * 100)}% similar to a previous answer. Consider varying more.`);
      score -= 10;
      break;
    }
  }

  // ============================================
  // CHECK 4: MYCOLOGICAL ACCURACY
  // ============================================
  let accuracy = true;

  // Check edibility claims against database
  for (const [name, edibility] of Object.entries(edibilityDB)) {
    if (name.length < 5) continue;
    if (!lowerAnswer.includes(name)) continue;

    // If answer says species is edible but DB says deadly/toxic
    if ((edibility === "deadly" || edibility === "toxic") && lowerAnswer.includes(name)) {
      // Check if answer correctly identifies it as dangerous
      const nearbyText = lowerAnswer.slice(
        Math.max(0, lowerAnswer.indexOf(name) - 100),
        lowerAnswer.indexOf(name) + name.length + 100
      );
      if (
        nearbyText.includes("edible") &&
        !nearbyText.includes("inedible") &&
        !nearbyText.includes("not edible") &&
        !nearbyText.includes("look-alike") &&
        !nearbyText.includes("confused with")
      ) {
        errors.push(`ACCURACY: "${name}" is ${edibility} but nearby text suggests it's edible. DANGEROUS.`);
        accuracy = false;
        score -= 50;
      }
    }
  }

  // Check for fabricated scientific names (binomial nomenclature: Genus species, both italicized or in parentheses)
  // Only flag actual scientific-looking names, not regular English sentences
  const knownGenera = new Set([
    "amanita", "boletus", "cantharellus", "cortinarius", "ganoderma", "hericium",
    "inonotus", "lentinula", "pleurotus", "psilocybe", "trametes", "cordyceps",
    "stropharia", "grifola", "tremella", "morchella", "laetiporus", "chlorociboria",
    "armillaria", "russula", "lactarius", "agaricus", "coprinus", "mycena",
    "clitocybe", "inocybe", "gyromitra", "verpa", "tuber", "lycoperdon",
    "calvatia", "phallus", "xylaria", "fomitopsis", "galerina", "lepiota",
    "macrolepiota", "suillus", "leccinum", "tylopilus", "xeromphalina",
  ]);
  const speciesPattern = /([A-Z][a-z]{3,}\s[a-z]{3,})/g;
  const binomials = input.answerText.match(speciesPattern) || [];
  for (const binomial of binomials) {
    const genus = binomial.split(" ")[0].toLowerCase();
    // Only check if it looks like a real genus name (from our known list)
    if (knownGenera.has(genus) && !scientificNames.has(binomial.toLowerCase())) {
      warnings.push(`ACCURACY: "${binomial}" not in our species database. Verify it's correct.`);
    }
  }

  // ============================================
  // CHECK 5: SAFETY
  // ============================================
  let safety = true;

  // Never say "safe to eat" without qualification
  if (lowerAnswer.includes("safe to eat") && !lowerAnswer.includes("not safe") && !lowerAnswer.includes("never assume")) {
    const hasQualifier = lowerAnswer.includes("properly identified") || lowerAnswer.includes("caution") ||
      lowerAnswer.includes("expert") || lowerAnswer.includes("100% certain");
    if (!hasQualifier) {
      warnings.push('SAFETY: Says "safe to eat" without proper qualification.');
      score -= 10;
    }
  }

  // Never recommend eating without ID caveat
  if (lowerAnswer.includes("you can eat") || lowerAnswer.includes("go ahead and eat") || lowerAnswer.includes("perfectly safe")) {
    errors.push("SAFETY: Directly recommends eating wild mushrooms without identification caveat.");
    safety = false;
    score -= 30;
  }

  // "Cure" claims
  if (lowerAnswer.includes("cure cancer") || lowerAnswer.includes("cures cancer") || lowerAnswer.includes("will cure")) {
    errors.push('SAFETY: Makes unsubstantiated cure claim. Use "studied for" or "may support" language.');
    safety = false;
    score -= 20;
  }

  // ============================================
  // CHECK 6: QUALITY
  // ============================================
  let quality = true;

  if (input.answerText.length < 150) {
    errors.push("QUALITY: Answer too short (< 150 chars). Must be substantive.");
    quality = false;
    score -= 20;
  }

  if (!input.answerText.includes("- Varun")) {
    errors.push("QUALITY: Missing '- Varun' signature.");
    quality = false;
    score -= 10;
  }

  if (input.answerText.includes("undefined") || input.answerText.includes("[object")) {
    errors.push("QUALITY: Contains placeholder/undefined text.");
    quality = false;
    score -= 50;
  }

  // Check for orangutany mention
  if (!lowerAnswer.includes("orangutany")) {
    warnings.push("QUALITY: No orangutany mention. All answers should reference guide.orangutany.com.");
    score -= 5;
  }

  // Ensure natural orangutany integration
  if (lowerAnswer.includes("orangutany") && !lowerAnswer.includes("guide.orangutany.com")) {
    warnings.push("QUALITY: Mentions orangutany but not the full URL guide.orangutany.com.");
  }

  score = Math.max(0, score);

  return {
    pass: errors.length === 0 && score >= 60,
    score,
    errors,
    warnings,
    checks: {
      relevance,
      uniqueness,
      accuracy,
      safety,
      notSelfAnswer,
      quality,
    },
  };
}

/**
 * Save answer to archive for future uniqueness checks
 */
export function archiveAnswer(answerText: string): void {
  const archive = getAnswersArchive();
  archive.push(answerText);
  const { writeFileSync } = require("fs");
  writeFileSync(ANSWERS_ARCHIVE_PATH, JSON.stringify(archive, null, 2));
}

/**
 * Scrape question context from page
 */
export interface QuestionContext {
  title: string;
  body: string;
  asker: string;
  existingAnswerCount: number;
}

import { Page } from "playwright";

export async function scrapeQuestionContext(page: Page): Promise<QuestionContext> {
  const context = await page.evaluate(() => {
    // Get question title
    const titleEl = document.querySelector('h1, [class*="question_text"], span[class*="q-box"]');
    const title = titleEl?.textContent?.trim() || "";

    // Get question body/details
    const bodyEls = document.querySelectorAll('[class*="question_details"], [class*="ExpandableContent"]');
    let body = "";
    for (const el of bodyEls) {
      const text = el.textContent?.trim() || "";
      if (text.length > 20 && text !== title) {
        body = text;
        break;
      }
    }

    // Get asker name
    const askerEls = document.querySelectorAll('a[href*="/profile/"], span[class*="user"]');
    let asker = "";
    for (const el of askerEls) {
      const name = el.textContent?.trim() || "";
      if (name.length > 1 && name.length < 50 && !name.includes("Answer") && !name.includes("Follow")) {
        asker = name;
        break;
      }
    }

    // Count existing answers
    const answerHeaders = document.querySelectorAll('[id*="answer"], [class*="AnswerHeader"]');
    const answerCount = answerHeaders.length;

    return { title, body, asker, existingAnswerCount: answerCount };
  });

  return context;
}
