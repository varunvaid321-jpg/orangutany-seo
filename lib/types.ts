export type SpeciesRecord = {
  slug: string;
  commonName: string;
  scientificName: string;
  taxonomy: {
    kingdom: string;
    phylum: string;
    class: string;
    order: string;
    family: string;
    genus: string;
  };
  summary: string;
  description: string;
  /** Source links placed on exact phrases of the description. The build fails if a phrase is missing. */
  claimLinks?: { text: string; url: string }[];
  identification: {
    cap?: string;
    gills?: string;
    stem?: string;
    sporePrint?: string;
    bruising?: string;
    odor?: string;
  };
  habitat: string;
  season: string;
  range: string;
  /** Published source for the range text, shown as a link under it. */
  rangeSource?: { label: string; url: string };
  lookAlikes: {
    name: string;
    slug?: string;
    distinction: string;
    image?: string;
    /** Badge for a look-alike that has no page of its own. */
    edibility?: "edible" | "edible-with-caution" | "inedible" | "toxic" | "deadly";
    /** Credit shown under `image`. */
    imageCredit?: { author: string; sourceUrl: string; license: string; licenseUrl: string };
    externalUrl?: string;
    externalSource?: string;
  }[];
  edibility: "edible" | "edible-with-caution" | "inedible" | "toxic" | "deadly";
  psychoactive?: boolean;
  edibilityNote: string;
  /** Shown at the top instead of an edibility badge when a deadly look-alike makes any eating signal unsafe (Doof DOOF-127-ENOKI-1602). */
  lookalikeWarning?: string;
  gbifKey: number;
  funFacts: string[];
  seoQueries: string[];
  stories: {
    title: string;
    text: string;
    location: string;
    source?: string;
    sourceUrl?: string;
  }[];
  images: SpeciesImage[];
  identificationImages?: {
    cap?: string;
    gills?: string;
    stem?: string;
    sporePrint?: string;
  };
};

export type SpeciesImage = {
  filename: string;
  alt: string;
  source: string;
  sourceUrl: string;
  author: string;
  license: string;
  licenseUrl: string;
  /** Set only after a person has checked the photo shows this view of this species. */
  view?: "full" | "cap" | "underside" | "stem" | "habitat";
  /** One-line field note shown under the photo in Field views. */
  note?: string;
  /** Optional link shown under the photo in Field views, e.g. to the matching look-alike comparison. */
  compare?: { href: string; label: string };
  /** Kept because an article cites this file, but left out of the species gallery (a better photo replaced it there). */
  hideInGallery?: boolean;
};
