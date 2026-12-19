import { chromium, webkit, firefox } from "playwright";
const [base, outDir, tag] = process.argv.slice(2);
const pages = ["/mushrooms/laetiporus-sulphureus", "/compare/cantharellus-cibarius-vs-omphalotus-olearius", "/mushrooms/omphalotus-olearius", "/compare/agaricus-campestris-vs-amanita-phalloides", "/articles/how-to-identify-poisonous-mushrooms"];
const engines = { chromium, webkit, firefox };
let fails = 0;
for (const [en, eng] of Object.entries(engines)) {
  const b = await eng.launch();
  for (const w of [320, 390, 768, 1280]) for (const pth of pages) {
    const p = await b.newPage({ viewport: { width: w, height: 900 }, deviceScaleFactor: 2 });
    const r = await p.goto(base + pth, { waitUntil: "load" }).catch(() => null);
    await p.evaluate(async () => { for (let y = 0; y < document.body.scrollHeight; y += 600) { window.scrollTo(0, y); await new Promise(r => setTimeout(r, 30)); } });
    const res = await p.evaluate(() => {
      const imgs = [...document.querySelectorAll("main img, article img, img")].filter(i => i.getBoundingClientRect().width > 60);
      const texts = [...document.querySelectorAll("span,p,div,figcaption")].filter(e => [...e.childNodes].some(n => n.nodeType === 3 && n.textContent.trim().length > 1));
      let overlaps = []; let notRated = document.body.innerText.includes("Not rated");
      for (const t of texts) { const tr = t.getBoundingClientRect(); if (!tr.width) continue;
        for (const i of imgs) { const ir = i.getBoundingClientRect();
          const x = Math.min(tr.right, ir.right) - Math.max(tr.left, ir.left), y = Math.min(tr.bottom, ir.bottom) - Math.max(tr.top, ir.top);
          if (x > 4 && y > 4 && !i.closest("header") ) { overlaps.push(t.textContent.trim().slice(0, 30)); break; } } }
      const hscroll = document.documentElement.scrollWidth > document.documentElement.clientWidth + 1;
      return { overlaps: [...new Set(overlaps)], notRated, hscroll };
    });
    const bad = res.overlaps.length || res.notRated || res.hscroll || !r || r.status() !== 200;
    if (bad) fails++;
    console.log(`${bad ? "FAIL" : "PASS"} ${en} ${w} ${pth} overlaps=${res.overlaps.length}${res.overlaps.length ? " " + JSON.stringify(res.overlaps.slice(0, 4)) : ""} notRated=${res.notRated} hscroll=${res.hscroll}`);
    if (en === "chromium" && w === 390 && pth.includes("cantharellus-cibarius-vs-omphalotus")) await p.screenshot({ path: `${outDir}/jol-${tag}-390.png`, fullPage: false, clip: undefined });
    await p.close();
  }
  await b.close();
}
console.log(`fails: ${fails}`);
