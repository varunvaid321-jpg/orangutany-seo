import data from "@/data/local/regions.json";
import { getSpeciesBySlug } from "@/data/species";

export const regionMeta = data.meta;
export const regions = data.regions.map((r) => ({ ...r, species: r.species.filter((x) => getSpeciesBySlug(x.slug)) }));
export const regionHref = (slug: string) => (slug === "ontario" ? "/ontario" : `/regions/${slug}`);
export const regionName = (r: { region: string }) => r.region.replace(" (Washington)", "");
const MON: Record<string, string> = { Jan: "January", Feb: "February", Mar: "March", Apr: "April", May: "May", Jun: "June", Jul: "July", Aug: "August", Sep: "September", Oct: "October", Nov: "November", Dec: "December" };
export const peakText = (p: string) => (p ? p.split(/\s+/).map((m) => MON[m] ?? m).join(" and ") : "");
