// node --test scripts/check-redirects.test.mjs   tiny made-up sites, one mistake each
import test from 'node:test'; import assert from 'node:assert/strict'; import fs from 'node:fs'; import os from 'node:os'; import path from 'node:path';
import { check } from './check-redirects.mjs';
const G = 'https://guide.orangutany.com', html = (p, body = '', head = '') => `<html><head><link rel="canonical" href="${G}${p}">${head}</head><body>${body}</body></html>`;
function site(change = {}) {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'redir-'));
  const files = { 'index.html': html('/', '<a href="/a">a</a>'), 'a.html': html('/a', '<a class="x" href="/b#part">b</a><a href="https://example.com/old">out</a><a href="mailto:x@example.com">mail</a><a href="https://orangutany.com/?x=1&amp;y=2">app</a><a href="/file.pdf">file</a>'), 'b.html': html('/b'), 'sub/c.html': html('/sub/c', '<a href="d">next door</a>'), 'sub/d.html': html('/sub/d'), 'hidden.html': html('/hidden', '', '<meta name="robots" content="noindex">'), 'file.pdf': 'x',
    'sitemap.xml': ['/', '/a', '/b', '/sub/c', '/sub/d'].map((p) => `<url><loc>${G}${p}</loc></url>`).join(''), _redirects: '# old\n/old /a 301\n/off https://orangutany.com/ 301\n', ...change };
  for (const [f, t] of Object.entries(files)) if (t !== null) { fs.mkdirSync(path.dirname(path.join(dir, f)), { recursive: true }); fs.writeFileSync(path.join(dir, f), t); }
  const r = check(dir, path.join(dir, '_redirects'), { min: 1 }); fs.rmSync(dir, { recursive: true }); return [...r.bad.keys()].join('; ');
}
const map = (...l) => l.map((u) => `<url><loc>${u}</loc></url>`).join(''), ld = (o) => `<script type="application/ld+json">${JSON.stringify(o)}</script>`;
test('a good site passes', () => assert.equal(site(), ''));
const wrong = {
  'sitemap lists a redirect': [{ 'sitemap.xml': map(`${G}/old`) }, /\/old redirects/],
  'sitemap lists a redirect with a slash': [{ 'sitemap.xml': map(`${G}/old/`) }, /redirects/],
  'sitemap lists another site': [{ 'sitemap.xml': map('https://example.com/a') }, /is not on/],
  'sitemap lists http': [{ 'sitemap.xml': map('http://guide.orangutany.com/a') }, /should start with/],
  'sitemap lists the front page but it is missing': [{ 'index.html': null }, /\/ does not exist/],
  'sitemap lists a page twice': [{ 'sitemap.xml': map(`${G}/a`, `${G}/a`) }, /listed twice/],
  'sitemap lists a hidden page': [{ 'sitemap.xml': map(`${G}/hidden`) }, /noindex/],
  'sitemap lists a file': [{ 'sitemap.xml': map(`${G}/file.pdf`) }, /is not a page/],
  'sitemap lists an address with an extra slash': [{ 'sitemap.xml': map(`${G}/a/`) }, /\/a\/ redirects to \/a/],
  'sitemap page names another original': [{ 'a.html': html('/b') }, /names another page/],
  'link to a missing page': [{ 'b.html': html('/b', '<a href="/nope">x</a>') }, /\/nope does not exist/],
  'relative link to a missing page': [{ 'sub/c.html': html('/sub/c', '<a href="missing">x</a>') }, /\/sub\/missing does not exist/],
  'link to a redirect': [{ 'b.html': html('/b', "<a href='/old?x=1#y'>x</a>") }, /\/old redirects/],
  'guide page on the scanner address': [{ 'b.html': html('/b', '<a href="https://orangutany.com/articles/x">x</a>') }, /scanner's address/],
  'canonical with href first': [{ 'b.html': `<link href="${G}/old" rel="canonical">` }, /\/old redirects/],
  'structured data, nested': [{ 'b.html': html('/b', ld({ '@graph': [{ author: { url: `${G}/nope` } }] })) }, /\/nope does not exist/],
  'broken structured data': [{ 'b.html': html('/b', '<script type="application/ld+json">{oops</script>') }, /cannot be read/],
  'redirect to a redirect': [{ _redirects: '/old /older 301\n/older /a 301\n' }, /another redirect/],
  'redirect to a missing page': [{ _redirects: '/old /nope 301\n' }, /leads to a missing page/],
  'redirected page still built': [{ _redirects: '/b /a 301\n' }, /still built/],
};
for (const [name, [change, says]] of Object.entries(wrong)) test(name, () => assert.match(site(change), says));
