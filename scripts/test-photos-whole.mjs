// Every content photo must be shown whole (object-fit: contain), never cropped.
// Usage: node scripts/test-photos-whole.mjs <appBase> <guideBase> [shotDir]
import { chromium, webkit, firefox } from "playwright";
const [app, guide, shots] = process.argv.slice(2);
const pages = [[app, "/"], [guide, "/mushrooms/laetiporus-sulphureus"], [guide, "/compare/cantharellus-cibarius-vs-omphalotus-olearius"], [guide, "/mushrooms/hygrophoropsis-aurantiaca"], [guide, "/articles/how-to-identify-poisonous-mushrooms"], [guide, "/mushrooms"]];
let fails = 0;
for (const [en, eng] of Object.entries({ chromium, webkit, firefox })) {
  const b = await eng.launch();
  for (const w of [320, 390, 768, 1280]) for (const [base, pth] of pages) {
    const p = await b.newPage({ viewport: { width: w, height: 900 }, deviceScaleFactor: 2 });
    await p.route("**/api/**", (r) => r.fulfill({ json: { user: null, tier: "anonymous", used: 0, limit: 3 } }));
    await p.goto(base + pth, { waitUntil: "load" });
    await p.evaluate(async () => { for (let y = 0; y < document.body.scrollHeight; y += 700) { scrollTo(0, y); await new Promise((r) => setTimeout(r, 25)); } });
    const r = await p.evaluate(() => {
      const imgs = [...document.querySelectorAll("img")].filter((i) => i.getBoundingClientRect().width > 60 && !i.closest("header,footer") && !/logo|icon|avatar/i.test(i.src + i.alt));
      const cropped = imgs.filter((i) => getComputedStyle(i).objectFit === "cover" && parseFloat(getComputedStyle(i).opacity) > 0.5).map((i) => i.src.split("/").slice(-2).join("/"));
      return { n: imgs.length, cropped, h: document.documentElement.scrollWidth > document.documentElement.clientWidth + 1 };
    });
    const bad = r.cropped.length || r.h || r.n === 0;
    if (bad) fails++;
    console.log(`${bad ? "FAIL" : "PASS"} ${en} ${w} ${pth} photos=${r.n} cropped=${r.cropped.length}${r.cropped.length ? " " + r.cropped.slice(0, 2).join(",") : ""} hscroll=${r.h}`);
    if (shots && en === "chromium" && w === 390 && pth.startsWith("/compare")) { const el = await p.$("main img"); await el.scrollIntoViewIfNeeded(); await p.evaluate(() => scrollBy(0, -100)); await p.screenshot({ path: `${shots}/whole-compare-390.png` }); }
    if (shots && en === "chromium" && w === 390 && pth === "/") { const el = await p.$("section:has-text('In season near you') ul"); if (el) { await el.scrollIntoViewIfNeeded(); await p.screenshot({ path: `${shots}/whole-home-390.png` }); } }
    await p.close();
  }
  await b.close();
}
console.log("fails:", fails);
