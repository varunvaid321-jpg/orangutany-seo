// News article checks (Playwright emulation). Usage: node scripts/test-news-article.mjs [base=http://localhost:4791] [shotDir]
import { chromium, webkit, firefox } from "playwright";
const BASE = process.argv[2] || "http://localhost:4791"; const SHOT = process.argv[3];
const fails = []; let n = 0; const ok = (c, m) => { n++; if (!c) fails.push(m); };
for (const [en, eng] of Object.entries({ chromium, webkit, firefox })) {
  const b = await eng.launch();
  for (const w of [320, 390, 768, 1280]) {
    const p = await b.newPage({ viewport: { width: w, height: 900 } }); const errs = []; p.on("pageerror", (e) => errs.push(e.message));
    await p.route("https://orangutany.com/api/track", (r) => r.fulfill({ body: "{}" }));
    await p.goto(BASE + "/news/pasadena-death-cap-warning", { waitUntil: "load" });
    await p.evaluate(async () => { for (let y = 0; y < document.body.scrollHeight; y += 500) { scrollTo(0, y); await new Promise((r) => setTimeout(r, 30)); } });
    await p.waitForTimeout(800);
    const r = await p.evaluate(() => {
      const imgs = [...document.querySelectorAll("article img")];
      const ld = [...document.querySelectorAll('script[type="application/ld+json"]')].map((s) => { try { return JSON.parse(s.textContent); } catch { return null; } }).find((x) => x?.["@type"] === "NewsArticle");
      const t = document.body.innerText;
      const nav = [...document.querySelectorAll("header a")].map((a) => a.textContent.trim());
      const blocks = ["30-second version", "Species card", "In Southern California", "the first hour", "What officials are saying", "The bigger picture", "Did you know?", "Sources", "Related"].filter((k) => !t.toLowerCase().includes(k.toLowerCase()));
      const danger = [...document.querySelectorAll("article *")].filter((e) => /safe to eat|is edible|are edible/i.test(e.childNodes[0]?.nodeValue || "")).map((e) => e.textContent.slice(0, 60));
      return {
        srcs: imgs.map((i) => i.currentSrc || i.src),
        ovf: document.documentElement.scrollWidth - innerWidth,
        broken: imgs.filter((i) => i.complete && i.naturalWidth === 0).map((i) => i.src.slice(-40)),
        cover: imgs.filter((i) => getComputedStyle(i).objectFit === "cover").length,
        uncredited: [...document.querySelectorAll("article figure")].filter((f) => !/Photo:/.test(f.textContent)).length,
        ads: document.querySelectorAll("[data-ad-slot]").length,
        ld: ld ? ld.author?.name + "|" + ld.headline.slice(0, 20) : null,
        byline: /By\s+Sofia Andersson/.test(t) && !!document.querySelector('article header a[href="/authors/sofia-andersson"]'), badByline: /Varun|Orangutany Team/.test(document.querySelector("article").innerText),
        endLine: t.includes("Never eat a wild mushroom based on an app, a photo or an article."),
        newsAfterScan: nav.indexOf("News") === nav.indexOf("Scan Photo") + 1,
        missing: blocks, danger,
      };
    });
    const tag = `${en} ${w}`;
    if (w === 390) {
      const hashes = await p.evaluate(async (srcs) => Promise.all(srcs.map(async (u) => { const buf = await (await fetch(u)).arrayBuffer(); const h = await crypto.subtle.digest("SHA-256", buf); return [...new Uint8Array(h)].slice(0, 8).map((x) => x.toString(16)).join(""); })), r.srcs);
      const seen = new Map(); const dups = [];
      hashes.forEach((h, i) => { if (seen.has(h)) dups.push(r.srcs[seen.get(h)].split("/").slice(-2).join("/") + " = " + r.srcs[i].split("/").slice(-2).join("/")); else seen.set(h, i); });
      ok(!dups.length, `${tag}: same photo used twice: ${dups.join("; ")}`);
    }
    ok(r.ovf <= 1, `${tag}: sideways scroll ${r.ovf}px`); ok(!r.broken.length, `${tag}: broken images ${r.broken}`); ok(r.cover === 0, `${tag}: ${r.cover} cropped photos`);
    ok(r.uncredited === 0, `${tag}: ${r.uncredited} photos without credit`); ok(r.ads === 0, `${tag}: ad slot visible`); ok(r.ld === "Sofia Andersson|Death Caps Are Back:", `${tag}: NewsArticle schema ${r.ld}`);
    ok(r.byline && !r.badByline, `${tag}: byline`); ok(r.endLine, `${tag}: closing safety line`); ok(r.newsAfterScan, `${tag}: News tab not right after Scan Photo`);
    ok(!r.missing.length, `${tag}: missing blocks ${r.missing}`); ok(!r.danger.length, `${tag}: says safe/edible: ${r.danger}`); ok(!errs.length, `${tag}: page error ${errs[0]}`);
    if (SHOT && en === "webkit" && (w === 390 || w === 1280)) await p.screenshot({ path: `${SHOT}/news-${w}.png`, fullPage: true });
    await p.close();
  }
  // Every news article except the one that was live before the rule: no tick anywhere, and labels below the photo
  const list = await b.newPage(); await list.goto(BASE + "/news");
  const slugs = (await list.locator('main a[href^="/news/"]').evaluateAll((a) => [...new Set(a.map((x) => x.getAttribute("href")))])).filter((h) => h !== "/news/pasadena-death-cap-warning");
  ok(slugs.length > 0, `${en}: no other article found on /news`);
  for (const s of slugs) {
    await list.goto(BASE + s, { waitUntil: "load" });
    const r = await list.evaluate(() => ({
      tick: /[\u2705\u2611\u2713\u2714]/.test(document.querySelector("article").textContent) || !!document.querySelector('article svg[class*="check"]'),
      over: [...document.querySelectorAll("article figure")].filter((f) => { const i = f.querySelector("img")?.getBoundingClientRect(); return i && [...f.querySelectorAll("p,span")].some((l) => /^\W*(Deadly|Toxic|Edible|Not edible)/.test(l.textContent) && l.getBoundingClientRect().height > 0 && l.getBoundingClientRect().top < i.bottom - 1); }).length,
    }));
    ok(!r.tick, `${en}: ${s} shows a tick`); ok(!r.over, `${en}: ${s} has a label on a photo`);
  }
  await list.close();
  const p = await b.newPage(); await p.goto(BASE + "/news"); ok(await p.locator('a[href="/news/pasadena-death-cap-warning"]').count() === 1, `${en}: /news lists the article`); ok(/By Sofia Andersson/.test(await p.innerText("body")), `${en}: /news card byline`); await p.close();
  await b.close();
}
console.log(fails.join("\n")); console.log(`${n - fails.length}/${n} pass`); process.exit(fails.length ? 1 : 0);
