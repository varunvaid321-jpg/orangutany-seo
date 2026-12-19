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
    title: "What a Winter Walk Reveals About Toronto’s Mushrooms",
    dek: "Fresh mushrooms are rare in a Toronto winter, but fallen logs and stumps still show what the forest’s fungi have been doing. Here is what to look for, and the one winter look-alike that can kill.",
    date: "2026-12-19",
    dateLabel: "December 19, 2026",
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
