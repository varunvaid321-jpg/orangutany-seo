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
