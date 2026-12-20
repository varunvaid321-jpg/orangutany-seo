export type Photo = {
  src: string;
  alt: string;
  caption: string;
  author: string;
  site: string;
  sourcePage: string;
  license: string;
};

export type RelatedPhoto = {
  href: string;
  title: string;
  src: string;
  alt: string;
  author: string;
  site: string;
  sourcePage: string;
  license: string;
};

/** Licence deed links shown next to every credit (Doof NEWS-002-POSTPUB). */
export const LICENSE_URL: Record<string, string> = {
  "CC0 1.0": "https://creativecommons.org/publicdomain/zero/1.0/",
  "CC BY 4.0": "https://creativecommons.org/licenses/by/4.0/",
  "CC BY-SA 4.0": "https://creativecommons.org/licenses/by-sa/4.0/",
  "CC BY-SA 3.0": "https://creativecommons.org/licenses/by-sa/3.0/",
  "CC BY 2.0": "https://creativecommons.org/licenses/by/2.0/",
};

const DIR = "/news/toronto-winter-fungi";

export const PHOTOS: {
  hero: Photo;
  card: Photo;
  pairLeft: Photo;
  poreDetail: Photo;
  pairRight: Photo;
  velvet: Photo;
  galerina: Photo;
  related: RelatedPhoto[];
} = {
  hero: {
    src: `${DIR}/turkey-tail-hero-vaughan-log.jpg`,
    alt: "A full rosette of blue-grey banded turkey tail on a dead hardwood log in early March, with snow at the edge and dry leaves below",
    caption: "A full-grown turkey tail rosette on a dead log in Vaughan, Ontario, in early March, with the last snow still on the ground.",
    author: "Steph Pereira",
    site: "iNaturalist",
    sourcePage: "https://www.inaturalist.org/observations/108220099",
    license: "CC0 1.0",
  },
  card: {
    src: `${DIR}/turkey-tail-banded-cluster-montreal.jpg`,
    alt: "A tall stacked cluster of turkey tail brackets on a stump, each cap ringed with brown, tan and cream bands",
    caption: "The banded tops of turkey tail, stacked on a hardwood stump in Montréal, Quebec.",
    author: "Patrice Dupont",
    site: "iNaturalist",
    sourcePage: "https://www.inaturalist.org/observations/401137320",
    license: "CC BY 4.0",
  },
  pairLeft: {
    src: `${DIR}/turkey-tail-pored-underside-london.jpg`,
    alt: "A turkey tail bracket turned to show its pale underside, covered in tiny pores, next to banded turkey tail caps on a log",
    caption: "Turkey tail from below: a pale surface of tiny pores, with the banded tops of its neighbours beside it. London, England, in February.",
    author: "Piermario Maculan",
    site: "iNaturalist",
    sourcePage: "https://www.inaturalist.org/observations/106345235",
    license: "CC0 1.0",
  },
  poreDetail: {
    src: `${DIR}/turkey-tail-pores-closeup-london.jpg`,
    alt: "Close-up of the turkey tail's underside: a creamy surface packed with tiny round pores",
    caption: "Close-up of the same turkey tail's underside: the tiny pores that false turkey tail never has (cropped detail of the photo above).",
    author: "Piermario Maculan",
    site: "iNaturalist",
    sourcePage: "https://www.inaturalist.org/observations/106345235",
    license: "CC0 1.0",
  },
  pairRight: {
    src: `${DIR}/false-turkey-tail-smooth-underside.jpg`,
    alt: "Orange false turkey tail brackets on a dark log showing smooth undersides with no pores",
    caption: "False turkey tail (Stereum sp.) from below: a smooth underside with no pores. Tuamarina, New Zealand.",
    author: "nicnation",
    site: "iNaturalist",
    sourcePage: "https://www.inaturalist.org/observations/401435043",
    license: "CC BY 4.0",
  },
  velvet: {
    src: `${DIR}/velvet-foot-nepean-tree.jpg`,
    alt: "A tiered cluster of glossy orange-brown velvet foot caps with cream gills growing from a hollow in a tree trunk",
    caption: "Wild velvet foot (Flammulina velutipes) growing from a tree in Nepean, Ottawa, in November.",
    author: "Alexis Williams",
    site: "iNaturalist",
    sourcePage: "https://www.inaturalist.org/observations/324752688",
    license: "CC BY 4.0",
  },
  galerina: {
    src: `${DIR}/galerina-marginata-thunder-bay-log.jpg`,
    alt: "Small brown Galerina marginata mushrooms with gills and a ring on the stem growing from a mossy rotting log",
    caption: "Deadly Galerina marginata on a rotting log in Thunder Bay, Ontario. Note the ring on the stem.",
    author: "toadhunter",
    site: "iNaturalist",
    sourcePage: "https://www.inaturalist.org/observations/314002312",
    license: "CC0 1.0",
  },
  related: [
    {
      href: "/mushrooms/flammulina-velutipes",
      title: "Velvet foot",
      src: `${DIR}/related-velvet-foot-ashton.jpg`,
      alt: "A cluster of orange velvet foot mushrooms on the trunk of a large tree",
      author: "Alexis Williams",
      site: "iNaturalist",
      sourcePage: "https://www.inaturalist.org/observations/138047995",
      license: "CC BY 4.0",
    },
    {
      href: "/mushrooms/galerina-marginata",
      title: "Galerina marginata",
      src: `${DIR}/related-galerina-quebec-log.jpg`,
      alt: "Brown Galerina marginata caps scattered along a decaying log among fallen leaves",
      author: "Camille Boucher",
      site: "iNaturalist",
      sourcePage: "https://www.inaturalist.org/observations/254801320",
      license: "CC0 1.0",
    },
    {
      href: "/mushrooms/ganoderma-applanatum",
      title: "Artist's conk",
      src: `${DIR}/related-artists-conk-renfrew.jpg`,
      alt: "A broad brown artist's conk bracket with a white rim on a mossy fallen log",
      author: "Tyler Jean",
      site: "iNaturalist",
      sourcePage: "https://www.inaturalist.org/observations/244600336",
      license: "CC BY 4.0",
    },
  ],
};
