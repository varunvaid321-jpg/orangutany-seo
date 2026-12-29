export interface NewsItem {
  slug: string;
  title: string;
  dek: string;
  date: string; // ISO
  dateLabel: string;
  image: string;
  imageAlt: string;
  region: string;
  /** Byline shown on the article and the /news card. Required for every news item. */
  author: string;
  /** Credit for the card photo, shown under the card. Required: most licences ask for it wherever the photo appears. */
  photo: { author: string; site: string; sourcePage: string; license: string; licenseUrl: string };
}

export const newsItems: NewsItem[] = [
  {
    slug: "/news/santa-cruz-fungus-fair",
    title: "Santa Cruz Fungus Fair Returns January 8–10, 2027, With Experts to Look at Your Finds",
    dek: "Volunteers are about to collect hundreds of species of local fungi for the display. Hours, ticket prices and talks, and how to bring a find or a photo for the experts to look at.",
    date: "2026-12-28",
    dateLabel: "December 28, 2026",
    image: "/news/santa-cruz-fungus-fair/fair-woodland-display.jpg",
    imageAlt: "A recreated woodland floor at the Santa Cruz Fungus Fair, covered in labelled wild mushrooms including red-and-white fly agarics, beside a green sign reading Oaks",
    region: "Santa Cruz, California",
    author: "Puja Vaid",
    photo: { author: "Grendelkhan", site: "Wikimedia Commons", sourcePage: "https://commons.wikimedia.org/wiki/File:Display_at_the_Santa_Cruz_Fungus_Fair.gk.jpg", license: "CC BY-SA 3.0", licenseUrl: "https://creativecommons.org/licenses/by-sa/3.0/" },
  },
  {
    slug: "/news/toronto-winter-fungi",
    title: "Toronto’s Winter Mushrooms: What a December Ravine Walk Reveals",
    dek: "Fresh mushrooms are rare in a Toronto winter, but the city’s logs and stumps are still busy with fungi. How to read them, how to check a turkey tail, and why a mushroom that still fruits in the cold has a deadly look-alike.",
    date: "2026-12-20",
    dateLabel: "December 20, 2026",
    image: "/news/toronto-winter-fungi/turkey-tail-hero-vaughan-log.jpg",
    imageAlt: "A full rosette of banded turkey tail on a dead log in early March, with snow at the edge",
    region: "Toronto, Ontario",
    author: "Puja Vaid",
    photo: { author: "Steph Pereira", site: "iNaturalist", sourcePage: "https://www.inaturalist.org/observations/108220099", license: "CC0 1.0", licenseUrl: "https://creativecommons.org/publicdomain/zero/1.0/" },
  },
  {
    slug: "/news/pasadena-death-cap-warning",
    title: "Death Caps Are Back: Why Pasadena Is Telling People Not to Pick Mushrooms",
    dek: "After El Niño rains, Pasadena's health department is warning residents not to forage. California's last season brought 50 poisonings and 4 deaths.",
    date: "2026-12-19",
    dateLabel: "December 19, 2026",
    image: "/images/species/amanita-phalloides/04-mature.jpg",
    imageAlt: "Two death cap mushrooms (Amanita phalloides) standing whole on a leafy forest floor",
    region: "Southern California",
    author: "Sofia Andersson",
    photo: { author: "Holger Krisp", site: "Wikimedia Commons", sourcePage: "https://commons.wikimedia.org/wiki/File:Gr%C3%BCne_Gift-Wulstling_Amanita_phalloides.jpg", license: "CC BY-SA 4.0", licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/" },
  },
];
