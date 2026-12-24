// Private example of look-alike labels in a news article. Not a page of the site: scripts/test-news-labels.mjs puts it in app/ for the test and takes it out again.
import type { Metadata } from "next";
import { NewsSpeciesPhoto } from "@/components/news/news-species-photo";
import { COMPARISON_UNDERSIDES, type UndersidePhoto } from "@/lib/comparison-undersides";

export const metadata: Metadata = { title: "Label example", robots: { index: false, follow: false } };

const U = COMPARISON_UNDERSIDES;
const field = U["agaricus-campestris-vs-amanita-phalloides"], horse = U["agaricus-arvensis-vs-amanita-phalloides"], velvet = U["flammulina-velutipes-vs-galerina-marginata"], chanterelle = U["cantharellus-cibarius-vs-hygrophoropsis-aurantiaca"];
const stainer: UndersidePhoto = {
  src: "/images/species/agaricus-xanthodermus/inat-29713843.jpg", width: 2048, height: 1536,
  alt: "Yellow Stainers in wood chips: white caps, brown gills, a wide ring and a white stem with soil on the base",
  caption: "Brown gills, a wide ring, soil on the base", author: "Cindy Trubovitz", source: "https://www.inaturalist.org/photos/29713843", license: "CC BY-SA 4.0", licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/",
};

const PAIRS: { title: string; photos: [string, UndersidePhoto, string?][] }[] = [
  { title: "Edible and deadly: gills and base", photos: [["Field Mushroom", field.a, "agaricus-campestris"], ["Death Cap", field.b, "amanita-phalloides"]] },
  { title: "Edible and toxic: gills, ring and base", photos: [["Horse Mushroom", horse.a, "agaricus-arvensis"], ["Yellow Stainer", stainer, "agaricus-xanthodermus"]] },
  { title: "Deadly look-alike and deadly: stem under the cap", photos: [["Velvet Shank", velvet.a, "flammulina-velutipes"], ["Funeral Bell", velvet.b, "galerina-marginata"]] },
  { title: "No species given, so no label", photos: [["Ridges", chanterelle.a], ["Gills", chanterelle.b]] },
];

export default function Page() {
  return (
    <main className="mx-auto max-w-3xl px-4 py-8">
      <article>
        <h1 className="text-2xl font-bold">Look-alike labels: example</h1>
        {PAIRS.map((p) => (
          <section key={p.title} className="mt-8">
            <h2 className="mb-3 text-lg font-semibold">{p.title}</h2>
            <div className="grid grid-cols-2 gap-3">
              {p.photos.map(([name, u, species]) => (
                <NewsSpeciesPhoto key={name} src={u.src} alt={u.alt} species={species}>
                  <strong>{name}.</strong> {u.caption}. Photo: <a href={u.source}>{u.author}</a>, <a href={u.licenseUrl}>{u.license}</a>{u.changes ? `. ${u.changes}` : ""}
                </NewsSpeciesPhoto>
              ))}
            </div>
          </section>
        ))}
      </article>
    </main>
  );
}
