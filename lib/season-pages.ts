/** Season pages for Australia and New Zealand. Counts: GBIF, gilled mushrooms (Agaricales), sightings by people, 2015 to 2026, read December 24, 2026. */
export const MONTH_NAMES = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
export const AU_MONTHS = [4214, 3923, 9496, 21330, 40554, 36038, 21387, 5946, 3323, 3133, 3235, 2659];
export const NZ_MONTHS = [3354, 3002, 5651, 16301, 14820, 9795, 4866, 2051, 1320, 1470, 1895, 2506];
/** Per state: total sightings and the busiest three months in a row, worked out from the same source. */
export const AU_STATES: { state: string; counts: number[] }[] = [
  { state: "Victoria", counts: [628, 729, 2478, 11316, 24006, 22990, 12149, 3058, 1910, 1463, 1262, 744] },
  { state: "New South Wales", counts: [1616, 1788, 4081, 5967, 8782, 5516, 3402, 828, 338, 558, 696, 644] },
  { state: "Queensland", counts: [1598, 990, 2000, 1343, 1423, 786, 673, 355, 234, 381, 807, 965] },
  { state: "Tasmania", counts: [122, 183, 383, 1347, 2777, 1569, 1050, 249, 170, 162, 215, 130] },
  { state: "South Australia", counts: [43, 33, 88, 451, 1598, 2505, 1968, 648, 329, 256, 131, 40] },
  { state: "Western Australia", counts: [43, 50, 163, 225, 714, 1524, 1726, 685, 229, 191, 35, 15] },
  { state: "Australian Capital Territory", counts: [121, 115, 240, 632, 1221, 1081, 395, 105, 108, 106, 63, 102] },
];
/** Death cap (Amanita phalloides) sightings, same source and years. */
export const AU_DEATH_CAP = [15, 6, 14, 47, 76, 47, 6, 2, 0, 0, 3, 5];
export const NZ_DEATH_CAP = [8, 3, 11, 30, 22, 5, 3, 0, 0, 0, 0, 2];

/** Set to true when the photo review has supplied the lead photo. Until then the page stays out of Google, the article list and the sitemap. */
export const SEASON_READY = { au: false, nz: false };
export const FUNERAL_BELL_READY = false;
