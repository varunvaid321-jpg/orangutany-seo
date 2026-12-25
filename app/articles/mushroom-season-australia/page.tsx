import Link from "next/link";
import { MonthBars } from "@/components/articles/month-bars";
import { CountNote, PoisonBox, SeasonPage, seasonH2, seasonLink, seasonMetadata } from "@/components/articles/season-page";
import { AU_DEATH_CAP, AU_MONTHS, AU_STATES, MONTH_NAMES, SEASON_READY } from "@/lib/season-pages";

const info = {
  slug: "mushroom-season-australia",
  title: "When Is Mushroom Season in Australia? Month by Month",
  description: "Mushroom season in Australia peaks from April to July, with May the busiest month. See the months for each state, when death caps appear, and who to call.",
  ready: SEASON_READY.au,
};
export const metadata = seasonMetadata(info);
const share = (counts: number[], from: number, to: number) => Math.round((counts.slice(from, to + 1).reduce((a, b) => a + b, 0) / counts.reduce((a, b) => a + b, 0)) * 100);
const ext = { target: "_blank", rel: "noopener noreferrer", className: seasonLink } as const;

export default function Page() {
  return (
    <SeasonPage info={info} short={<>April to July. About {share(AU_MONTHS, 3, 6)} percent of all sightings fall in those four months, and May is the busiest. The season starts earlier in Queensland and later in Western Australia and South Australia. Rain matters as much as the date.</>}>
      <h2 className={seasonH2}>Australia month by month</h2>
      <MonthBars counts={AU_MONTHS} label="Sightings of gilled mushrooms in Australia, by month" />
      <CountNote country="Australia" />

      <h2 className={seasonH2}>When it peaks in your state</h2>
      <div className="overflow-hidden rounded-xl border border-border">
        <table className="w-full text-left text-sm">
          <thead className="bg-muted/50 text-foreground"><tr><th className="p-2 font-semibold sm:p-3">State</th><th className="p-2 font-semibold sm:p-3">Busiest month</th><th className="p-2 whitespace-nowrap font-semibold sm:p-3">Seen</th></tr></thead>
          <tbody>
            {AU_STATES.map(({ state, counts }) => (
              <tr key={state} className="border-t border-border">
                <td className="p-2 sm:p-3">{state}</td>
                <td className="p-2 sm:p-3">{MONTH_NAMES[counts.indexOf(Math.max(...counts))]}</td>
                <td className="whitespace-nowrap p-2 tabular-nums sm:p-3">{counts.reduce((a, b) => a + b, 0).toLocaleString("en")}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p>The Northern Territory has too few sightings, 246, to name a month. More than half of all Australian sightings come from Victoria, so the chart for the whole country leans towards Victoria.</p>
      <p>Queensland is different because its rain is. Mushrooms there are seen from January to May, in the warm, wet part of the year.</p>

      <h2 className={seasonH2}>Death cap season</h2>
      <p>
        The <Link href="/mushrooms/amanita-phalloides" className={seasonLink}>death cap</Link> comes up in the same months. Of {AU_DEATH_CAP.reduce((a, b) => a + b, 0)} dated sightings in Australia, {AU_DEATH_CAP.slice(3, 6).reduce((a, b) => a + b, 0)} were
        in April, May or June. But there were some in summer too, so do not rely on the calendar.
      </p>
      <p>
        One death cap can kill. Cooking, peeling or drying does not remove the poison, says{" "}
        <a href="https://www.health.vic.gov.au/health-advisories/poisonous-mushrooms-growing-in-victoria" {...ext}>Victoria&apos;s Department of Health</a>. Its advice is not to pick and eat wild mushrooms, not even from your own garden, unless you are an expert.
      </p>
      <PoisonBox>
        <p>Call the Poisons Information Centre on <a href="tel:131126" className="whitespace-nowrap font-semibold text-primary underline">13 11 26</a>, day or night, anywhere in Australia. Do not wait for symptoms.</p>
        <p>In an emergency, call <a href="tel:000" className="font-semibold text-primary underline">000</a>.</p>
      </PoisonBox>

      <h2 className={seasonH2}>With children and pets</h2>
      <p>In the season, check the garden and remove mushrooms you are not sure about. Around half of the calls to poisons centres about mushrooms are about children under five, according to <a href="https://www.unsw.edu.au/newsroom/news/2025/05/wild-mushroom-season-australia-how-to-stay-safe-avoid-poisoning" {...ext}>UNSW Sydney</a>.</p>

      <h2 className={seasonH2}>Read next</h2>
      <ul className="list-disc space-y-1 pl-5">
        <li><Link href="/articles/australian-mushroom-poisoning" className={seasonLink}>The Australian mushroom poisoning case</Link></li>
        <li><Link href="/articles/mushrooms-by-region" className={seasonLink}>Mushrooms by region</Link></li>
        <li><Link href="/articles/rarest-mushrooms-in-the-world" className={seasonLink}>The rarest mushrooms in the world</Link></li>
      </ul>
      <p className="text-sm text-muted-foreground">
        Poison advice: <a href="https://www.health.nsw.gov.au/environment/factsheets/Pages/wild-mushroom-poisoning.aspx" {...ext}>NSW Health</a> and Victoria&apos;s Department of Health, checked December 24, 2026. Never eat a wild mushroom based on an app, a photo or an article.
      </p>
    </SeasonPage>
  );
}
