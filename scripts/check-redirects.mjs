// Runs at the end of every build (and alone: node scripts/check-redirects.mjs [out folder] [_redirects file]).
// Stops the build when the sitemap, a link, a canonical or the structured data points at a page of the guide
// that redirects or does not exist. Google reports those as errors. Tests: node --test scripts/check-redirects.test.mjs
import fs from 'node:fs'; import path from 'node:path'; import { fileURLToPath } from 'node:url';
const GUIDE = 'https://guide.orangutany.com', APP = 'https://orangutany.com';
const GUIDE_ONLY = /^\/(articles|authors|guides|mushrooms|compare)(\/|$)/; // on the scanner's address these do not exist
const text = (s) => s.replaceAll('&amp;', '&').replaceAll('&#x27;', "'").replaceAll('&quot;', '"');
const attrs = (tag) => Object.fromEntries([...tag.matchAll(/([a-zA-Z:-]+)\s*=\s*(?:"([^"]*)"|'([^']*)')/g)].map((m) => [m[1].toLowerCase(), text(m[2] ?? m[3])]));

export function check(out, redirectsFile, { min = 100 } = {}) {
  const bad = new Map(), fail = (what, where) => { if (!bad.has(what)) bad.set(what, where); };
  const isFile = (f) => fs.existsSync(f) && fs.statSync(f).isFile();
  // Cloudflare Pages serves /x from x.html or x/index.html. It redirects /x/ to /x when the page is x.html.
  const page = (p) => (p === '/' ? ['index.html'] : p.endsWith('/') ? [`${p}index.html`] : [`${p}.html`, `${p}/index.html`]).map((f) => path.join(out, f)).find(isFile);
  const exists = (p) => page(p) || isFile(path.join(out, p));
  const rules = fs.readFileSync(redirectsFile, 'utf8').split('\n').map((l) => l.trim()).filter((l) => l && !l.startsWith('#')).map((l) => l.split(/\s+/));
  const from = new Set(rules.map((r) => r[0])), moved = (p) => from.has(p) || from.has(p.replace(/(.)\/$/, '$1'));

  // 1. Every redirect goes straight to a page that exists, and does not hide a page that is still built.
  for (const [a, to] of rules) {
    const u = new URL(to, GUIDE);
    if (u.origin !== GUIDE) continue;
    if (moved(u.pathname)) fail(`redirect ${a} leads to another redirect, ${to}`, '_redirects');
    else if (!page(u.pathname)) fail(`redirect ${a} leads to a missing page, ${to}`, '_redirects');
    if (page(a)) fail(`${a} is redirected but its page is still built`, '_redirects');
  }

  // 2. Links, canonicals and structured data on every page.
  const look = (raw, base, where, strict) => {
    let u; try { u = new URL(raw, base); } catch { fail(`"${raw}" is not an address`, where); return; }
    if (!/^https?:$/.test(u.protocol)) return;
    if (u.hostname === new URL(APP).hostname && GUIDE_ONLY.test(u.pathname)) { fail(`${u.href} is a guide page on the scanner's address`, where); return; }
    if (u.hostname !== new URL(GUIDE).hostname) { if (strict) fail(`${u.href} is not on ${GUIDE}`, where); return; }
    if (u.origin !== GUIDE) fail(`${u.href} should start with ${GUIDE}`, where);
    let p; try { p = decodeURIComponent(u.pathname); } catch { fail(`${u.href} is not an address`, where); return; }
    if (p.startsWith('/cdn-cgi/')) return;
    if (moved(p)) fail(`${p} redirects`, where); else if (!exists(p)) fail(p.length > 1 && p.endsWith('/') && page(p.slice(0, -1)) ? `${p} redirects to ${p.slice(0, -1)}` : `${p} does not exist`, where);
  };
  const walk = (v, seen) => { if (Array.isArray(v)) v.forEach((x) => walk(x, seen)); else if (v && typeof v === 'object') for (const [k, x] of Object.entries(v)) { if (typeof x === 'string' && ['url', 'item', '@id', 'contentUrl', 'mainEntityOfPage'].includes(k)) seen(x); else walk(x, seen); } };
  const about = new Map(); let pages = 0;
  for (const f of fs.readdirSync(out, { recursive: true })) {
    if (!f.endsWith('.html')) continue;
    pages++;
    const html = fs.readFileSync(path.join(out, f), 'utf8'), url = `${GUIDE}/${f.replaceAll(path.sep, '/').replace(/(^|\/)index\.html$/, '$1').replace(/\.html$/, '')}`;
    const markup = html.replace(/<script\b[\s\S]*?<\/script>/g, '');
    for (const m of markup.matchAll(/<a\s[^>]*>/g)) { const a = attrs(m[0]); if (a.href) look(a.href, url, f); }
    let canonical = null, hidden = false;
    for (const m of markup.matchAll(/<link\s[^>]*>/g)) { const a = attrs(m[0]); if ((a.rel || '').toLowerCase().split(/\s+/).includes('canonical')) { canonical = a.href; if (!a.href) fail('canonical link without an address', f); else if (!/^https:\/\//i.test(a.href)) fail(`canonical ${a.href} is not a full https address`, f); else look(a.href, url, f, true); } }
    for (const m of markup.matchAll(/<meta\s[^>]*>/g)) { const a = attrs(m[0]); if (/^(robots|googlebot)$/i.test(a.name || '') && /noindex|none/i.test(a.content || '')) hidden = true; }
    for (const m of html.matchAll(/<script\b([^>]*)>([\s\S]*?)<\/script>/g)) {
      if (!/application\/ld\+json/.test(m[1])) continue;
      let data; try { data = JSON.parse(m[2]); } catch { fail('structured data cannot be read', f); continue; }
      walk(data, (x) => look(x, url, f));
    }
    about.set(path.join(out, f), { canonical, hidden });
  }

  // 3. The sitemap: our own address, once each, a page that is there, that search engines may show, and that names itself.
  const map = [...fs.readFileSync(path.join(out, 'sitemap.xml'), 'utf8').matchAll(/<loc>\s*([^<]+?)\s*<\/loc>/g)].map((m) => text(m[1])), seen = new Set();
  for (const raw of map) {
    // Only a full address counts here: Google does not accept "/a" or anything but https
    let u; try { u = new URL(raw); } catch { fail(`"${raw}" is not a full address`, 'sitemap.xml'); continue; }
    if (!/^https?:$/.test(u.protocol)) { fail(`${raw} is not a web address`, 'sitemap.xml'); continue; }
    look(raw, GUIDE, 'sitemap.xml', true);
    if (seen.has(u.href)) fail(`${raw} is listed twice`, 'sitemap.xml'); seen.add(u.href);
    if (u.search || u.hash) fail(`${raw} has extras after the address`, 'sitemap.xml');
    if (u.origin !== GUIDE || moved(u.pathname)) continue;
    let file; try { file = page(decodeURIComponent(u.pathname)); } catch { continue; } // look() has reported it
    const info = about.get(file);
    if (!info) { fail(`${u.pathname} is not a page`, 'sitemap.xml'); continue; }
    if (info.hidden) fail(`${u.pathname} is hidden from search engines (noindex)`, 'sitemap.xml');
    if (info.canonical && new URL(info.canonical, GUIDE).href !== u.href) fail(`${u.pathname} names another page as the original, ${info.canonical}`, 'sitemap.xml');
  }
  if (map.length < min || pages < min) fail(`the build looks incomplete: ${map.length} sitemap addresses, ${pages} pages`, out);
  return { bad, map: map.length, pages, rules: rules.length };
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const r = check(process.argv[2] || 'out', process.argv[3] || 'public/_redirects');
  if (r.bad.size) { console.error('Redirect check FAILED:'); for (const [k, v] of r.bad) console.error(`  ${k} (in ${v})`); process.exit(1); }
  console.log(`Redirect check: ${r.map} sitemap addresses, the links of ${r.pages} pages and ${r.rules} redirects are all direct`);
}
