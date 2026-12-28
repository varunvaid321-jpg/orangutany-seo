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

/** Licence deeds (Doof #227). iNaturalist licences are version 4.0 (CC BY) and 1.0 (CC0). */
export const LICENSE_URL: Record<string, string> = {
  "CC0 1.0": "https://creativecommons.org/publicdomain/zero/1.0/",
  "CC BY 4.0": "https://creativecommons.org/licenses/by/4.0/",
  "CC BY 2.0": "https://creativecommons.org/licenses/by/2.0/",
  "CC BY-SA 3.0": "https://creativecommons.org/licenses/by-sa/3.0/",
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
    alt: "A shaded redwood and tanoak forest with ferns and a fallen log along a trail in the Forest of Nisene Marks",
    caption: "Typical winter mushroom habitat in the county: redwood and tanoak forest in the Forest of Nisene Marks State Park (illustrative only).",
    author: "young shanahan",
    site: "Wikimedia Commons",
    sourcePage: "https://commons.wikimedia.org/wiki/File:Forest_of_Nisene_Marks_State_Park,_2018.jpg",
    license: "CC BY 2.0",
  },
  deathCap: {
    src: `${DIR}/death-cap-cap-wilder-ranch.jpg`,
    alt: "The smooth olive-green cap of a death cap mushroom in oak leaf litter",
    caption: "A death cap at Wilder Ranch State Park in January. Leaves hide the base, so the photo shows little more than a smooth, greenish cap.",
    author: "hllrnnr",
    site: "iNaturalist",
    sourcePage: "https://www.inaturalist.org/observations/257212338",
    license: "CC0 1.0",
  },
  deathCapGills: {
    src: `${DIR}/death-cap-gills-ring-ucsc.jpg`,
    alt: "Close side view of a death cap showing white gills under the cap and a thin white skirt hanging on the stem",
    caption: "The same species from the side on the UC Santa Cruz campus: white gills and a thin skirt on the stem, torn here.",
    author: "reago",
    site: "iNaturalist",
    sourcePage: "https://www.inaturalist.org/observations/195635484",
    license: "CC BY 4.0",
  },
  deathCapBase: {
    src: `${DIR}/death-cap-cup-base-ucsc.jpg`,
    alt: "The base of a death cap stem sitting in a white, sac-like cup at soil level",
    caption: "The detail a cap photo never shows: the white, sac-like cup at the base. Crown College, UC Santa Cruz.",
    author: "reago",
    site: "iNaturalist",
    sourcePage: "https://www.inaturalist.org/observations/193269159",
    license: "CC BY 4.0",
  },
  flyAgaric: {
    src: `${DIR}/fly-agaric-wilder-ranch.jpg`,
    alt: "An orange-red fly agaric cap seen from above, with white patches scattered across it",
    caption: "A fly agaric cap at Wilder Ranch State Park. Rain can wash the white patches away.",
    author: "hllrnnr",
    site: "iNaturalist",
    sourcePage: "https://www.inaturalist.org/observations/257219031",
    license: "CC0 1.0",
  },
  chanterelle: {
    src: `${DIR}/chanterelle-ridges-skyline.jpg`,
    alt: "The underside of a golden California chanterelle showing blunt, forked ridges running down the stem, in oak leaf litter",
    caption: "Underneath a California chanterelle: blunt, forked ridges rather than sharp gills. Skyline Boulevard, late December.",
    author: "katrinamccollough",
    site: "iNaturalist",
    sourcePage: "https://www.inaturalist.org/observations/332632701",
    license: "CC0 1.0",
  },
  blewits: {
    src: `${DIR}/blewits-felton.jpg`,
    alt: "A group of lilac-capped blewits standing in leaf litter, with whole stems and bases visible",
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
