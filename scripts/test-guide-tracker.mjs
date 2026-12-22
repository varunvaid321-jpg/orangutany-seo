// Browser test for the guide usage tracker. Serves a local build as https://guide.orangutany.com (route interception)
// and captures what would be sent to orangutany.com/api/track. Usage: node scripts/test-guide-tracker.mjs [localOut=http://localhost:4790]
import { chromium, webkit, firefox } from "playwright";
const LOCAL = process.argv[2] || "http://localhost:4790";
const fails = []; let n = 0; const ok = (c, m) => { n++; if (!c) fails.push(m); };
for (const [ename, eng] of Object.entries({ chromium, webkit, firefox })) {
  const b = await eng.launch(); const ctx = await b.newContext({ viewport: { width: 390, height: 900 } });
  const sent = []; const errs = [];
  await ctx.route("https://guide.orangutany.com/**", async (r) => { const u = new URL(r.request().url()); const res = await fetch(LOCAL + u.pathname + u.search).catch(() => null); if (!res) return r.abort(); return r.fulfill({ status: res.status, headers: { "content-type": res.headers.get("content-type") || "text/html" }, body: Buffer.from(await res.arrayBuffer()) }); });
  await ctx.route("https://orangutany.com/api/track", (r) => { sent.push({ ct: r.request().headers()["content-type"], cred: r.request().headers()["cookie"], body: JSON.parse(r.request().postData() || "{}") }); return r.fulfill({ status: 200, headers: { "access-control-allow-origin": "https://guide.orangutany.com" }, body: '{"ok":true}' }); });
  await ctx.route("https://orangutany.com/**", (r) => (r.request().url().includes("/api/track") ? r.fallback() : r.fulfill({ body: "<html>app</html>", contentType: "text/html" })));
  const p = await ctx.newPage(); p.on("pageerror", (e) => errs.push(e.message));
  await p.goto("https://guide.orangutany.com/mushrooms/amanita-muscaria", { waitUntil: "load" }); await p.waitForTimeout(1500);
  const v = sent.filter((s) => s.body.event === "guide_view");
  ok(v.length === 1 && v[0].body.metadata.section === "mushrooms" && v[0].body.metadata.page === "/mushrooms/amanita-muscaria", `${ename}: species view sent once (${JSON.stringify(v.map((x) => x.body))})`);
  ok(v[0]?.ct?.startsWith("text/plain") && !v[0]?.cred, `${ename}: plain-text, no cookies (${v[0]?.ct})`);
  await p.goto("https://guide.orangutany.com/compare/cantharellus-cibarius-vs-omphalotus-olearius", { waitUntil: "load" }); await p.waitForTimeout(1200);
  ok(sent.some((s) => s.body.event === "guide_view" && s.body.metadata.section === "compare"), `${ename}: compare view sent`);
  const link = p.locator('a[href^="https://orangutany.com"]:visible').first(); await link.scrollIntoViewIfNeeded().catch(() => {});
  if (await link.count()) {
    const before = sent.length;
    await Promise.all([ctx.waitForEvent("page", { timeout: 4000 }).then((pp) => pp.close()).catch(() => {}), link.click().catch(() => {})]);
    await p.waitForTimeout(1000);
    const c = sent.slice(before).find((s) => s.body.event === "guide_click");
    ok(c && c.body.metadata.from === "compare" && ["scan", "upgrade", "other"].includes(c.body.metadata.target), `${ename}: click into app tagged (${JSON.stringify(c?.body)})`);
  } else ok(false, `${ename}: no link to orangutany.com on compare page`);
  for (const [from, want] of [["https://www.google.com/search?q=private+words", "google"], ["https://private-id-7.example.net/a", "other"], ["https://orangutany.com/", undefined], [undefined, "direct"]]) {
    const k = sent.length; const q = await ctx.newPage(); await q.goto("https://guide.orangutany.com/mushrooms/amanita-muscaria", { waitUntil: "load", referer: from }); await q.waitForTimeout(1200);
    const m = sent.slice(k).find((s) => s.body.event === "guide_view")?.body.metadata; ok(m && m.ref === want && !JSON.stringify(m).includes("private"), `${ename}: visit from ${from} reported as ${m?.ref}`); await q.close();
  }
  ok(!errs.length, `${ename}: no page errors (${errs[0]})`);
  await b.close();
}
// Not on the real hostname (e.g. localhost preview): nothing is sent
{ const b = await chromium.launch(); const p = await b.newPage(); let hits = 0; await p.route("https://orangutany.com/api/track", (r) => { hits++; return r.fulfill({ body: "{}" }); });
  await p.goto(LOCAL + "/mushrooms/amanita-muscaria", { waitUntil: "load" }); await p.waitForTimeout(1200); ok(hits === 0, `localhost preview sends nothing (${hits})`); await b.close(); }
console.log(fails.join("\n")); console.log(`${n - fails.length}/${n} pass`); process.exit(fails.length ? 1 : 0);
