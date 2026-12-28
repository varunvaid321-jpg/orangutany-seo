/**
 * Large text: is anything worse than in another build of the site?
 * Opens every page at phone, tablet and desktop widths (320, 390, 768 and 1280 px) with 100, 150 and 200 percent
 * text. A page is worse if a piece of text runs past the screen or is cut off by its box and did not in the old
 * build. At 100 percent it is also worse if more words are broken in the middle.
 *
 * Run: node scripts/check-large-text.mjs <old out folder> <new out folder> [only pages with this in the address]
 * Needs Playwright with Chromium, which is not a dependency of this site. Takes a few minutes.
 */
import { createServer } from "node:http";
import { existsSync, readFileSync, readdirSync } from "node:fs";
import { extname, join, relative } from "node:path";
import { chromium } from "playwright";

const [oldDir, newDir, only = ""] = process.argv.slice(2);
if (!oldDir || !newDir) {
  console.error("Usage: node scripts/check-large-text.mjs <old out folder> <new out folder> [part of an address]");
  process.exit(2);
}
const WIDTHS = [320, 390, 768, 1280];
const SIZES = [100, 150, 200];
const TYPES = { ".html": "text/html", ".css": "text/css", ".woff2": "font/woff2" };
const PIXEL = Buffer.from("R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7", "base64");

const serve = (dir) =>
  new Promise((done) => {
    const server = createServer((req, res) => {
      const file = join(dir, decodeURIComponent(new URL(req.url, "http://x").pathname));
      // One clear pixel stands in for every photo: pages open much faster, and no alt text takes up room.
      if (/\.(jpe?g|png|webp|gif|svg)$/i.test(file)) return res.writeHead(200, { "content-type": "image/gif" }).end(PIXEL);
      if (!TYPES[extname(file)] || !existsSync(file)) return res.writeHead(404).end();
      res.writeHead(200, { "content-type": TYPES[extname(file)] }).end(readFileSync(file));
    }).listen(0, () => done(server));
  });

/** Runs in the page. */
const measure = () => {
  const screen = document.documentElement.clientWidth;
  const range = document.createRange();
  const past = [];
  const broken = [];
  const walk = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
  for (let node = walk.nextNode(); node; node = walk.nextNode()) {
    const text = node.data.trim();
    const box = node.parentElement;
    if (!text || box.closest("script,style,noscript,template") || !box.checkVisibility({ visibilityProperty: true })) continue;
    range.selectNodeContents(node);
    const rects = [...range.getClientRects()].filter((r) => r.width > 1 && r.height > 1);
    if (!rects.length) continue;
    // How far the text may reach: the screen, or a box around it that hides the rest. A box that scrolls is fine.
    let right = screen;
    let scrolls = false;
    for (let up = box; up && up !== document.body; up = up.parentElement) {
      const how = getComputedStyle(up).overflowX;
      if (how === "auto" || how === "scroll") { scrolls = true; break; }
      if (how !== "visible") right = Math.min(right, up.getBoundingClientRect().right);
    }
    const truncated = getComputedStyle(box).textOverflow === "ellipsis";
    if (!scrolls && !truncated && Math.max(...rects.map((r) => r.right)) > right + 1) past.push(text.slice(0, 60));
    for (const word of node.data.matchAll(/[\p{L}\p{M}\d'’]+/gu)) {
      range.setStart(node, word.index);
      range.setEnd(node, word.index + word[0].length);
      const tops = new Set([...range.getClientRects()].filter((r) => r.width > 0).map((r) => Math.round(r.top)));
      if (tops.size > 1) broken.push(word[0]);
    }
  }
  return { past, broken };
};

const pages = readdirSync(newDir, { recursive: true })
  .map(String)
  .filter((f) => f.endsWith(".html") && f.includes(only) && existsSync(join(oldDir, f)))
  .sort();
const servers = [await serve(oldDir), await serve(newDir)];
const browser = await chromium.launch();
const total = {};
let worse = 0;
const todo = [...pages];

await Promise.all(Array.from({ length: 4 }, async () => {
  const context = await browser.newContext({ javaScriptEnabled: false });
  const page = await context.newPage();
  for (let file = todo.shift(); file; file = todo.shift()) {
    const found = [];
    for (const server of servers) {
      await page.goto(`http://localhost:${server.address().port}/${relative(".", file)}`);
      const results = {};
      for (const width of WIDTHS) {
        await page.setViewportSize({ width, height: 844 });
        for (const size of SIZES) {
          await page.evaluate((s) => { document.documentElement.style.fontSize = `${s}%`; }, size);
          results[`${width} px, ${size}%`] = await page.evaluate(measure);
        }
      }
      found.push(results);
    }
    const [before, after] = found;
    for (const key of Object.keys(after)) {
      const t = (total[key] ??= { oldPast: 0, newPast: 0, oldBroken: 0, newBroken: 0 });
      t.oldPast += before[key].past.length > 0;
      t.newPast += after[key].past.length > 0;
      t.oldBroken += before[key].broken.length > 0;
      t.newBroken += after[key].broken.length > 0;
      const normal = key.endsWith(" 100%");
      // By the words themselves, not the count: one label newly cut off must not hide behind another that got fixed.
      const left = [...before[key].past];
      const added = after[key].past.filter((x) => {
        const i = left.indexOf(x);
        if (i < 0) return true;
        left.splice(i, 1);
        return false;
      });
      if (added.length || (normal && after[key].broken.length > before[key].broken.length)) {
        worse++;
        console.log(`WORSE ${file} at ${key}: ${before[key].past.length} -> ${after[key].past.length} past the edge`,
          JSON.stringify(added.slice(0, 4)),
          normal && after[key].broken.length ? `broken: ${after[key].broken.slice(0, 4)}` : "");
      }
    }
  }
}));
await browser.close();
servers.forEach((s) => s.close());

console.log(`\n${pages.length} pages. Pages with text past the edge, and with a broken word, old -> new:`);
for (const [key, t] of Object.entries(total)) console.log(`${key}: ${t.oldPast} -> ${t.newPast}, broken ${t.oldBroken} -> ${t.newBroken}`);
console.log(worse ? `${worse} measurements are worse` : "No page is worse");
process.exit(worse ? 1 : 0);
