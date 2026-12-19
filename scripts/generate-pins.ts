/**
 * Pinterest Pin Image Generator v3
 *
 * Uses Playwright to render HTML pins with perfect typography.
 * Split layout: full-quality photo top + branded panel bottom.
 *
 * Usage: npx tsx scripts/generate-pins.ts
 * Output: public/pins/ (images) + public/pins/pins.csv (metadata)
 */

import { chromium } from "playwright";
import { allSpecies } from "../data/species/index";
import { writeFileSync, mkdirSync, existsSync, statSync, unlinkSync } from "fs";
import path from "path";

const PIN_WIDTH = 1000;
const PIN_HEIGHT = 1500;
const OUT_DIR = path.join(process.cwd(), "public", "pins");
const SPECIES_IMG_DIR = path.join(process.cwd(), "public", "images", "species");

function getHook(edibility: string, psychoactive?: boolean): { hook: string; style: "danger" | "warning" | "good" | "neutral" } {
  if (psychoactive) return { hook: "NOT WHAT YOU THINK", style: "warning" };
  switch (edibility) {
    case "deadly": return { hook: "THIS CAN KILL YOU", style: "danger" };
    case "toxic": return { hook: "DO NOT EAT THIS", style: "danger" };
    case "edible-with-caution": return { hook: "MOST PEOPLE GET THIS WRONG", style: "warning" };
    case "edible": return { hook: "SAFE TO EAT", style: "good" };
    case "inedible": return { hook: "NOT FOOD", style: "neutral" };
    default: return { hook: "CAN YOU ID THIS?", style: "neutral" };
  }
}

function getSubhook(edibility: string, lookAlikeCount: number): string {
  if (lookAlikeCount > 0 && (edibility === "deadly" || edibility === "toxic")) return "It looks just like an edible mushroom";
  if (lookAlikeCount > 0 && edibility === "edible") return "But its look-alike is deadly";
  switch (edibility) {
    case "deadly": return "Foragers die from this every year";
    case "toxic": return "Hospitalisations happen every season";
    case "edible-with-caution": return "Only safe if you prepare it right";
    case "edible": return "A forager's favourite find";
    default: return "Know what you're looking at";
  }
}

function getBoard(edibility: string, psychoactive?: boolean): string {
  if (psychoactive) return "Mushroom Facts";
  switch (edibility) {
    case "deadly": case "toxic": return "Poisonous Mushrooms to Avoid";
    case "edible": case "edible-with-caution": return "Edible Wild Mushrooms";
    default: return "Mushroom Identification Guide";
  }
}

function buildTitle(commonName: string, scientificName: string, edibility: string): string {
  const short = commonName.includes("/") ? commonName.split("/")[0].trim() : commonName;
  switch (edibility) {
    case "deadly": return `${short}: Deadly Mushroom Every Forager Must Know`;
    case "toxic": return `${short}: How to Identify This Toxic Mushroom`;
    case "edible": return `${short}: A Forager's Guide to This Edible Mushroom`;
    case "edible-with-caution": return `${short}: Edible But Dangerous If You Get It Wrong`;
    default: return `${short} (${scientificName}): Complete ID Guide`;
  }
}

function buildDescription(species: typeof allSpecies[0]): string {
  const short = species.commonName.includes("/") ? species.commonName.split("/")[0].trim() : species.commonName;
  const parts: string[] = [];
  switch (species.edibility) {
    case "deadly": parts.push(`${short} kills. Learn to recognize it before your next hike.`); break;
    case "toxic": parts.push(`${short} is toxic. Here's how to spot it in the wild.`); break;
    case "edible": parts.push(`${short} is one of the best wild mushrooms you can forage.`); break;
    case "edible-with-caution": parts.push(`${short} is edible but only if you prepare it correctly.`); break;
    default: parts.push(`${short} is a wild mushroom worth knowing.`); break;
  }
  if (species.lookAlikes.length > 0) {
    const laNames = species.lookAlikes.slice(0, 2).map((la) => la.name.split("(")[0].trim());
    parts.push(`Often confused with: ${laNames.join(" and ")}.`);
  }
  if (species.habitat) parts.push(species.habitat.split(".")[0] + ".");
  parts.push("Save this pin. Full guide with photos and safety info at Orangutany.");
  return parts.join(" ");
}

function buildHashtags(species: typeof allSpecies[0]): string {
  const tags = new Set<string>();
  tags.add("#mushroom"); tags.add("#mushroomidentification"); tags.add("#foraging");
  tags.add("#mycology"); tags.add("#wildmushrooms");
  tags.add(`#${species.taxonomy.genus.toLowerCase()}`);
  const common = species.commonName.split(/[\/,()]/)[0].trim().toLowerCase().replace(/[^a-z0-9\s]/g, "").replace(/\s+/g, "");
  if (common.length > 3) tags.add(`#${common}`);
  if (species.edibility === "deadly" || species.edibility === "toxic") { tags.add("#poisonousmushrooms"); tags.add("#mushroomsafety"); }
  if (species.edibility === "edible" || species.edibility === "edible-with-caution") { tags.add("#ediblemushrooms"); tags.add("#foraginglife"); }
  tags.add("#mushroomhunting"); tags.add("#nature");
  return Array.from(tags).slice(0, 10).join(" ");
}

function pickBestImage(slug: string, images: { filename: string }[]): string | null {
  let best: string | null = null;
  let bestSize = 0;
  for (const img of images) {
    const p = path.join(SPECIES_IMG_DIR, slug, img.filename);
    if (!existsSync(p)) continue;
    const size = statSync(p).size;
    if (size > bestSize) { bestSize = size; best = p; }
  }
  return best;
}

function esc(s: string): string {
  return s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
}

function buildPinHTML(
  imgPath: string,
  commonName: string,
  scientificName: string,
  hook: string,
  hookStyle: "danger" | "warning" | "good" | "neutral",
  subhook: string,
  edibility: string
): string {
  const short = commonName.includes("/") ? commonName.split("/")[0].trim() : commonName;

  const bannerBg = hookStyle === "danger" ? "rgba(180,30,30,0.9)"
    : hookStyle === "warning" ? "rgba(160,100,20,0.9)"
    : hookStyle === "good" ? "rgba(30,110,30,0.9)"
    : "rgba(30,60,30,0.9)";

  const pillBg = edibility === "deadly" ? "#dc2626"
    : edibility === "toxic" ? "#dc2626"
    : edibility === "edible" ? "#16a34a"
    : edibility === "edible-with-caution" ? "#d97706"
    : "#6b7280";

  const pillText = edibility === "deadly" ? "DEADLY"
    : edibility === "toxic" ? "TOXIC"
    : edibility === "edible" ? "EDIBLE"
    : edibility === "edible-with-caution" ? "CAUTION"
    : edibility === "inedible" ? "INEDIBLE" : "UNKNOWN";

  return `<!DOCTYPE html>
<html>
<head>
<style>
  @import url('https://fonts.googleapis.com/css2?family=Manrope:wght@400;500;600;700;800&family=Sora:wght@600;700;800&display=swap');
  * { margin: 0; padding: 0; box-sizing: border-box; }
  body {
    width: ${PIN_WIDTH}px;
    height: ${PIN_HEIGHT}px;
    overflow: hidden;
    font-family: 'Manrope', sans-serif;
    background: #0e1a0e;
  }
  .photo-section {
    width: 100%;
    height: 950px;
    position: relative;
    overflow: hidden;
  }
  .photo-section img {
    width: 100%;
    height: 100%;
    object-fit: cover;
    object-position: center top;
    display: block;
  }
  .photo-gradient {
    position: absolute;
    bottom: 0;
    left: 0;
    right: 0;
    height: 200px;
    background: linear-gradient(to bottom, transparent 0%, #0e1a0e 100%);
  }
  .panel {
    width: 100%;
    height: 550px;
    background: #0e1a0e;
    padding: 40px 60px;
    display: flex;
    flex-direction: column;
    justify-content: space-between;
  }
  .panel-content {
    display: flex;
    flex-direction: column;
    gap: 12px;
  }
  .species-name {
    font-family: 'Sora', sans-serif;
    font-size: 56px;
    font-weight: 800;
    color: #f0e4cc;
    line-height: 1.1;
  }
  .scientific-name {
    font-size: 26px;
    font-style: italic;
    color: #c4b49a;
    margin-top: 4px;
  }
  .subhook {
    font-size: 22px;
    color: rgba(240, 228, 204, 0.7);
    line-height: 1.4;
  }
  .pill {
    display: inline-block;
    background: ${pillBg};
    color: white;
    font-size: 16px;
    font-weight: 700;
    letter-spacing: 2px;
    padding: 8px 20px;
    border-radius: 20px;
    margin-top: 8px;
    align-self: flex-start;
  }
  .hook-banner {
    background: ${bannerBg};
    border-radius: 14px;
    padding: 18px 30px;
    margin-top: 16px;
    text-align: center;
  }
  .hook-text {
    font-family: 'Sora', sans-serif;
    font-size: 34px;
    font-weight: 800;
    color: white;
    letter-spacing: 2px;
    line-height: 1.2;
  }
  .footer {
    display: flex;
    justify-content: space-between;
    align-items: flex-end;
  }
  .save-text {
    font-size: 16px;
    color: rgba(196, 180, 154, 0.5);
  }
  .brand {
    font-size: 20px;
    font-weight: 600;
    color: #c8956c;
    opacity: 0.8;
  }
</style>
</head>
<body>
  <div class="photo-section">
    <img src="file://${esc(imgPath)}" />
    <div class="photo-gradient"></div>
  </div>
  <div class="panel">
    <div class="panel-content">
      <div class="species-name">${esc(short)}</div>
      <div class="scientific-name">${esc(scientificName)}</div>
      <div class="subhook">${esc(subhook)}</div>
      <div class="pill">${pillText}</div>
      <div class="hook-banner">
        <div class="hook-text">${esc(hook)}</div>
      </div>
    </div>
    <div class="footer">
      <div class="save-text">Save this pin</div>
      <div class="brand">orangutany.com</div>
    </div>
  </div>
</body>
</html>`;
}

async function main() {
  console.log(`Generating v3 Pinterest pins for ${allSpecies.length} species...\n`);
  if (!existsSync(OUT_DIR)) mkdirSync(OUT_DIR, { recursive: true });

  const browser = await chromium.launch({ headless: true });
  const context = await browser.newContext({
    viewport: { width: PIN_WIDTH, height: PIN_HEIGHT },
    deviceScaleFactor: 1,
  });

  let ok = 0;
  for (const species of allSpecies) {
    if (species.images.length === 0) { console.log(`  SKIP ${species.slug}: no images`); continue; }
    const imgPath = pickBestImage(species.slug, species.images);
    if (!imgPath) { console.log(`  SKIP ${species.slug}: missing`); continue; }

    const { hook, style } = getHook(species.edibility, species.psychoactive);
    const subhook = getSubhook(species.edibility, species.lookAlikes.length);

    const html = buildPinHTML(imgPath, species.commonName, species.scientificName, hook, style, subhook, species.edibility);

    const page = await context.newPage();
    // Write HTML to temp file so file:// image paths work
    const tmpHtml = path.join(OUT_DIR, `_tmp_${species.slug}.html`);
    writeFileSync(tmpHtml, html);
    await page.goto(`file://${tmpHtml}`, { waitUntil: "networkidle" });
    await page.waitForTimeout(500); // let fonts load

    const outPath = path.join(OUT_DIR, `${species.slug}.jpg`);
    await page.screenshot({ path: outPath, type: "jpeg", quality: 90 });
    await page.close();
    try { unlinkSync(tmpHtml); } catch {};

    ok++;
    if (ok % 20 === 0) console.log(`  ${ok}/${allSpecies.length} done`);
  }

  await browser.close();

  // Generate CSV
  const csvHeader = "filename,title,description,link,board,hashtags,hook,alt_hook";
  const csvRows = allSpecies.filter((s) => s.images.length > 0).map((s) => {
    const title = buildTitle(s.commonName, s.scientificName, s.edibility);
    const desc = buildDescription(s);
    const link = `https://guide.orangutany.com/mushrooms/${s.slug}`;
    const board = getBoard(s.edibility, s.psychoactive);
    const hashtags = buildHashtags(s);
    const { hook } = getHook(s.edibility, s.psychoactive);
    const subhook = getSubhook(s.edibility, s.lookAlikes.length);
    const esc = (v: string) => `"${v.replace(/"/g, '""')}"`;
    return [`${s.slug}.jpg`, esc(title), esc(desc), link, esc(board), esc(hashtags), esc(hook), esc(subhook)].join(",");
  });

  writeFileSync(path.join(OUT_DIR, "pins.csv"), [csvHeader, ...csvRows].join("\n"));
  console.log(`\nDone! ${ok} pins generated.`);
  console.log(`Output: ${OUT_DIR}/`);
}

main().catch((err) => { console.error(err); process.exit(1); });
