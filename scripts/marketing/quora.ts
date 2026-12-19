/**
 * Quora Marketing Automation
 *
 * Usage:
 *   npx tsx scripts/marketing/quora.ts login
 *   npx tsx scripts/marketing/quora.ts find-questions
 *   npx tsx scripts/marketing/quora.ts answer --batch 2
 *   npx tsx scripts/marketing/quora.ts status
 */

import { chromium } from "playwright";
import { readFileSync, writeFileSync, existsSync } from "fs";
import path from "path";
import { loadCookies, saveCookies, hasCookies } from "./lib/cookies.js";
import { sleep, randomDelay, humanType, humanScroll } from "./lib/anti-spam.js";
import { addLogEntry, todayCount, weekCount, getLog } from "./lib/tracker.js";
import { auditAnswer, generateGeneralAnswer } from "./quora-audit.js";
import { expertAudit, scrapeQuestionContext, archiveAnswer } from "./quora-expert-audit.js";

const MARKETING_DIR = path.join(process.cwd(), "public", "marketing");
const QUESTIONS_PATH = path.join(MARKETING_DIR, "quora-questions.json");
const CONTENT_BANK_PATH = path.join(MARKETING_DIR, "content-bank.json");

interface QuoraQuestion {
  url: string;
  title: string;
  matched_species: string;
  answered: boolean;
}

async function login() {
  console.log("Opening Quora login page...");
  console.log("Log in manually, then press Enter in this terminal.\n");

  const browser = await chromium.launch({ headless: false });
  const context = await browser.newContext({ viewport: { width: 1280, height: 800 } });
  const page = await context.newPage();

  await page.goto("https://www.quora.com/");
  await sleep(2000);

  process.stdout.write("Press Enter after you've logged in... ");
  await new Promise<void>((resolve) => {
    process.stdin.once("data", () => resolve());
  });

  await saveCookies(context, "quora");
  console.log("Cookies saved!");
  await browser.close();
}

async function findQuestions() {
  if (!hasCookies("quora")) {
    console.log("No cookies. Run: npx tsx scripts/marketing/quora.ts login");
    return;
  }

  const browser = await chromium.launch({ headless: false, slowMo: 50 });
  const context = await browser.newContext({ viewport: { width: 1280, height: 800 } });
  await loadCookies(context, "quora");
  const page = await context.newPage();

  // Load content bank for search queries
  const bank = JSON.parse(readFileSync(CONTENT_BANK_PATH, "utf-8"));

  // Search queries — broad coverage to find 100+ questions
  const searchQueries = [
    "how to identify wild mushrooms",
    "is this mushroom poisonous",
    "mushroom identification guide",
    "edible wild mushrooms",
    "death cap mushroom how to identify",
    "mushroom foraging beginners",
    "poisonous mushroom look alikes",
    "how to tell if a mushroom is safe to eat",
    "fly agaric poisonous",
    "chanterelle vs jack o lantern",
    "hen of the woods identification",
    "morel mushroom identification",
    "lion's mane mushroom where to find",
    "destroying angel mushroom",
    "psilocybin mushroom identification",
    "best mushroom foraging books",
    "mushroom spore print how to",
    "can you eat mushrooms from your yard",
    "mushroom poisoning symptoms",
    "turkey tail mushroom identification",
    "chicken of the woods safe to eat",
    "oyster mushroom vs angel wing",
    "amanita muscaria effects",
    "reishi mushroom where to find wild",
    "boletus edulis identification",
    "mushroom hunting tips",
    "mycology beginner guide",
    "wild mushroom cooking safety",
    "mushroom foraging near me",
    "how to start mushroom foraging",
    "most dangerous mushrooms in north america",
    "mushroom identification app accuracy",
    "false morel vs true morel",
    "matsutake mushroom identification",
    "chaga mushroom identification",
    "puffball mushroom edible",
    "mushroom season when to forage",
    "fungi vs mushroom difference",
    "mushroom growing on tree identification",
    "white mushroom in yard poisonous",
    "mushroom foraging equipment",
    "how to preserve wild mushrooms",
    "mushroom cultivation vs foraging",
    "medicinal mushrooms identification",
    "fairy ring mushroom edible",
    // High-traffic health/supplement queries
    "turkey tail mushroom benefits",
    "turkey tail mushroom cancer",
    "turkey tail mushroom immune system",
    "reishi mushroom benefits",
    "reishi mushroom supplement vs wild",
    "reishi mushroom side effects",
    "lion's mane mushroom brain benefits",
    "lion's mane mushroom memory",
    "lion's mane vs adderall",
    "chaga mushroom benefits",
    "chaga mushroom tea how to make",
    "cordyceps mushroom benefits",
    "cordyceps mushroom energy",
    "medicinal mushrooms which ones to take",
    "mushroom supplements worth it",
    "mushroom coffee benefits",
    "adaptogenic mushrooms what are they",
    "best mushroom supplement for anxiety",
    "best mushroom supplement for immune system",
    "shiitake mushroom health benefits",
    "maitake mushroom benefits",
    "mushroom extract vs whole mushroom",
    "are mushroom supplements safe",
    "mushroom powder vs capsules",
    "paul stamets mushroom stack",
    "functional mushrooms what are they",
    "mushroom nootropics do they work",
    "can mushrooms cure cancer",
    "mushroom beta glucans benefits",
    "best mushrooms for gut health",
    "tremella mushroom skin benefits",
    "mushroom for depression",
    "psilocybin microdosing benefits",
    "amanita muscaria microdosing",
    "how to grow mushrooms at home",
    "mushroom growing kit worth it",
    "oyster mushroom health benefits",
    "enoki mushroom benefits",
    "mushroom nutrition facts",
    "vitamin d mushrooms sunlight",
  ];

  // Also add species-specific queries from content bank
  const speciesQueries = bank
    .filter((s: any) => s.quora.length > 0)
    .slice(0, 20)
    .map((s: any) => s.quora[0].question);

  const allQueries = [...searchQueries, ...speciesQueries];
  const found: QuoraQuestion[] = existsSync(QUESTIONS_PATH)
    ? JSON.parse(readFileSync(QUESTIONS_PATH, "utf-8"))
    : [];
  const existingUrls = new Set(found.map((q) => q.url));

  console.log(`Searching ${allQueries.length} queries on Quora...\n`);

  for (const query of allQueries) {
    console.log(`Searching: "${query}"`);

    await page.goto(`https://www.quora.com/search?q=${encodeURIComponent(query)}`, {
      waitUntil: "domcontentloaded", timeout: 60000,
    });
    await sleep(3000);
    await humanScroll(page, 2);

    // Find question links
    const links = await page.locator('a[href*="/"]').evaluateAll((els) =>
      els
        .map((el) => ({
          url: (el as HTMLAnchorElement).href,
          title: el.textContent?.trim() || "",
        }))
        .filter(
          (l) =>
            l.url.includes("quora.com/") &&
            !l.url.includes("/search") &&
            !l.url.includes("/profile") &&
            !l.url.includes("/topic") &&
            !l.url.includes("/answer") &&
            l.title.length > 20 &&
            l.title.includes("?")
        )
    );

    // Match questions to our species
    for (const link of links.slice(0, 5)) {
      if (existingUrls.has(link.url)) continue;

      // Try to match to a specific species by name
      const lowerTitle = link.title.toLowerCase();
      let matchedSpecies = "general";
      for (const s of bank) {
        if (
          lowerTitle.includes(s.commonName.toLowerCase()) ||
          lowerTitle.includes(s.scientificName.toLowerCase())
        ) {
          matchedSpecies = s.slug;
          break;
        }
      }

      if (lowerTitle.includes("mushroom") || lowerTitle.includes("fungi") || lowerTitle.includes("foraging") || matchedSpecies !== "general") {
        found.push({
          url: link.url,
          title: link.title,
          matched_species: matchedSpecies || "general",
          answered: false,
        });
        existingUrls.add(link.url);
        console.log(`  Found: ${link.title.slice(0, 80)}`);
      }
    }

    await randomDelay(5, 12);
  }

  writeFileSync(QUESTIONS_PATH, JSON.stringify(found, null, 2));
  console.log(`\nSaved ${found.length} questions to ${QUESTIONS_PATH}`);

  await saveCookies(context, "quora");
  await browser.close();
}

async function answerQuestions(batchSize: number) {
  if (!hasCookies("quora")) {
    console.log("No cookies. Run: npx tsx scripts/marketing/quora.ts login");
    return;
  }

  // Rate limiting
  const today = todayCount("quora");
  const week = weekCount("quora");
  if (today >= 5) {
    console.log(`Already posted ${today} answers today. Max 5/day (spam prevention). Try tomorrow.`);
    return;
  }
  if (week >= 25) {
    console.log(`Already posted ${week} answers this week. Max 25/week. Try next week.`);
    return;
  }

  const remaining = Math.min(batchSize, 5 - today);

  if (!existsSync(QUESTIONS_PATH)) {
    console.log("No questions found. Run: npx tsx scripts/marketing/quora.ts find-questions");
    return;
  }

  const questions: QuoraQuestion[] = JSON.parse(readFileSync(QUESTIONS_PATH, "utf-8"));
  const bank = JSON.parse(readFileSync(CONTENT_BANK_PATH, "utf-8"));
  const unanswered = questions.filter((q) => !q.answered);

  if (unanswered.length === 0) {
    console.log("All questions answered! Run find-questions again.");
    return;
  }

  // Take more than needed since some will be skipped
  const batch = unanswered.slice(0, remaining * 3);
  console.log(`Attempting up to ${batch.length} questions to get ${remaining} answers (${today} already today, ${week} this week)\n`);

  const browser = await chromium.launch({ headless: false, slowMo: 50 });
  const context = await browser.newContext({ viewport: { width: 1280, height: 800 } });
  await loadCookies(context, "quora");
  const page = await context.newPage();

  // First, do some natural browsing (upvote a few things)
  console.log("Browsing naturally first...");
  await page.goto("https://www.quora.com/", { waitUntil: "domcontentloaded", timeout: 60000 });
  await sleep(3000);
  await humanScroll(page, 4);
  await randomDelay(10, 20);

  let successCount = 0;
  let skipped = 0;

  for (const q of batch) {
    if (successCount >= remaining) break;

    console.log(`\n[${successCount + 1}/${remaining}] ${q.title.slice(0, 80)}`);
    console.log(`  URL: ${q.url}`);

    // 50% include orangutany mention to avoid spam detection
    const includeOrangutany = Math.random() < 0.5;
    let answerText = "";

    // === DUPLICATE GUARD: never answer the same question twice ===
    const allPostedUrls = new Set(
      getLog()
        .filter((e) => e.platform === "quora" && e.content_type === "answer")
        .map((e) => (e.url || "").split("?")[0])
    );
    const thisBase = (q.url || "").split("?")[0];
    if (allPostedUrls.has(thisBase)) {
      console.log("  Already answered (duplicate guard), skipping");
      q.answered = true;
      writeFileSync(QUESTIONS_PATH, JSON.stringify(questions, null, 2));
      skipped++;
      continue;
    }

    // Skip unanswered question pages (different UI, editor doesn't load)
    if (q.url.includes("/unanswered/")) {
      console.log("  Skipping unanswered question (different UI)");
      skipped++;
      continue;
    }

    // Navigate to question
    await page.goto(q.url, { waitUntil: "domcontentloaded", timeout: 60000 });
    await sleep(4000);
    await humanScroll(page, 2);

    // === SCRAPE QUESTION CONTEXT from the actual page ===
    const qContext = await scrapeQuestionContext(page);
    console.log(`  Asker: "${qContext.asker}" | Existing answers: ${qContext.existingAnswerCount}`);
    if (qContext.body) console.log(`  Body: ${qContext.body.slice(0, 100)}...`);

    // === CHECK: Not our own question ===
    const ourNames = ["orangutany mushrooms", "orangutanymushrooms", "orangutany", "varun vaid", "varun"];
    if (ourNames.includes(qContext.asker.toLowerCase().trim())) {
      console.log("  OUR QUESTION — skipping (never answer our own questions)");
      skipped++;
      continue;
    }

    // === GENERATE UNIQUE ANSWER adapted to actual question context ===
    // Use both title AND body to understand what's really being asked
    const fullQuestion = `${q.title} ${qContext.body}`.trim();

    // Re-generate answer using full question context for better relevance
    answerText = generateGeneralAnswer(fullQuestion || q.title, includeOrangutany);

    // If species-specific, override with species content
    if (q.matched_species !== "general") {
      const species = bank.find((s: any) => s.slug === q.matched_species);
      if (species && species.quora.length > 0) {
        answerText = species.quora[0].answer
          .replace(/There's a detailed breakdown with field photos and look-alike comparisons at guide\.orangutany\.com.*/gi,
            "I put together a free guide with field photos and look-alike comparisons at guide.orangutany.com if you want to double-check.")
          .replace(/\n\n\n+/g, "\n\n")
          .trim();
        answerText += "\n\n- Varun";
      }
    }

    // Add variation to prevent duplicate answers — prepend a unique opener based on question
    const openers = [
      `This is a question I get a lot.`,
      `Worth addressing properly.`,
      `Let me share what I know from field experience.`,
      `There's a lot of misinformation on this topic.`,
      `This deserves a thorough answer.`,
      `I've spent years in the field on this.`,
      `Great question, and the answer matters for safety.`,
      `Let me break this down based on what actually works.`,
      `Happy to share some real-world perspective here.`,
      `This is important to get right.`,
    ];
    const openerIdx = (successCount + q.title.length) % openers.length;
    answerText = openers[openerIdx] + "\n\n" + answerText;

    // === EXPERT AUDIT ===
    const expertResult = expertAudit({
      questionTitle: q.title,
      questionBody: qContext.body,
      questionAsker: qContext.asker,
      answerText,
      speciesSlug: q.matched_species,
    });

    console.log(`  Audit score: ${expertResult.score}/100`);
    if (expertResult.errors.length > 0) {
      expertResult.errors.forEach((e) => console.log(`    ERROR: ${e}`));
    }
    if (expertResult.warnings.length > 0) {
      expertResult.warnings.forEach((w) => console.log(`    WARN: ${w}`));
    }

    if (!expertResult.pass) {
      console.log("  EXPERT AUDIT FAILED — skipping");
      skipped++;
      continue;
    }

    // Click "Answer" button — try multiple selectors
    let editorOpened = false;
    for (const answerSel of [
      'button:has-text("Answer")',
      'a:has-text("Answer")',
      '[data-functional-selector="answer-button"]',
      'div[role="button"]:has-text("Answer")',
    ]) {
      const answerBtn = page.locator(answerSel).first();
      if (await answerBtn.isVisible({ timeout: 3000 }).catch(() => false)) {
        await answerBtn.click();
        await sleep(2000);
        editorOpened = true;
        break;
      }
    }

    if (!editorOpened) {
      console.log("  Could not find Answer button, skipping");
      skipped++;
      continue;
    }

    // Find the answer editor — try multiple selectors
    let editor = null;
    for (const edSel of [
      '[contenteditable="true"][data-placeholder]',
      'div[role="textbox"][contenteditable="true"]',
      '[contenteditable="true"]',
      '.q-box.qu-borderAll textarea',
    ]) {
      const el = page.locator(edSel).first();
      if (await el.isVisible({ timeout: 3000 }).catch(() => false)) {
        editor = el;
        break;
      }
    }

    if (!editor) {
      console.log("  Could not find editor, skipping");
      skipped++;
      continue;
    }

    // === SELECT CREDENTIAL: "Forager, orangutany.com" (already exists on account) ===
    try {
      // Click the credential area above the editor (shows current credential or default)
      const credArea = page.locator(
        '[class*="credential"], [data-functional-selector*="credential"], ' +
        'span:has-text("Lived in"), span:has-text("Lives in"), span:has-text("Knows about"), ' +
        'span:has-text("Add credential"), button:has-text("credential")'
      ).first();

      if (await credArea.isVisible({ timeout: 2000 }).catch(() => false)) {
        await credArea.click();
        await sleep(1500);

        // Select the existing "Forager" credential from the dropdown
        let credSelected = false;
        for (const sel of [
          'div:has-text("Forager")',
          'span:has-text("Forager")',
          '[role="option"]:has-text("Forager")',
          '[role="menuitem"]:has-text("Forager")',
          'li:has-text("Forager")',
          'button:has-text("Forager")',
        ]) {
          const option = page.locator(sel).first();
          if (await option.isVisible({ timeout: 1500 }).catch(() => false)) {
            await option.click();
            await sleep(1000);
            credSelected = true;
            console.log("  Credential: Forager, orangutany.com");
            break;
          }
        }

        if (!credSelected) {
          // Close the dropdown if nothing matched — press Escape and continue
          await page.keyboard.press("Escape");
          await sleep(500);
          console.log("  Could not find Forager credential in dropdown");
        }
      }
    } catch {
      console.log("  Credential selection skipped");
    }

    await editor.click();
    await sleep(500);

    // Type the answer with human-like speed
    const paragraphs = answerText.split("\n\n");
    for (let i = 0; i < paragraphs.length; i++) {
      await page.keyboard.type(paragraphs[i], { delay: 15 });
      if (i < paragraphs.length - 1) {
        await page.keyboard.press("Enter");
        await page.keyboard.press("Enter");
      }
      await sleep(Math.random() * 1000 + 500);
    }

    await sleep(2000);

    // Submit
    let submitted = false;
    for (const subSel of [
      'button:has-text("Submit")',
      'button:has-text("Post")',
      'button[type="submit"]',
      'div[role="button"]:has-text("Submit")',
    ]) {
      const submitBtn = page.locator(subSel).first();
      if (await submitBtn.isVisible({ timeout: 3000 }).catch(() => false)) {
        await submitBtn.click();
        await sleep(3000);
        submitted = true;
        break;
      }
    }

    if (submitted) {
      q.answered = true;
      writeFileSync(QUESTIONS_PATH, JSON.stringify(questions, null, 2));
      successCount++;

      addLogEntry({
        id: `quora-${new Date().toISOString().slice(0, 10)}-${q.matched_species}-${successCount}`,
        platform: "quora",
        species: q.matched_species,
        content_type: "answer",
        url: q.url,
        posted_at: new Date().toISOString(),
        has_link: answerText.includes("orangutany"),
      });

      // Archive answer for future uniqueness checks
      archiveAnswer(answerText);

      console.log("  Posted!");
    } else {
      console.log("  Could not find submit button, skipping");
      skipped++;
    }

    await randomDelay(600, 900); // 10-15 min between answers (spam prevention)
  }

  await saveCookies(context, "quora");
  await browser.close();

  const answered = questions.filter((q) => q.answered).length;
  console.log(`\nDone! ${successCount} posted, ${skipped} skipped. ${answered}/${questions.length} total answered.`);
}

// 10 thoughtful questions to post as new threads on Quora
const NEW_QUESTIONS = [
  "What are the most commonly misidentified mushrooms that lead to poisoning?",
  "How accurate are mushroom identification apps, and should foragers trust them?",
  "What's the safest way to start foraging for wild mushrooms as a complete beginner?",
  "Why do some edible mushrooms have deadly look-alikes, and how did this evolve?",
  "What mushroom species should every North American forager learn to recognize first?",
  "How do experienced foragers verify a mushroom ID before eating it?",
  "What are the early symptoms of mushroom poisoning and when should you go to the ER?",
  "Are there any reliable visual rules for telling poisonous mushrooms from edible ones?",
  "What role do mushrooms play in forest ecosystems beyond just decomposition?",
  "How is climate change affecting wild mushroom distribution and foraging seasons?",
];

async function postQuestions(count: number) {
  if (!hasCookies("quora")) {
    console.log("No cookies. Run: npx tsx scripts/marketing/quora.ts login");
    return;
  }

  const browser = await chromium.launch({ headless: false, slowMo: 100 });
  const context = await browser.newContext({ viewport: { width: 1280, height: 800 } });
  await loadCookies(context, "quora");
  const page = await context.newPage();

  // Check which questions we've already posted
  const posted = getLog()
    .filter((e) => e.platform === "quora" && e.content_type === "question")
    .map((e) => e.species || "");

  const toPost = NEW_QUESTIONS.filter((_, i) => !posted.includes(`new-q-${i}`)).slice(0, count);

  if (toPost.length === 0) {
    console.log("All 10 questions already posted!");
    await browser.close();
    return;
  }

  console.log(`Posting ${toPost.length} new questions...\n`);

  for (const question of toPost) {
    const idx = NEW_QUESTIONS.indexOf(question);
    console.log(`[${idx + 1}/10] ${question}`);

    // Navigate to Quora and click "Add question"
    await page.goto("https://www.quora.com/", { waitUntil: "domcontentloaded", timeout: 60000 });
    await sleep(3000);

    // Click "Add question" button
    let questionFormOpened = false;
    for (const sel of [
      'button:has-text("Add question")',
      'div[role="button"]:has-text("Add question")',
      '[aria-label="Add question"]',
      'a:has-text("Add question")',
    ]) {
      const btn = page.locator(sel).first();
      if (await btn.isVisible({ timeout: 3000 }).catch(() => false)) {
        await btn.click();
        await sleep(2000);
        questionFormOpened = true;
        break;
      }
    }

    if (!questionFormOpened) {
      console.log("  Could not find 'Add question' button, skipping");
      continue;
    }

    // Type the question
    const questionInput = page.locator('[contenteditable="true"], textarea, input[placeholder*="question" i]').first();
    if (await questionInput.isVisible({ timeout: 3000 }).catch(() => false)) {
      await questionInput.click();
      await sleep(300);
      await page.keyboard.type(question, { delay: 25 });
      await sleep(1500);

      // Click "Add question" submit button
      let submitted = false;
      for (const sel of [
        'button:has-text("Add question")',
        'div[role="button"]:has-text("Add question")',
        'button:has-text("Submit")',
      ]) {
        const btn = page.locator(sel).first();
        if (await btn.isVisible({ timeout: 2000 }).catch(() => false)) {
          await btn.click();
          await sleep(3000);
          submitted = true;
          break;
        }
      }

      if (submitted) {
        addLogEntry({
          id: `quora-q-${new Date().toISOString().slice(0, 10)}-${idx}`,
          platform: "quora",
          species: `new-q-${idx}`,
          content_type: "question",
          url: page.url(),
          posted_at: new Date().toISOString(),
          has_link: false,
        });
        console.log("  Posted!");
      } else {
        console.log("  Could not submit question");
      }
    } else {
      console.log("  Could not find question input");
    }

    await randomDelay(120, 300); // 2-5 min between questions
  }

  await saveCookies(context, "quora");
  await browser.close();
  console.log("\nDone posting questions!");
}

function status() {
  const today = todayCount("quora");
  const week = weekCount("quora");
  const questions: QuoraQuestion[] = existsSync(QUESTIONS_PATH)
    ? JSON.parse(readFileSync(QUESTIONS_PATH, "utf-8"))
    : [];
  const answered = questions.filter((q) => q.answered).length;

  console.log("Quora Status:");
  console.log(`  Questions found: ${questions.length}`);
  console.log(`  Answered: ${answered}`);
  console.log(`  Remaining: ${questions.length - answered}`);
  console.log(`  Today: ${today}/2`);
  console.log(`  This week: ${week}/8`);
}

// CLI
const args = process.argv.slice(2);
const command = args[0];

if (command === "login") {
  login().catch(console.error);
} else if (command === "find-questions") {
  findQuestions().catch(console.error);
} else if (command === "answer") {
  const batchIdx = args.indexOf("--batch");
  const batchSize = batchIdx !== -1 ? parseInt(args[batchIdx + 1]) || 2 : 2;
  answerQuestions(batchSize).catch(console.error);
} else if (command === "post-questions") {
  const batchIdx = args.indexOf("--batch");
  const count = batchIdx !== -1 ? parseInt(args[batchIdx + 1]) || 10 : 10;
  postQuestions(count).catch(console.error);
} else if (command === "status") {
  status();
} else {
  console.log("Quora Marketing");
  console.log("");
  console.log("Usage:");
  console.log("  npx tsx scripts/marketing/quora.ts login              # Login and save cookies");
  console.log("  npx tsx scripts/marketing/quora.ts find-questions      # Search for questions to answer");
  console.log("  npx tsx scripts/marketing/quora.ts answer              # Answer questions (default 2)");
  console.log("  npx tsx scripts/marketing/quora.ts answer --batch 20   # Answer 20 questions");
  console.log("  npx tsx scripts/marketing/quora.ts post-questions      # Post 10 new question threads");
  console.log("  npx tsx scripts/marketing/quora.ts post-questions --batch 5  # Post 5 new questions");
  console.log("  npx tsx scripts/marketing/quora.ts status              # Show stats");
}
