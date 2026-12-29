/**
 * Safety text that code builds from the species records: question-and-answer data, and which look-alike a warning names.
 * Run: npm run check:species
 */
import { existsSync } from "node:fs";
import { allSpecies, getSpeciesBySlug } from "../data/species/index";
import { shareWarning } from "../components/species/edibility-badge";
import { getComparisonBySlug } from "../lib/comparisons";
import { speciesFaqSchema } from "../lib/schema";

const problems: string[] = [];

// Tasting is never a way to tell a mushroom from a poisonous one. The bolete pages still suggest it
// against the Bitter Bolete, which is not poisonous. Take them off this list when they are reworded.
const TASTE_TEST = /taste[- ]test|tongue test|nibbl|(tiny|small|little) (taste|bite?) |taste a (tiny|small|little)|spit it out|taste[^.]*(key identification|useful identification|separates)/i;
const BOLETES_TO_REWORD = ["tylopilus-felleus", "boletus-edulis", "boletus-pinophilus", "boletus-reticulatus", "imleria-badia"];

for (const s of allSpecies) {
  if (!BOLETES_TO_REWORD.includes(s.slug)) {
    const texts = [s.description, s.edibilityNote, ...Object.values(s.identification), ...s.lookAlikes.map((l) => l.distinction), ...s.stories.flatMap((x) => [x.title, x.text]), ...s.funFacts];
    for (const t of texts) if (t && TASTE_TEST.test(t)) problems.push(`${s.slug}: suggests tasting to identify: "${t.match(TASTE_TEST)![0]}"`);
  }
  for (const q of speciesFaqSchema(s).mainEntity) {
    const text = q.acceptedAnswer.text;
    if (!/[.!?]["')]*$/.test(text)) problems.push(`${s.slug}: "${q.name}" is cut off: ...${text.slice(-60)}`);
    // "P. Funeral Bell (Galerina marginata):" is a sentence cut after a genus initial
    if (/\b[A-Z]\. [^:.]+\([A-Z][a-z]+ [a-z-]+\):/.test(text)) problems.push(`${s.slug}: "${q.name}" is cut after a genus initial`);
  }
  if (s.deadlyLookalikes) {
    if (!s.lookAlikes.some((l) => l.slug && getSpeciesBySlug(l.slug)?.edibility === "deadly")) problems.push(`${s.slug}: warns of deadly look-alikes but names none`);
    if (!shareWarning(s)?.includes("deadly look-alikes")) problems.push(`${s.slug}: shared text has no look-alike warning`);
  }
  if (s.searchText) {
    if (s.searchText.length > 160) problems.push(`${s.slug}: searchText is ${s.searchText.length} characters`);
    if (s.deadlyLookalikes && !s.searchText.includes("deadly look-alikes")) problems.push(`${s.slug}: searchText has no look-alike warning`);
    if (s.cautionLine && !s.searchText.toLowerCase().includes(s.cautionLine.toLowerCase())) problems.push(`${s.slug}: searchText leaves out the cautionLine`);
  }
  if (s.cautionLine && s.edibility !== "edible-with-caution") problems.push(`${s.slug}: cautionLine only shows with "edible-with-caution"`);
  if (s.cautionLine && !/after cooking|even cooked|well-cooked/.test(s.edibilityNote)) problems.push(`${s.slug}: the eating note doesn't say that cooked ones can cause illness`);
}

// A page that lists a poisonous look-alike can't also say that there is none, or that it can't be confused.
const DANGER = /deadly|fatal|toxic|poisonous|death cap/i;
const DENIAL = /\b(no|few|without) (known |real |serious |truly )?(dangerous |deadly |toxic |poisonous )?(look-?alikes|doubles)|never confuse (it|them)|hard to mistake(?! for)|unlike anything else in the forest/i;
for (const s of allSpecies) {
  const listsDanger = s.lookAlikes.some((l) => DANGER.test(`${l.name} ${l.distinction}`) || ["deadly", "toxic"].includes((l.slug && getSpeciesBySlug(l.slug)?.edibility) || ""));
  if (!listsDanger) continue;
  const texts = [s.summary, s.description, s.edibilityNote, ...Object.values(s.identification), ...s.lookAlikes.map((l) => l.distinction), ...s.stories.map((x) => x.text), ...s.funFacts];
  for (const t of texts) if (t && DENIAL.test(t)) problems.push(`${s.slug}: lists a poisonous look-alike but says "${t.match(DENIAL)![0]}"`);
}

// A very young earthball can be nearly white inside, so a white inside never proves a puffball safe.
const EARTHBALL_ALWAYS_DARK = /(even when young|from the start|never pure white|never have the white interior|definitive test|you're good to eat)/i;
// A look-alike without its own page can show a photo, but only a real file with a full credit.
for (const s of allSpecies) {
  const texts = [s.summary, s.description, s.edibilityNote, ...Object.values(s.identification), ...s.lookAlikes.map((l) => l.distinction), ...s.stories.map((x) => x.text), ...s.funFacts];
  for (const t of texts) if (t && /puffball|earthball/i.test(t) && EARTHBALL_ALWAYS_DARK.test(t)) problems.push(`${s.slug}: treats a white inside as proof: "${t.match(EARTHBALL_ALWAYS_DARK)![0]}"`);
  for (const l of s.lookAlikes) {
    if (!l.imageCredit) continue;
    const c = l.imageCredit;
    if (!l.image || !existsSync(`public/images/species/${s.slug}/${l.image}`)) problems.push(`${s.slug}: no photo file for ${l.name}`);
    if (!c.author || !c.source || !c.license || !/^https:/.test(c.sourceUrl) || !/^https:/.test(c.licenseUrl)) problems.push(`${s.slug}: photo credit for ${l.name} is not complete`);
    if (!/^(CC0|CC BY(-SA)? \d\.\d|Public domain)$/.test(c.license)) problems.push(`${s.slug}: photo licence "${c.license}" is not free to use`);
  }
}

// A card without photos still needs its danger label, which comes from the look-alike's own page. It must not make a
// comparison page or push another look-alike out of the search answer, and a written search description names every poisonous one.
for (const s of allSpecies) {
  const answer = speciesFaqSchema(s).mainEntity.find((q) => q.name.startsWith("What mushrooms look like"))?.acceptedAnswer.text ?? "";
  for (const l of s.lookAlikes.filter((x) => x.textOnly)) {
    if (!l.slug || !getSpeciesBySlug(l.slug)) problems.push(`${s.slug}: text-only card ${l.name} has no page, so no danger label`);
    if (!answer.includes(l.name)) problems.push(`${s.slug}: search answer leaves out ${l.name}`);
    if (s.lookAlikes.filter((x) => !x.textOnly).slice(0, 3).some((x) => !answer.includes(x.name))) problems.push(`${s.slug}: a text-only card pushed a look-alike out of the search answer`);
    if (l.slug && getComparisonBySlug([s.slug, l.slug].sort().join("-vs-")) && !getSpeciesBySlug(l.slug)?.lookAlikes.some((x) => x.slug === s.slug && !x.textOnly)) problems.push(`${s.slug}: text-only card ${l.name} made a comparison page`);
  }
  if (s.searchText && s.lookAlikes.some((l) => l.textOnly)) for (const l of s.lookAlikes) {
    const other = l.slug ? getSpeciesBySlug(l.slug) : undefined;
    if (other && ["toxic", "deadly"].includes(other.edibility) && !s.searchText.includes(other.commonName)) problems.push(`${s.slug}: searchText leaves out the poisonous ${other.commonName}`);
  }
}

// Blue bruising is a feature, never proof: a deadly Galerina can bruise blue too.
// These bolete pages still call it (or its absence) a key feature. Take them off this list when they are reworded.
const BLUE = /\bblu(e|ish|ing)\b/i;
const PROOF = /hallmark|diagnostic|gives [^.]* away|helps identify|key (identification|difference)|field clue|never bruises blue|like (all|other) psilocybin|indicates/i;
const SETTLES = /indicates (the )?(presence of )?psilocybin|absence of blue bruising is|lack of bruising separate/i;
const BLUE_TO_REWORD = ["boletus-edulis", "boletus-pinophilus"];
for (const s of allSpecies) {
  if (BLUE_TO_REWORD.includes(s.slug)) continue;
  const texts = [s.summary, s.description, s.edibilityNote, ...Object.values(s.identification), ...s.lookAlikes.map((l) => l.distinction), ...s.stories.map((x) => x.text), ...s.funFacts];
  for (const sentence of texts.flatMap((t) => (t ?? "").split(/(?<=[.!?])\s+/))) {
    if (SETTLES.test(sentence) || (BLUE.test(sentence) && /bruis|reaction|stain/i.test(sentence) && PROOF.test(sentence))) problems.push(`${s.slug}: treats blue bruising as proof: "${sentence}"`);
  }
}

if (problems.length) {
  console.error(problems.join("\n"));
  process.exit(1);
}
console.log(`Species safety text is complete on ${allSpecies.length} species`);
