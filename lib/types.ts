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
  lookAlikes: {
    name: string;
    slug?: string;
    distinction: string;
    /** File in this page's own photo folder. Shown only when `slug` has no page of its own; needs `imageCredit`. */
    image?: string;
    /** Says what `image` shows when the name alone does not, such as an underside. */
    imageAlt?: string;
    imageCredit?: Pick<SpeciesImage, "source" | "sourceUrl" | "author" | "license" | "licenseUrl">;
    externalUrl?: string;
    externalSource?: string;
  }[];
  edibility: "edible" | "edible-with-caution" | "inedible" | "psychoactive" | "toxic" | "deadly";
  psychoactive?: boolean;
  /** Shows the approved warning (fullWarning) as the label. Set it only when a cited source names a deadly look-alike. */
  deadlyLookalikes?: boolean;
  /** Replaces "must be cooked properly" beside the label, for species that can make people ill even after cooking. Needs a source. */
  cautionLine?: string;
  /** The whole search description, 160 characters at most, when the built one has no room for the warning and the look-alikes. */
  searchText?: string;
  /** Puts the whole edibilityNote in the "safe to eat" search answer, when the usual 280 characters would cut off a warning. Toxic species only. */
  fullSearchAnswer?: boolean;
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
