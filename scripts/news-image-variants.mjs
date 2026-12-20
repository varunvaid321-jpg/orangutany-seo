// Makes phone-size copies of news images (never larger than the original) and a size manifest.
// Run: node scripts/news-image-variants.mjs   (uses macOS sips)
import { execFileSync } from "node:child_process";
import { readdirSync, writeFileSync, existsSync } from "node:fs";
import { join } from "node:path";
const ROOT = "public/news", WIDTHS = [480, 800, 960];
// Non-news images that news pages also show (Doof #210).
const EXTRA = ["public/images/species/amanita-phalloides/04-mature.jpg"];
const dims = (f) => { const o = execFileSync("sips", ["-g", "pixelWidth", "-g", "pixelHeight", f]).toString();
  return [+o.match(/pixelWidth: (\d+)/)[1], +o.match(/pixelHeight: (\d+)/)[1]]; };
const manifest = {};
for (const dir of readdirSync(ROOT)) for (const f of readdirSync(join(ROOT, dir))) {
  if (!/\.jpe?g$/i.test(f) || /-\d+w\.jpe?g$/i.test(f)) continue;
  const p = join(ROOT, dir, f), [w, h] = dims(p), variants = [];
  for (const vw of WIDTHS) { if (vw >= w) continue;
    const out = p.replace(/\.jpe?g$/i, `-${vw}w.jpg`);
    if (!existsSync(out)) execFileSync("sips", ["--resampleWidth", String(vw), "-s", "formatOptions", "82", p, "--out", out], { stdio: "ignore" });
    variants.push(vw); }
  manifest[`/news/${dir}/${f}`] = { w, h, variants };
}
for (const p of EXTRA) { const [w, h] = dims(p), variants = [];
  for (const vw of WIDTHS) { if (vw >= w) continue; const out = p.replace(/\.jpe?g$/i, `-${vw}w.jpg`);
    if (!existsSync(out)) execFileSync("sips", ["--resampleWidth", String(vw), "-s", "formatOptions", "82", p, "--out", out], { stdio: "ignore" });
    variants.push(vw); }
  manifest[p.replace(/^public/, "")] = { w, h, variants }; }
writeFileSync("components/news/image-sizes.json", JSON.stringify(manifest, null, 1) + "\n");
console.log(Object.keys(manifest).length, "images");
