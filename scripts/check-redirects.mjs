// Runs at the end of every build. Stops it when the sitemap, a link or the structured data
// points at an address that redirects or does not exist. Google reports those as errors.
import fs from 'node:fs'; import path from 'node:path';
const HOST = 'https://guide.orangutany.com';
const from = new Set(fs.readFileSync('public/_redirects', 'utf8').split('\n').map((l) => l.trim()).filter((l) => l && !l.startsWith('#')).map((l) => l.split(/\s+/)[0]));
const exists = (p) => p === '/' || [`out${p}`, `out${p}.html`, `out${p}/index.html`].some((f) => fs.existsSync(f) && fs.statSync(f).isFile());
const bad = new Map();
const look = (url, where) => {
  let p = url;
  if (url.startsWith(HOST)) p = url.slice(HOST.length) || '/';
  else if (/^https:\/\/orangutany\.com\/(articles|authors|guides|mushrooms|compare)(\/|$)/.test(url)) { bad.set(`${url} (guide page on the scanner's address)`, where); return; }
  else if (!url.startsWith('/') || url.startsWith('//')) return;
  p = decodeURI(p.split(/[?#]/)[0]) || '/';
  if (p.startsWith('/_next/') || p.startsWith('/cdn-cgi/')) return;
  if (from.has(p)) bad.set(`${p} redirects`, where); else if (!exists(p)) bad.set(`${p} does not exist`, where);
};
const map = [...fs.readFileSync('out/sitemap.xml', 'utf8').matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
map.forEach((u) => look(u, 'sitemap.xml'));
let pages = 0;
for (const f of fs.readdirSync('out', { recursive: true })) {
  if (!f.endsWith('.html')) continue;
  pages++; const html = fs.readFileSync(path.join('out', f), 'utf8');
  for (const m of html.matchAll(/<a\s[^>]*?href="([^"]+)"/g)) look(m[1].replaceAll('&amp;', '&'), f);
  for (const m of html.matchAll(/<link\s[^>]*?rel="canonical"[^>]*?href="([^"]+)"/g)) look(m[1], f);
  for (const s of html.matchAll(/<script type="application\/ld\+json">(.*?)<\/script>/gs)) for (const m of s[1].matchAll(/"(?:url|item|@id)":\s*"([^"]+)"/g)) look(m[1], f);
}
if (map.length < 100 || pages < 100) { console.error('Redirect check: the build looks incomplete'); process.exit(1); }
if (bad.size) { console.error('Redirect check FAILED:'); for (const [k, v] of bad) console.error(`  ${k}, used in ${v}`); process.exit(1); }
console.log(`Redirect check: ${map.length} sitemap addresses and the links of ${pages} pages are all direct`);
