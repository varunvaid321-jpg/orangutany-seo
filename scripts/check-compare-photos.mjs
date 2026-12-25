// Comparison photos: one file = one photo = one credit. Run: npx tsx scripts/check-compare-photos.mjs [ledger.csv] [out]
// Covers every detail photo row and both main photos of every comparison page. With a ledger file, each ledger row
// must also match what the pages use (file, photographer, licence, source), once per placement. With the build folder,
// the credit a visitor reads on each built page must name the same photographer, licence and exact source.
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

const errors = [], byFile = new Map(), byHash = new Map(), placements = new Map(), licenceUrls = new Map();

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

/** The licence label and its link must agree. Public domain has no licence page to link to. */
function licenceAgrees(label, url = "") {
  if (label === "Public domain") return !url;
  if (/^CC0( 1\.0)?$/.test(label)) return url.includes("/publicdomain/zero/1.0");
  const m = label.match(/^CC (BY(?:-SA)?) (\d\.\d)( de)?$/i);
  return !!m && new RegExp(`^https?://creativecommons\\.org/licenses/${m[1]}/${m[2]}${m[3] ? "/de" : "(?!/de)"}(/|$)`, "i").test(url);
}

const add = (where, src, p, source, listed) => {
  if (!p.author || !p.license || !source) errors.push(`${src}: photographer, licence or source missing (${where})`);
  if (!licenceAgrees(p.license, p.licenseUrl)) errors.push(`${src}: licence "${p.license}" does not match its link "${p.licenseUrl}" (${where})`);
  check(src, [p.author, source, p.license].join(" | "), where, listed);
  placements.set(where, [src, p.author, p.license, source]);
  licenceUrls.set(where, p.licenseUrl ?? "");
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

const args = process.argv.slice(2), ledger = args.find((a) => a.endsWith(".csv")), out = args.find((a) => !a.endsWith(".csv"));
if (ledger) {
  const cells = (line) => [...line.matchAll(/(?:^|,)(?:"((?:[^"]|"")*)"|([^,]*))/g)].map((m) => (m[1] ?? m[2]).replaceAll('""', '"'));
  const rows = fs.readFileSync(ledger, "utf8").trim().split(/\r?\n/).slice(1).map(cells);
  const listed = new Set();
  for (const [page, place, ...rest] of rows) {
    const where = `${page},${place}`, now = placements.get(where);
    if (listed.has(where)) errors.push(`ledger: ${where} is listed twice`);
    listed.add(where);
    if (!now) errors.push(`ledger: ${where} is not on the site`);
    else if (now.some((v, i) => v !== rest[i])) errors.push(`ledger: ${where} differs\n  site:   ${now.join(" | ")}\n  ledger: ${rest.slice(0, 4).join(" | ")}`);
  }
  for (const where of placements.keys()) if (!listed.has(where)) errors.push(`ledger: ${where} is missing`);
}
if (out) {
  const plain = (html) => html.replace(/<!--.*?-->|<[^>]+>/g, "").replace(/&#x([0-9a-f]+);/gi, (_, n) => String.fromCodePoint(parseInt(n, 16)))
    .replace(/&#(\d+);/g, (_, n) => String.fromCodePoint(+n)).replace(/&quot;/g, '"').replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&nbsp;/g, " ").replace(/&amp;/g, "&");
  const attr = (tag, name) => plain(tag.match(new RegExp(` ${name}="([^"]*)"`))?.[1] ?? "");
  for (const pair of allComparisons()) {
    const file = [`${pair.slug}.html`, `${pair.slug}/index.html`].map((f) => path.join(out, "compare", f)).find((f) => fs.existsSync(f));
    if (!file) { errors.push(`built: ${pair.slug} has no page`); continue; }
    const html = fs.readFileSync(file, "utf8").replace(/<script\b.*?<\/script>/gs, "");
    const photos = [...html.matchAll(/<img\b[^>]*>/g)].map((m) => attr(m[0], "src"));
    const credits = [...html.matchAll(/(<p\b[^>]*data-photo="[^>]*>)(.*?)<\/p>/gs)].map((m) => ({
      src: attr(m[1], "data-photo"), text: plain(m[2]), links: [...m[2].matchAll(/<a\b[^>]*>/g)].map((l) => attr(l[0], "href")), used: false,
    }));
    for (const [side, s] of [["left", pair.a], ["right", pair.b]])
      for (const place of ["main", "detail"]) {
        const where = `${pair.slug},${place} ${side}`, now = placements.get(where);
        if (!now) continue;
        const [src, author, license, source] = now, name = s.commonName.split("/")[0].trim();
        const c = credits.find((c) => c.src === src && !c.used);
        if (!photos.includes(src)) errors.push(`built: ${where} photo not on the page`);
        if (!c) { errors.push(`built: ${where} has no credit on the page`); continue; }
        c.used = true;
        const wantLinks = [source, licenceUrls.get(where)].filter(Boolean);
        if (!c.text.startsWith(`${name} photo: ${author}, `) || !c.text.includes(`, ${license}.`) || c.links.join(" ") !== wantLinks.join(" "))
          errors.push(`built: ${where} shows another credit\n  page: ${c.text} ${c.links.join(" ")}\n  data: ${now.join(" | ")}`);
      }
    for (const c of credits) if (!c.used) errors.push(`built: ${pair.slug} has an extra credit for ${c.src}`);
  }
}
console.log(errors.length ? errors.join("\n") : `ok: ${placements.size} placements, ${byFile.size} photos, one credit each, sizes right${ledger ? ", ledger matches" : ""}${out ? ", credits shown on the built pages" : ""}`);
process.exit(errors.length ? 1 : 0);
