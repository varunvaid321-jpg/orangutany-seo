// Comparison photos: one file = one photo = one credit. Run: node --no-warnings scripts/check-compare-photos.mjs
// Added Dec 24 2026 after new photos were saved under names that other pages already used (Doof DOOF-2132).
import fs from "node:fs";
import crypto from "node:crypto";
import path from "node:path";
import { pathToFileURL } from "node:url";

const root = path.resolve(import.meta.dirname, "..");
const { COMPARISON_UNDERSIDES } = await import(pathToFileURL(path.join(root, "lib/comparison-undersides.ts")).href);

function jpegSize(buf) {
  for (let i = 2; i < buf.length; ) {
    if (buf[i] !== 0xff) { i++; continue; }
    const m = buf[i + 1];
    if (m >= 0xc0 && m <= 0xcf && ![0xc4, 0xc8, 0xcc].includes(m)) return [buf.readUInt16BE(i + 7), buf.readUInt16BE(i + 5)];
    i += 2 + buf.readUInt16BE(i + 2);
  }
  return [0, 0];
}

const errors = [], byFile = new Map(), byHash = new Map();
for (const [pair, { a, b }] of Object.entries(COMPARISON_UNDERSIDES)) {
  for (const p of [a, b]) {
    const credit = [p.author, p.source, p.license, p.licenseUrl].join(" | ");
    const seen = byFile.get(p.src);
    if (seen) {
      if (seen.credit !== credit) errors.push(`${p.src}: two credits\n  ${seen.pair}: ${seen.credit}\n  ${pair}: ${credit}`);
      continue;
    }
    byFile.set(p.src, { credit, pair });
    const file = path.join(root, "public", p.src);
    if (!fs.existsSync(file)) { errors.push(`${p.src}: file missing (${pair})`); continue; }
    const buf = fs.readFileSync(file), [w, h] = jpegSize(buf);
    if (w !== p.width || h !== p.height) errors.push(`${p.src}: is ${w}x${h}, listed as ${p.width}x${p.height} (${pair})`);
    const sha = crypto.createHash("sha256").update(buf).digest("hex"), twin = byHash.get(sha);
    if (twin && twin.credit !== credit) errors.push(`${p.src}: same picture as ${twin.src}, other credit`);
    byHash.set(sha, { src: p.src, credit });
  }
}
console.log(errors.length ? errors.join("\n") : `ok: ${byFile.size} photos, one credit each, sizes right`);
process.exit(errors.length ? 1 : 0);
