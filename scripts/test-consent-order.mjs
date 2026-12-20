// Fails if any Google Analytics / AdSense <script src> tag appears in built HTML before the
// consent defaults run. Those tags must be injected by the consent script itself, because
// React hoists <script async> above inline scripts. Run after `next build`: node scripts/test-consent-order.mjs
import { readFileSync, readdirSync, statSync } from 'node:fs';
import { join } from 'node:path';
const files = [];
(function walk(d) { for (const f of readdirSync(d)) { const p = join(d, f); statSync(p).isDirectory() ? walk(p) : p.endsWith('.html') && !/google[0-9a-f]+\.html$/.test(f) && files.push(p); } })('out');
let bad = 0;
for (const f of files) {
  const h = readFileSync(f, 'utf8');
  const def = h.indexOf("gtag('consent','default'");
  const tag = h.search(/<(script|link)[^>]+(googletagmanager\.com|pagead2\.googlesyndication\.com)/);
  if (def < 0 || tag >= 0) { bad++; if (bad <= 5) console.error('FAIL', f, { def, tag }); }
}
console.log(`${files.length - bad}/${files.length} pages: consent defaults present, no Google tag in HTML`);
process.exit(bad ? 1 : 0);
