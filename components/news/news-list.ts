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
}

export const newsItems: NewsItem[] = [
  {
    slug: "/news/toronto-winter-fungi",
    title: "Toronto’s Winter Mushrooms: What a December Ravine Walk Reveals",
    dek: "Fresh mushrooms are rare in a Toronto winter, but the city’s logs and stumps are still busy with fungi. How to read them, how to check a turkey tail, and why the one mushroom that fruits in the cold has a deadly look-alike.",
    date: "2026-12-20",
    dateLabel: "December 20, 2026",
    image: "/news/toronto-winter-fungi/turkey-tail-hero-vaughan-log.jpg",
    imageAlt: "A full rosette of banded turkey tail on a dead log in early March, with snow at the edge",
    region: "Toronto, Ontario",
    author: "Puja Vaid",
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
  },
];
