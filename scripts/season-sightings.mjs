// Counts research-grade iNaturalist sightings by month for the season guide and saves them,
// so anyone can check the months in app/guides/mushroom-foraging-by-season. Run: node scripts/season-sightings.mjs
import fs from "node:fs";
const until = "2026-12-21";
const taxa = [
  ["Morels", "Morchella", "genus"], ["Lobster mushroom", "Hypomyces lactifluorum", "species"], ["Chanterelles", "Cantharellus", "genus"],
  ["Chicken of the woods", "Laetiporus", "genus"], ["Porcini", "Boletus edulis", "species"], ["Giant puffball", "Calvatia gigantea", "species"],
  ["Hen of the woods", "Grifola frondosa", "species"], ["Honey mushrooms", "Armillaria", "genus"], ["Oyster mushroom", "Pleurotus ostreatus", "species"],
  ["Velvet foot", "Flammulina", "genus"], ["False morels", "Gyromitra", "genus"], ["False morel (one species)", "Gyromitra esculenta", "species"],
  ["Destroying angels, Europe", "Amanita virosa", "species"], ["Destroying angel, eastern North America", "Amanita bisporigera", "species"],
  ["Destroying angel, western North America", "Amanita ocreata", "species"], ["Death cap", "Amanita phalloides", "species"],
  ["Funeral bell", "Galerina marginata", "species"], ["Jack-o'-lantern, eastern North America", "Omphalotus illudens", "species"], ["Jack-o'-lantern, Europe", "Omphalotus olearius", "species"],
  // Used by app/guides/edible-wild-mushrooms-trail:
  ["Black trumpet, eastern North America", "Craterellus fallax", "species"], ["Black trumpet, western North America", "Craterellus calicornucopioides", "species"],
  ["Black trumpet, Europe", "Craterellus cornucopioides", "species"], ["Hedgehog mushrooms", "Hydnum", "genus"], ["Lion's mane", "Hericium erinaceus", "species"],
];
const places = { "North America": 97394, Europe: 97391 };
const get = async (u) => { for (let i = 0; i < 5; i++) { const r = await fetch("https://api.inaturalist.org/v1/" + u); if (r.ok) return r.json(); await new Promise((d) => setTimeout(d, 4000)); } throw new Error("failed " + u); };
const names = "Jan Feb Mar Apr May Jun Jul Aug Sep Oct Nov Dec".split(" ");
const run = (m) => { const all = m.reduce((a, b) => a + b, 0); for (let len = 1; len <= 12; len++) { let best = [-1, 0]; for (let s = 0; s < 12; s++) { let n = 0; for (let k = 0; k < len; k++) n += m[(s + k) % 12]; if (n > best[0]) best = [n, s]; } if (best[0] >= (all * 2) / 3) return `${names[best[1]]}–${names[(best[1] + len - 1) % 12]}`; } };
const rows = [];
for (const [label, taxon, rank] of taxa) {
  const hit = (await get(`taxa?q=${encodeURIComponent(taxon)}&rank=${rank}&is_active=true`)).results.find((t) => t.name === taxon);
  if (!hit) throw new Error("no taxon " + taxon);
  for (const [place, id] of Object.entries(places)) {
    const h = (await get(`observations/histogram?taxon_id=${hit.id}&place_id=${id}&quality_grade=research&d2=${until}&interval=month_of_year`)).results.month_of_year;
    const months = names.map((_, i) => h[i + 1] || 0), total = months.reduce((a, b) => a + b, 0);
    rows.push({ label, taxon, rank, taxonId: hit.id, place, search: `https://www.inaturalist.org/observations?taxon_id=${hit.id}&place_id=${id}&quality_grade=research&d2=${until}`, total, twoThirds: total >= 100 ? run(months) : null, months });
    await new Promise((d) => setTimeout(d, 1100));
  }
}
fs.writeFileSync("public/guides/mushroom-foraging-by-season/sightings.json", JSON.stringify({ source: "iNaturalist, research-grade observations", observedUntil: until, rangeNeeds: "100 or more sightings", counted: new Date().toISOString().slice(0, 10), places, rows }, null, 1) + "\n");
for (const r of rows) console.log(r.label, "|", r.place, "|", r.total, "|", r.twoThirds, "|", r.months.join(" "));
