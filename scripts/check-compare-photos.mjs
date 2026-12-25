// Comparison photos: one file = one photo = one credit. Run: npx tsx scripts/check-compare-photos.mjs [ledger.csv]
// Covers every detail photo row and both main photos of every comparison page. With a ledger file, each ledger row
// must also match what the pages use (file, photographer, licence, source).
// Added Dec 24 2026 after new photos were saved under names that other pages already used (Doof DOOF-2132).
import fs from "node:fs";
import crypto from "node:crypto";
import path from "node:path";
import { pathToFileURL } from "node:url";

const root = path.resolve(import.meta.dirname, "..");
const load = (f) => import(pathToFileURL(path.join(root, f)).href);
const { COMPARISON_UNDERSIDES } = await load("lib/comparison-undersides.ts");
const { allComparisons } = await load("lib/comparisons.ts");
const { getCardImage } = await load("lib/card-image.ts");

function jpegSize(buf) {
  for (let i = 2; i < buf.length; ) {
    if (buf[i] !== 0xff) { i++; continue; }
    const m = buf[i + 1];
    if (m >= 0xc0 && m <= 0xcf && ![0xc4, 0xc8, 0xcc].includes(m)) return [buf.readUInt16BE(i + 7), buf.readUInt16BE(i + 5)];
    i += 2 + buf.readUInt16BE(i + 2);
  }
  return [0, 0];
}

const errors = [], byFile = new Map(), byHash = new Map(), placements = new Map();

/** Reads a file once; later rows reuse its real size. */
function check(src, credit, where, listed) {
  let seen = byFile.get(src);
  if (!seen) {
    seen = { credit, where, size: null };
    byFile.set(src, seen);
    const file = path.join(root, "public", src);
    if (!fs.existsSync(file)) errors.push(`${src}: file missing (${where})`);
    else {
      const buf = fs.readFileSync(file);
      seen.size = jpegSize(buf);
      if (!seen.size[0]) errors.push(`${src}: not a readable JPEG (${where})`);
      const sha = crypto.createHash("sha256").update(buf).digest("hex"), twin = byHash.get(sha);
      if (twin && twin.credit !== credit) errors.push(`${src}: same picture as ${twin.src}, other credit\n  ${twin.credit}\n  ${credit}`);
      byHash.set(sha, { src, credit });
    }
  } else if (seen.credit !== credit) errors.push(`${src}: two credits\n  ${seen.where}: ${seen.credit}\n  ${where}: ${credit}`);
  // Every row, also when the file was seen before: each row carries its own width and height.
  if (listed && seen.size && (seen.size[0] !== listed[0] || seen.size[1] !== listed[1]))
    errors.push(`${src}: is ${seen.size.join("x")}, listed as ${listed.join("x")} (${where})`);
}

const add = (where, src, p, source, listed) => {
  if (!p.author || !p.license || !source) errors.push(`${src}: photographer, licence or source missing (${where})`);
  check(src, [p.author, source, p.license].join(" | "), where, listed);
  placements.set(where, [src, p.author, p.license, source]);
};

const licenceLinks = new Map();
for (const [pair, { a, b }] of Object.entries(COMPARISON_UNDERSIDES))
  for (const [side, p] of [["left", a], ["right", b]]) {
    add(`${pair},detail ${side}`, p.src, p, p.source, [p.width, p.height]);
    if ((licenceLinks.get(p.src) ?? p.licenseUrl) !== p.licenseUrl) errors.push(`${p.src}: two licence links (${pair})`);
    licenceLinks.set(p.src, p.licenseUrl);
  }

for (const pair of allComparisons())
  for (const [side, s] of [["left", pair.a], ["right", pair.b]]) {
    const where = `${pair.slug},main ${side}`, src = getCardImage(s)?.src;
    if (!src) { errors.push(`${where}: no main photo`); continue; }
    const p = s.images.find((i) => src.endsWith(`/${i.filename}`));
    add(where, src, p, p.sourceUrl); // main photos have no listed size on the site; the file must still open
  }

if (process.argv[2]) {
  const cells = (line) => [...line.matchAll(/(?:^|,)(?:"((?:[^"]|"")*)"|([^,]*))/g)].map((m) => (m[1] ?? m[2]).replaceAll('""', '"'));
  const rows = fs.readFileSync(process.argv[2], "utf8").trim().split(/\r?\n/).slice(1).map(cells);
  const listed = new Set();
  for (const [page, place, ...rest] of rows) {
    const where = `${page},${place}`, now = placements.get(where);
    listed.add(where);
    if (!now) errors.push(`ledger: ${where} is not on the site`);
    else if (now.some((v, i) => v !== rest[i])) errors.push(`ledger: ${where} differs\n  site:   ${now.join(" | ")}\n  ledger: ${rest.slice(0, 4).join(" | ")}`);
  }
  for (const where of placements.keys()) if (!listed.has(where)) errors.push(`ledger: ${where} is missing`);
}
console.log(errors.length ? errors.join("\n") : `ok: ${placements.size} placements, ${byFile.size} photos, one credit each, sizes right`);
process.exit(errors.length ? 1 : 0);
