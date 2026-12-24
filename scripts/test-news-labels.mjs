// Look-alike labels on a real page, in three browsers and three sizes. Needs Playwright: PLAYWRIGHT=/path/to/node_modules/x.js node scripts/test-news-labels.mjs [picture folder]
import { spawn } from "node:child_process";
import { cpSync, existsSync, mkdirSync, rmSync } from "node:fs";
import { createRequire } from "node:module";
const { chromium, webkit, firefox } = createRequire(process.env.PLAYWRIGHT || import.meta.url)("playwright");
const ROOT = new URL("..", import.meta.url).pathname, DIR = ROOT + "app/news-label-example", PORT = 4793, URL_ = `http://localhost:${PORT}/news-label-example`, shots = process.argv[2];
// Every photo in order, with the label it must have. "" = not rated, so none. A missing component or label fails here.
const WANT = ["Edible species", "⚠Deadly: poisonous", "Edible species", "⚠Toxic: poisonous", "!Deadly look-alike", "⚠Deadly: poisonous", "", ""];
if (existsSync(DIR)) throw new Error(`${DIR} is already there`);
const hadAgents = existsSync(ROOT + "AGENTS.md");
let n = 0, bad = 0; const ok = (c, m) => { n++; if (!c) { bad++; console.log("BAD", m); } };
let server;
try {
  mkdirSync(DIR + "/unknown", { recursive: true });
  cpSync(ROOT + "scripts/news-label-example/page.tsx", DIR + "/page.tsx"); cpSync(ROOT + "scripts/news-label-example/unknown.tsx", DIR + "/unknown/page.tsx");
  server = spawn(process.execPath, [ROOT + "node_modules/next/dist/bin/next", "dev", "-p", String(PORT)], { cwd: ROOT, stdio: "ignore" });
  let first; for (let i = 0; i < 90 && !first; i++) { await new Promise((r) => setTimeout(r, 700)); first = await fetch(URL_).catch(() => null); }
  ok(first?.status === 200, `example page answers ${first?.status}`);
  const unknown = await fetch(URL_ + "/unknown"); ok(unknown.status === 500, `a species without a record answers ${unknown.status}, not an error`);
  await Promise.all(Object.entries({ chromium, webkit, firefox }).map(async ([name, eng]) => {
    const b = await eng.launch();
    for (const w of [320, 390, 1280]) {
      const p = await b.newPage({ viewport: { width: w, height: 900 } }), tag = `${name} ${w}`; await p.route(/^https:/, (r) => r.abort()); await p.goto(URL_);
      await p.evaluate(async () => { for (const i of document.querySelectorAll("article img")) { i.scrollIntoView(); if (!i.complete) await new Promise((r) => { i.onload = i.onerror = r; }); await i.decode().catch(() => {}); } });
      const got = await p.locator("article figure").evaluateAll((a) => a.map((f) => {
        const i = f.querySelector("img"), l = [...f.querySelectorAll("p")].find((x) => !x.closest("figcaption")), c = f.querySelector("figcaption"), g = (e) => e.getBoundingClientRect(), s = l && getComputedStyle(l);
        return { text: l ? l.textContent : "", whole: getComputedStyle(i).objectFit === "contain" && i.naturalWidth > 0, below: !l || g(l).top >= g(i).bottom - 1, caption: g(c).top >= g(l || i).bottom - 1, fits: !l || l.scrollWidth <= l.clientWidth, small: !s || g(l).height < 60, credit: /Photo: .+CC BY/.test(c.textContent) };
      }));
      ok(JSON.stringify(got.map((x) => x.text)) === JSON.stringify(WANT), `${tag}: labels ${JSON.stringify(got.map((x) => x.text))}`);
      for (const k of ["whole", "below", "caption", "fits", "small", "credit"]) ok(got.length === WANT.length && got.every((x) => x[k]), `${tag}: ${k} ${got.map((x) => +x[k])}`);
      ok(!/[\u2705\u2611\u2713\u2714]/.test(await p.locator("article").innerText()) && !(await p.locator('article svg[class*="check"]').count()), `${tag}: a tick`);
      ok(await p.evaluate(() => document.documentElement.scrollWidth <= innerWidth), `${tag}: sideways scroll`);
      if (shots && name === "chromium" && w !== 320) await p.locator("article").screenshot({ path: `${shots}/labels-${w}.png` });
      await p.close();
    }
    await b.close();
  }));
} finally {
  server?.kill(); rmSync(DIR, { recursive: true, force: true }); rmSync(ROOT + ".next/dev", { recursive: true, force: true, maxRetries: 5, retryDelay: 300 }); if (!hadAgents) rmSync(ROOT + "AGENTS.md", { force: true });
}
console.log(`NEWS LABEL PAGE ${bad ? "FAILED" : "PASSED"} (${n - bad}/${n})`); process.exit(bad ? 1 : 0);
