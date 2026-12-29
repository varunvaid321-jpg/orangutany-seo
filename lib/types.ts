export type SpeciesRecord = {
  /** Set to 2 on pages written to SPECIES-TEMPLATE.md. They use the template layout and must pass `npm run check:species`. */
  template?: 2;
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
    /** Flesh when cut, and any milk or colour change. Template pages only. */
    flesh?: string;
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
    /** Rating of the look-alike itself. Dangerous ones are listed first. Template pages only. */
    danger?: "deadly" | "toxic" | "other";
    /** Shows the card with its danger label and a link to the look-alike's page, but no photos, and makes no comparison page. Needs `slug`. */
    textOnly?: boolean;
    /** How to tell the pair apart, written for the comparison page and shown there in place of the two look-alike notes. */
    opening?: string;
    /** Matched photos: the same part of both species. `view` is our photo, `file` is from the look-alike's own page. Template pages only. */
    pair?: { view: NonNullable<SpeciesImage["view"]>; file: string; shows: string };
  }[];
  edibility: "edible" | "edible-with-caution" | "inedible" | "psychoactive" | "toxic" | "deadly" | "unknown";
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
  /** "At a glance" table. Template pages only. */
  glance?: { size: string; underside: string; sporePrint: string; growsWith: string; season: string; range: string };
  /** The fact, record or photo that only this page has, copied from its fact sheet. Not shown. Template pages only. */
  onlyHere?: string;
  /** What the names mean, older names and any naming confusion. Template pages only. */
  names?: string;
  /** Every source the page relies on, copied from its fact sheet. Template pages only. */
  sources?: { id: string; title: string; publisher: string; url: string; opened: string }[];
  /** Section -> source ids, e.g. { "identification.cap": ["S1", "S3"] }. Template pages only. */
  cites?: Record<string, string[]>;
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
  view?: "full" | "cap" | "underside" | "stem" | "cut" | "habitat";
  /** One-line field note shown under the photo in Field views. */
  note?: string;
  /** How the mushroom in the photo was identified, word for word from the fact sheet. Shown under the caption, also in a matched pair. Template pages only. */
  identified?: string;
  /** Optional link shown under the photo in Field views, e.g. to the matching look-alike comparison. */
  compare?: { href: string; label: string };
  /** Kept because an article cites this file, but left out of the species gallery (a better photo replaced it there). */
  hideInGallery?: boolean;
};
