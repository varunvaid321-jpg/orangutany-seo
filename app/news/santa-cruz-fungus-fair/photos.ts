export type Photo = {
  src: string;
  alt: string;
  caption: string;
  author: string;
  site: string;
  sourcePage: string;
  license: string;
};

const DIR = "/news/santa-cruz-fungus-fair";

/** Licence deeds (Doof #227). iNaturalist licences are version 4.0 (CC BY and CC BY-SA) and 1.0 (CC0). */
export const LICENSE_URL: Record<string, string> = {
  "CC0 1.0": "https://creativecommons.org/publicdomain/zero/1.0/",
  "CC BY 4.0": "https://creativecommons.org/licenses/by/4.0/",
  "CC BY 2.0": "https://creativecommons.org/licenses/by/2.0/",
  "CC BY-SA 3.0": "https://creativecommons.org/licenses/by-sa/3.0/",
  "CC BY-SA 4.0": "https://creativecommons.org/licenses/by-sa/4.0/",
};

export const PHOTOS = {
  hero: {
    src: `${DIR}/fair-woodland-display.jpg`,
    alt: "A recreated woodland floor at the Santa Cruz Fungus Fair, covered in labelled wild mushrooms including red-and-white fly agarics, beside a green sign reading Oaks",
    caption: "Inside the fair: a recreated forest floor of labelled wild mushrooms. Santa Cruz Fungus Fair, January 2017.",
    author: "Grendelkhan",
    site: "Wikimedia Commons",
    sourcePage: "https://commons.wikimedia.org/wiki/File:Display_at_the_Santa_Cruz_Fungus_Fair.gk.jpg",
    license: "CC BY-SA 3.0",
  },
  forest: {
    src: `${DIR}/forest-nisene-marks.jpg`,
    alt: "A shaded forest trail with ferns, tall trees and a fallen log in the Forest of Nisene Marks State Park",
    caption: "The Forest of Nisene Marks State Park, Santa Cruz County, in 2018.",
    author: "young shanahan",
    site: "Wikimedia Commons",
    sourcePage: "https://commons.wikimedia.org/wiki/File:Forest_of_Nisene_Marks_State_Park,_2018.jpg",
    license: "CC BY 2.0",
  },
  deathCap: {
    src: `${DIR}/death-cap-whole-ucsc.jpg`,
    alt: "A whole death cap lifted out of the leaf litter: yellow-green cap, white skirt on the stem and a white, soil-covered cup around the base",
    caption: "A whole death cap at UC Santa Cruz, lifted out so the base shows: greenish cap, skirt on the stem, white cup at the bottom.",
    author: "reago",
    site: "iNaturalist",
    sourcePage: "https://www.inaturalist.org/observations/238670155",
    license: "CC BY 4.0",
  },
  deathCapGills: {
    src: `${DIR}/death-cap-side-davenport.jpg`,
    alt: "A death cap standing in leaf litter, seen from low down: white gills across the underside of the cap and a white skirt on the stem",
    caption: "Another death cap, near Davenport, seen from low down. The gills and skirt are clear, but no cup can be seen where the stem meets the leaf litter.",
    author: "hllrnnr",
    site: "iNaturalist",
    sourcePage: "https://www.inaturalist.org/observations/418691473",
    license: "CC0 1.0",
  },
  deathCapBase: {
    src: `${DIR}/death-cap-cup-base-ucsc.jpg`,
    alt: "The base of a death cap stem sitting in a white, sac-like cup at soil level",
    caption: "Close-up of the white, sac-like cup at the base of a third death cap, at Crown College, UC Santa Cruz.",
    author: "reago",
    site: "iNaturalist",
    sourcePage: "https://www.inaturalist.org/observations/193269159",
    license: "CC BY 4.0",
  },
  flyAgaric: {
    src: `${DIR}/fly-agaric-whole-ucsc.jpg`,
    alt: "A whole fly agaric with a red cap, pale patches, a white skirt with a yellow edge and a swollen white base",
    caption: "A whole fly agaric at UC Santa Cruz.",
    author: "Thomas Laxton",
    site: "iNaturalist",
    sourcePage: "https://www.inaturalist.org/observations/9502140",
    license: "CC BY-SA 4.0",
  },
  chanterelle: {
    src: `${DIR}/chanterelle-whole-sierra-azul.jpg`,
    alt: "A whole golden California chanterelle seen from the side, with forked ridges running from under the cap down the stem",
    caption: "A whole California chanterelle at Sierra Azul Open Space Preserve, in neighbouring Santa Clara County. The low angle shows the ridges running down the stem.",
    author: "Alan Rockefeller",
    site: "iNaturalist",
    sourcePage: "https://www.inaturalist.org/observations/4676413",
    license: "CC BY 4.0",
  },
  blewits: {
    src: `${DIR}/blewits-felton.jpg`,
    alt: "A group of blewits with tan-pink caps and pale lilac stems in leaf litter, with whole stems and bases visible",
    caption: "Whole mushrooms, bases included: blewits near Felton, photographed by Alan Rockefeller, who speaks at the 2027 fair.",
    author: "Alan Rockefeller",
    site: "iNaturalist",
    sourcePage: "https://www.inaturalist.org/observations/103710064",
    license: "CC BY 4.0",
  },
  witchesButter: {
    src: `${DIR}/fair-witches-butter.jpg`,
    alt: "A bright yellow, wrinkled jelly fungus on a log in a fair display, with a specimen label behind it",
    caption: "Witch's butter (Tremella mesenterica) on display at the Santa Cruz Fungus Fair, with its label behind it.",
    author: "Grendelkhan",
    site: "Wikimedia Commons",
    sourcePage: "https://commons.wikimedia.org/wiki/File:Tremella_mesenterica_at_the_Santa_Cruz_Fungus_Fair.gk.jpg",
    license: "CC BY-SA 3.0",
  },
} satisfies Record<string, Photo>;
