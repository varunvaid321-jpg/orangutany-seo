import Link from "next/link";
import { MonthBars } from "@/components/articles/month-bars";
import { CountNote, PoisonBox, SeasonPage, seasonH2, seasonLink, seasonMetadata } from "@/components/articles/season-page";
import { NZ_DEATH_CAP, NZ_MONTHS, SEASON_READY } from "@/lib/season-pages";

const info = {
  slug: "mushroom-season-new-zealand",
  title: "When Is Mushroom Season in New Zealand? Month by Month",
  description: "Mushroom season in New Zealand peaks in April and May. See sightings month by month, when death caps appear, and who to call about a wild mushroom.",
  ready: SEASON_READY.nz,
};
export const metadata = seasonMetadata(info);
const sum = (c: number[]) => c.reduce((a, b) => a + b, 0);
const ext = { target: "_blank", rel: "noopener noreferrer", className: seasonLink } as const;

export default function Page() {
  return (
    <SeasonPage info={info} short={<>April and May, with plenty still around in June. Those three months bring about {Math.round((sum(NZ_MONTHS.slice(3, 6)) / sum(NZ_MONTHS)) * 100)} percent of all sightings. It is quietest from August to November.</>}>
      <h2 className={seasonH2}>New Zealand month by month</h2>
      <MonthBars counts={NZ_MONTHS} label="Sightings of gilled mushrooms in New Zealand, by month" />
      <CountNote country="New Zealand" />
      <p>The peak comes a little earlier than in Australia, where May and June are the busiest months. Some mushrooms are seen in every month of the year.</p>

      <h2 className={seasonH2}>Death cap season</h2>
      <p>
        The <Link href="/mushrooms/amanita-phalloides" className={seasonLink}>death cap</Link> grows in New Zealand too. Of {sum(NZ_DEATH_CAP)} dated sightings, {sum(NZ_DEATH_CAP.slice(2, 5))} were in March, April or May. A few were in summer.
      </p>
      <p>
        It causes most of the serious mushroom poisonings in the country, says the{" "}
        <a href="https://www.auckland.ac.nz/en/news/2026/05/27/know-your-onions-and-mushrooms.html" {...ext}>University of Auckland</a>. Many of the people poisoned had moved from Asia and took it for the paddy straw mushroom, which looks like it.
      </p>
      <p>
        The <a href="https://poisons.co.nz/articles-and-info/all-articles/view/poisonous-mushrooms-in-new-zealand" {...ext}>National Poisons Centre</a> says never to eat wild mushrooms, and not to try to name one yourself.
      </p>
      <PoisonBox>
        <p>Call the National Poisons Centre right away on <a href="tel:0800764766" className="whitespace-nowrap font-semibold text-primary underline">0800 764 766</a>. Do not wait for symptoms.</p>
        <p>In an emergency, call <a href="tel:111" className="font-semibold text-primary underline">111</a>.</p>
      </PoisonBox>

      <h2 className={seasonH2}>With children and pets</h2>
      <p>Take mushrooms out of the garden before children or pets play there. The Poisons Centre says it is fine to pick them up and put them in the rubbish, even toxic ones. Do not compost them, because that spreads the spores.</p>

      <h2 className={seasonH2}>Read next</h2>
      <ul className="list-disc space-y-1 pl-5">
        <li><Link href="/articles/mushrooms-by-region" className={seasonLink}>Mushrooms by region</Link></li>
        <li><Link href="/articles/rarest-mushrooms-in-the-world" className={seasonLink}>The rarest mushrooms in the world</Link></li>
      </ul>
      <p className="text-sm text-muted-foreground">Poison advice checked December 24, 2026. Never eat a wild mushroom based on an app, a photo or an article.</p>
    </SeasonPage>
  );
}
