import { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title:
    "California's Deadliest Mushroom Season: The 2025 Death Cap Outbreak",
  description:
    "Between November 2025 and May 2026, California had its worst death cap season on record: 50 people poisoned, at least 4 liver transplants and 4 deaths, according to CDPH. How Amanita phalloides is spreading across the state and why immigrant communities are most at risk.",
  alternates: { canonical: "/articles/california-death-cap-outbreak" },
  openGraph: {
    title:
      "California's Deadliest Mushroom Season: The 2025 Death Cap Outbreak",
    description:
      "Between November 2025 and May 2026, California had its worst death cap season on record: 50 people poisoned, at least 4 liver transplants and 4 deaths, according to CDPH. How Amanita phalloides is spreading across the state and why immigrant communities are most at risk.",
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Article",
  headline:
    "California's Deadliest Mushroom Season: The 2025 Death Cap Outbreak",
  description:
    "Between November 2025 and May 2026, California had its worst death cap season on record: 50 people poisoned, at least 4 liver transplants and 4 deaths, according to CDPH.",
  author: {
    "@type": "Person",
    name: "Sofia Andersson",
  },
  publisher: {
    "@type": "Organization",
    name: "Orangutany",
    url: "https://orangutany.com",
  },
  datePublished: "2026-03-09",
  dateModified: "2026-12-19",
  mainEntityOfPage: {
    "@type": "WebPage",
    "@id": "https://guide.orangutany.com/articles/california-death-cap-outbreak",
  },
};

export default function CaliforniaDeathCapOutbreakPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <article className="mx-auto max-w-4xl px-6 py-10">
        {/* Header */}
        <header>
          <h1 className="font-[family-name:var(--font-heading)] text-2xl font-bold text-foreground sm:text-3xl md:text-4xl leading-tight">
            California&apos;s Deadliest Mushroom Season: The 2025 Death Cap
            Outbreak
          </h1>
          <p className="mt-2 text-xs text-muted-foreground">
            By{" "}
            <Link href="/authors/sofia-andersson" className="text-primary hover:underline">
              Sofia Andersson
            </Link>{" "}
            &middot; Orangutany &middot; March 2026 &middot; Updated December 19, 2026
          </p>
        </header>

        {/* Opening */}
        <section className="mt-10 space-y-4 text-sm leading-relaxed text-foreground/80 sm:text-base sm:leading-relaxed">
          <p className="text-lg leading-relaxed text-foreground/90 sm:text-xl">
            Between November 18, 2025 and May 19, 2026, 50 people in
            California were poisoned by amatoxin-containing mushrooms, and
            every one of them was hospitalized. At least four needed liver
            transplants. Four died. California normally sees fewer than five
            of these poisonings a year, according to the{" "}
            <a href="https://www.cdph.ca.gov/Programs/CCDPHP/DEODC/EHIB/Pages/EIS/Poisonous-Mushrooms.aspx" className="text-primary underline hover:text-primary/80 transition" target="_blank" rel="noopener noreferrer">
              California Department of Public Health
            </a>{" "}
            (figures checked December 19, 2026).
          </p>
          <p>
            If you think someone may have eaten a death cap, do not wait for
            symptoms. In the US, call Poison Control at 1-800-222-1222 right away.
          </p>
          <p>
            The culprit was{" "}
            <Link
              href="/mushrooms/amanita-phalloides"
              className="text-primary underline hover:text-primary/80 transition"
            >
              <em>Amanita phalloides</em>
            </Link>
            , the death cap mushroom &mdash; a species not native to North
            America, but one that has been quietly colonizing California&apos;s
            oak woodlands for over a century. An unusually wet autumn created
            ideal fruiting conditions, and a bumper crop of death caps appeared
            in parks, gardens, and suburban yards across the Bay Area,
            Sacramento Valley, and Central Coast.
          </p>
          <p>
            This is the story of what happened, why California is uniquely
            vulnerable, and why the people most at risk are often those who know
            the most about foraging &mdash; just not about California&apos;s
            mushrooms.
          </p>
        </section>

        <figure className="my-8">
          <img
            src="/articles/california-death-cap-outbreak/hero-natural.jpg"
            alt="Death caps of different ages growing in autumn leaf litter on a forest floor, with ferns behind"
            className="w-full rounded-xl"
            loading="lazy"
          />
          <figcaption className="mt-2 text-center text-xs text-muted-foreground">
            Death caps (<em>Amanita phalloides</em>) at different ages in leaf litter — Photo: Krzysztof Ślusarczyk / <a href="https://commons.wikimedia.org/wiki/File:01_Amanita_phalloides_in_Zalas,_Poland.jpg" target="_blank" rel="noopener noreferrer" className="text-primary hover:underline">Wikimedia Commons</a> (CC BY 3.0)
          </figcaption>
        </figure>

        {/* The Weather That Started It */}
        <section className="mt-10">
          <h2 className="font-[family-name:var(--font-heading)] text-xl font-semibold text-foreground sm:text-2xl">
            The Weather That Started It
          </h2>
          <div className="mt-4 space-y-4 text-sm leading-relaxed text-foreground/80 sm:text-base sm:leading-relaxed">
            <p>
              Death caps, like many mycorrhizal fungi, fruit most heavily when
              soaking rain is followed by days of mild temperatures, the
              pattern of a wet California autumn and winter. In those
              conditions they can appear in large numbers wherever their host
              trees grow, including oaks in parks, campuses, gardens and along
              residential streets, which is why so many people find them close
              to home.
            </p>
            <p>
              The{" "}
              <a
                href="https://www.cdph.ca.gov/Programs/CCDPHP/DEODC/EHIB/Pages/EIS/Poisonous-Mushrooms.aspx"
                className="text-primary underline hover:text-primary/80 transition"
                target="_blank"
                rel="noopener noreferrer"
              >
                California Department of Public Health
              </a>{" "}
              recorded the first poisoning of the 2025&ndash;26 season on
              November 18, 2025, and the last on May 19, 2026. Cases came from
              twelve counties, from Humboldt and Sonoma in the north to
              Monterey and San Luis Obispo on the Central Coast, plus the
              Sacramento area and Yuba County.
            </p>
          </div>

          <figure className="my-8">
            <img
              src="https://upload.wikimedia.org/wikipedia/commons/thumb/8/82/Amanita_phalloides_2011_G3.jpg/960px-Amanita_phalloides_2011_G3.jpg"
              alt="Amanita phalloides death cap mushroom growing in natural woodland habitat"
              className="w-full rounded-xl"
              loading="lazy"
            />
            <figcaption className="mt-2 text-center text-xs text-muted-foreground">
              A mature death cap (<em>Amanita phalloides</em>) in leaf and needle litter — Photo: George Chernilevsky / <a href="https://commons.wikimedia.org/wiki/File:Amanita_phalloides_2011_G3.jpg" target="_blank" rel="noopener noreferrer" className="text-primary hover:underline">Wikimedia Commons</a> (Public domain)
            </figcaption>
          </figure>
        </section>

        {/* Timeline */}
        <section className="mt-10">
          <h2 className="font-[family-name:var(--font-heading)] text-xl font-semibold text-foreground sm:text-2xl">
            Timeline of the Outbreak
          </h2>
          <div className="mt-4 space-y-1">
            {[
              {
                date: "Nov 18, 2025",
                event:
                  "First case in CDPH's count for the season.",
              },
              {
                date: "May 19, 2026",
                event:
                  "Last case in CDPH's count. Total: 50 people, all hospitalized; at least 4 liver transplants; 4 deaths.",
              },
              {
                date: "June 2026",
                event:
                  "Amatoxin mushroom poisoning becomes reportable to public health in California.",
              },
              {
                date: "Nov 25, 2026",
                event:
                  "CDPH sends doctors a new advisory about poisonous mushrooms after El Niño rains.",
              },
            ].map((item) => (
              <div
                key={item.date}
                className="flex gap-4 rounded-lg border border-border bg-card px-4 py-3"
              >
                <span className="w-32 flex-shrink-0 text-sm font-semibold text-foreground">
                  {item.date}
                </span>
                <span className="min-w-0 text-sm text-foreground/80">{item.event}</span>
              </div>
            ))}
          </div>
        </section>

        {/* Why California */}
        <section className="mt-10">
          <h2 className="font-[family-name:var(--font-heading)] text-xl font-semibold text-foreground sm:text-2xl">
            Why California Is a Death Cap Hotspot
          </h2>
          <div className="mt-4 space-y-4 text-sm leading-relaxed text-foreground/80 sm:text-base sm:leading-relaxed">
            <p>
              <em>Amanita phalloides</em> is native to Europe, where it forms
              mycorrhizal partnerships with oak, beech, and chestnut trees. It
              arrived in California in the mid-1800s, almost certainly as a
              stowaway on the root systems of European cork oaks and coast live
              oaks imported as ornamental trees during the Victorian era.
            </p>
            <p>
              What happened next was ecologically unusual. Rather than staying
              confined to its imported host trees, the death cap jumped to
              California&apos;s native coast live oaks (<em>Quercus agrifolia</em>).
              This host-switching event, documented by researchers at UC
              Berkeley, meant the fungus was no longer limited to a few planted
              European oaks in botanical gardens. It had access to millions of
              native oaks stretching from San Diego to the Oregon border.
            </p>
            <p>
              A landmark 2004 study by Anne Pringle, then at UC Berkeley,
              confirmed through genetic analysis that California&apos;s death
              cap population originated from a single European introduction.
              The fungus has since spread along the entire California coast and
              is pushing inland. It has been documented in every Bay Area
              county, throughout the Sacramento Valley, and as far south as
              Santa Barbara.
            </p>
            <p>
              The implications are stark. Unlike Australia, where death caps
              are mostly found under planted European oaks in urban settings,
              California&apos;s death caps grow in wild oak woodlands, suburban
              yards, city parks, college campuses, and anywhere coast live oaks
              grow. The species is expanding its range, and there is no known
              way to stop it.
            </p>

            <figure className="my-8">
              <img
                src="https://upload.wikimedia.org/wikipedia/commons/thumb/f/fd/Gr%C3%BCner_Knollenbl%C3%A4tterpilz_Amanita_phalloides.jpg/960px-Gr%C3%BCner_Knollenbl%C3%A4tterpilz_Amanita_phalloides.jpg"
                alt="Amanita phalloides death cap mushroom showing characteristic olive-green cap and white stipe"
                className="w-full rounded-xl"
                loading="lazy"
              />
              <figcaption className="mt-2 text-center text-xs text-muted-foreground">
                The distinctive olive-green cap and white stem of <em>Amanita phalloides</em> — Photo: Holger Krisp / <a href="https://commons.wikimedia.org/wiki/File:Gr%C3%BCner_Knollenbl%C3%A4tterpilz_Amanita_phalloides.jpg" target="_blank" rel="noopener noreferrer" className="text-primary hover:underline">Wikimedia Commons</a> (CC BY 3.0)
              </figcaption>
            </figure>

            <p>
              Climate change may be accelerating the spread. Warmer winters
              extend the fruiting season, and California&apos;s increasingly
              erratic rainfall patterns &mdash; long dry spells broken by
              intense atmospheric rivers &mdash; create exactly the
              dry-then-wet conditions that trigger massive death cap fruitings.
            </p>
          </div>
        </section>

        {/* The Immigrant Community Angle */}
        <section className="mt-10">
          <h2 className="font-[family-name:var(--font-heading)] text-xl font-semibold text-foreground sm:text-2xl">
            The People Most at Risk
          </h2>
          <div className="mt-4 space-y-4 text-sm leading-relaxed text-foreground/80 sm:text-base sm:leading-relaxed">
            <p>
              A pattern has emerged in California death cap poisonings that
              public health officials find deeply troubling: a disproportionate
              number of victims are immigrants from Southeast Asia, East Asia,
              Mexico, and Eastern Europe &mdash; regions where foraging is a
              normal part of food culture and where <em>Amanita phalloides</em>{" "}
              either does not exist or grows in different habitats.
            </p>
            <p>
              People who learned to forage in another country are often at
              particular risk, because a mushroom that is a familiar edible back
              home can have a deadly look-alike here. Many have foraged safely
              for decades before arriving in California.
            </p>
            <p>
              The confusion is understandable. Death caps bear a strong
              resemblance to several widely eaten species from other parts of
              the world. In Southeast Asia, the paddy straw mushroom (
              <Link
                href="/mushrooms/volvariella-volvacea"
                className="text-primary underline hover:text-primary/80 transition"
              >
                <em>Volvariella volvacea</em>
              </Link>
              ) is a staple. When young and still in its egg stage, it looks
              almost identical to a young death cap still enclosed in its
              universal veil. In Mexico, several edible <em>Amanita</em> species
              are sold in markets. In Eastern Europe, mushroom foraging is a
              cultural tradition, but the local <em>Amanita phalloides</em>{" "}
              often grows in different habitats and alongside different
              look-alikes than in California.
            </p>
            <p>
              The Bay Area&apos;s Hmong community has been particularly affected.
              Hmong foragers, many of whom learned to identify mushrooms in the
              mountains of Laos and Thailand, have been involved in multiple
              death cap poisoning incidents across California over the past two
              decades. In their home regions, <em>Amanita phalloides</em> does
              not grow, and the white-capped mushrooms they encounter under oaks
              in California resemble species they know as safe.
            </p>
            <p>
              Language barriers compound the problem. Public health warnings are
              typically issued in English and Spanish, but many at-risk foragers
              speak Hmong, Vietnamese, Mandarin, Cantonese, or other languages.
              The California Poison Control System has worked with community
              health organizations to produce multilingual warnings, but
              distribution remains limited.
            </p>
            <p>
              Dr. Kent Olson, medical director of the San Francisco division of
              the California Poison Control System, has noted that the issue is
              not ignorance about mushrooms &mdash; it is that experienced
              foragers are applying accurate knowledge from the wrong
              geographic context. &ldquo;These are skilled foragers,&rdquo; he
              has said. &ldquo;They know exactly what they&apos;re looking for.
              The problem is that what they&apos;re looking for doesn&apos;t
              grow here, and what does grow here can kill them.&rdquo;
            </p>
          </div>
        </section>

        {/* How Death Cap Poisoning Works */}
        <section className="mt-10">
          <h2 className="font-[family-name:var(--font-heading)] text-xl font-semibold text-foreground sm:text-2xl">
            How Amatoxin Poisoning Kills
          </h2>
          <div className="mt-4 space-y-4 text-sm leading-relaxed text-foreground/80 sm:text-base sm:leading-relaxed">
            <p>
              The death cap contains three classes of toxins: amatoxins,
              phallotoxins, and virotoxins. Amatoxins, specifically
              alpha-amanitin, are responsible for nearly all fatalities.
              Alpha-amanitin inhibits RNA polymerase II, the enzyme responsible
              for transcribing DNA into messenger RNA. Without mRNA, cells
              cannot produce proteins. Without proteins, cells die.
            </p>
            <p>
              The liver is hit hardest because it is the first organ to process
              absorbed toxins from the gut. Amatoxins are taken up by
              hepatocytes (liver cells) via bile acid transporters, and once
              inside, they shut down the cell&apos;s ability to function. The
              lethal dose for an adult is approximately 0.1 mg/kg body weight
              &mdash; roughly the amount contained in a single mushroom cap.
            </p>
            <div className="rounded-xl border border-border bg-card p-5 space-y-4">
              <h3 className="text-base font-semibold text-foreground">
                Phase 1: Latent Period (6&ndash;12 hours)
              </h3>
              <p>
                No symptoms. The patient feels completely normal. This long
                delay is a hallmark of amatoxin poisoning and a critical
                diagnostic clue &mdash; most other types of food poisoning
                cause symptoms within 1&ndash;4 hours.
              </p>

              <h3 className="text-base font-semibold text-foreground">
                Phase 2: Gastrointestinal Crisis (12&ndash;36 hours)
              </h3>
              <p>
                Sudden, severe onset of watery diarrhea, projectile vomiting,
                and abdominal cramps. This phase can cause dangerous
                dehydration and electrolyte imbalances. In emergency rooms, it
                is frequently misdiagnosed as gastroenteritis or bacterial food
                poisoning.
              </p>

              <h3 className="text-base font-semibold text-foreground">
                Phase 3: False Recovery (36&ndash;48 hours)
              </h3>
              <p>
                The GI symptoms subside. The patient appears to improve.
                Some patients are discharged from the hospital during this
                window. Meanwhile, amatoxins are destroying liver cells at an
                accelerating rate.
              </p>

              <h3 className="text-base font-semibold text-foreground">
                Phase 4: Hepatorenal Failure (3&ndash;7 days)
              </h3>
              <p>
                Liver enzymes spike to catastrophic levels. Jaundice develops.
                Coagulopathy (inability to clot blood) sets in. Kidney function
                deteriorates. Without a liver transplant, multi-organ failure
                and death typically follow within 6&ndash;16 days of ingestion.
              </p>
            </div>
            
          </div>
        </section>

        {/* How Poison Control Responded */}
        <section className="mt-10">
          <h2 className="font-[family-name:var(--font-heading)] text-xl font-semibold text-foreground sm:text-2xl">
            How Poison Control Responded
          </h2>
          <div className="mt-4 space-y-4 text-sm leading-relaxed text-foreground/80 sm:text-base sm:leading-relaxed">
            <p>
              The California Poison Control System (CPCS), which operates a
              24-hour hotline and coordinates with emergency departments across
              the state, was at the center of the response. Their San Francisco
              division, housed at UCSF, handles the majority of mushroom
              poisoning calls in Northern California.
            </p>
            <p>
              During outbreaks like this one, CPCS has
              issued an advisory to all California emergency departments
              detailing the symptoms and timeline of amatoxin poisoning,
              emphasizing the importance of early intervention. The advisory
              urged physicians to suspect amatoxin poisoning in any patient
              presenting with GI symptoms 6+ hours after eating wild mushrooms,
              regardless of how &ldquo;ordinary&rdquo; the mushrooms appeared.
            </p>
            <p>
              Treatment protocols included aggressive IV hydration, repeated
              doses of activated charcoal (to interrupt enterohepatic
              recirculation of amatoxins), intravenous silibinin (marketed as
              Legalon SIL in Europe, available in the US under an FDA emergency
              investigational new drug protocol), and N-acetylcysteine. For
              patients whose liver function deteriorated beyond recovery, the
              only option was emergency transplantation.
            </p>
            
            <p>
              CPCS also worked with the Bay Area&apos;s community health
              organizations to distribute warnings in Hmong, Vietnamese,
              Mandarin, Cantonese, Spanish, and Tagalog. Flyers were posted at
              Asian grocery stores, temples, community centers, and farmers
              markets. The messaging was simple: do not eat any wild mushroom
              unless it has been identified by a trained mycologist.
            </p>
          </div>
        </section>

        {/* Lookalikes */}
        <section className="mt-10">
          <h2 className="font-[family-name:var(--font-heading)] text-xl font-semibold text-foreground sm:text-2xl">
            Dangerous Lookalikes
          </h2>
          <div className="mt-4 space-y-4 text-sm leading-relaxed text-foreground/80 sm:text-base sm:leading-relaxed">
            <p>
              Part of what makes <em>Amanita phalloides</em> so dangerous is
              that it resembles a wide range of edible species, depending on
              the viewer&apos;s cultural background and foraging experience.
            </p>
            <ul className="list-disc space-y-2 pl-6">
              <li>
                <strong>Paddy straw mushroom</strong> (
                <Link
                  href="/mushrooms/volvariella-volvacea"
                  className="text-primary underline hover:text-primary/80 transition"
                >
                  <em>Volvariella volvacea</em>
                </Link>
                ): The most dangerous confusion. Both have a volva (cup at the
                base) and white gills. Young death caps in the &ldquo;egg
                stage&rdquo; are nearly indistinguishable from young paddy
                straw mushrooms.
              </li>
              <li>
                <strong>Green-cracked brittlegill</strong> (<em>Russula
                virescens</em>): A green-capped edible mushroom that overlaps
                in color with olive-green death caps. Experienced European
                foragers have been poisoned by this confusion.
              </li>
              <li>
                <strong>Field mushroom</strong> (
                <Link
                  href="/mushrooms/agaricus-campestris"
                  className="text-primary underline hover:text-primary/80 transition"
                >
                  <em>Agaricus campestris</em>
                </Link>
                ): Young death caps with white caps can resemble common field
                mushrooms. The key difference is gill color (pink to brown in{" "}
                <em>Agaricus</em>, white in <em>Amanita</em>) and the presence
                of a volva.
              </li>
              <li>
                <strong>Caesar&apos;s mushroom</strong> (<em>Amanita
                caesarea</em>): A prized edible <em>Amanita</em> eaten across
                Southern Europe and Mexico. In the egg stage, it is difficult
                to distinguish from a young death cap without cutting it open.
              </li>
            </ul>
            <figure className="my-8">
              <img
                src="/articles/california-death-cap-outbreak/paddy-straw-natural.jpg"
                alt="A paddy straw mushroom growing in leaf litter, with a grey cap, pink gills, no skirt and a cup at the base"
                className="w-full rounded-xl"
                loading="lazy"
              />
              <figcaption className="mt-2 text-center text-xs text-muted-foreground">
                A paddy straw mushroom (<em>Volvariella volvacea</em>), the kind sold in shops and most often confused with death caps. Note the pink gills and no skirt — Photo: Kurt Miller / <a href="https://www.inaturalist.org/observations/222666094" target="_blank" rel="noopener noreferrer" className="text-primary hover:underline">iNaturalist</a> (CC BY-SA)
              </figcaption>
            </figure>
            <p>

              Related toxic species that also grow in California include the{" "}
              <Link
                href="/mushrooms/amanita-virosa"
                className="text-primary underline hover:text-primary/80 transition"
              >
                destroying angel (<em>Amanita virosa</em>)
              </Link>
              , which is pure white and contains the same lethal amatoxins,
              and{" "}
              <Link
                href="/mushrooms/galerina-marginata"
                className="text-primary underline hover:text-primary/80 transition"
              >
                <em>Galerina marginata</em>
              </Link>
              , a small brown mushroom that grows on decaying wood and is
              sometimes confused with edible species like honey mushrooms (
              <Link
                href="/mushrooms/armillaria-mellea"
                className="text-primary underline hover:text-primary/80 transition"
              >
                <em>Armillaria mellea</em>
              </Link>
              ).
            </p>
          </div>
        </section>

        {/* Prevention */}
        <section className="mt-10">
          <h2 className="font-[family-name:var(--font-heading)] text-xl font-semibold text-foreground sm:text-2xl">
            Prevention: What Actually Works
          </h2>
          <div className="mt-4 space-y-4 text-sm leading-relaxed text-foreground/80 sm:text-base sm:leading-relaxed">
            <p>
              Every public health authority in California delivers the same
              core message: do not eat any wild mushroom unless it has been
              positively identified by someone with expert knowledge of
              California&apos;s species. But this advice, while correct, has
              proven insufficient. People keep eating death caps because they
              genuinely believe they know what they&apos;re picking.
            </p>
            <p>
              More targeted prevention strategies include:
            </p>
            <ul className="list-disc space-y-2 pl-6">
              <li>
                <strong>Community-specific outreach:</strong> Health departments
                in the Bay Area and Sacramento have partnered with Hmong,
                Vietnamese, and Chinese community organizations to deliver
                in-language warnings through trusted community leaders, not just
                translated flyers.
              </li>
              <li>
                <strong>Foraging education programs:</strong> The Bay Area
                Mycological Society and the Mycological Society of San Francisco
                offer free mushroom identification walks during the fall season.
                Some specifically target immigrant communities.
              </li>
              <li>
                <strong>Emergency department training:</strong> CPCS has pushed
                for better amatoxin awareness among ER physicians, emphasizing
                the 6+ hour symptom delay as a diagnostic red flag.
              </li>
              <li>
                <strong>Urban oak management:</strong> Some municipalities have
                discussed removing death caps from public parks, but
                mycologists note that the underground mycelium is impossible to
                eradicate. The mushrooms will return as long as the oaks remain.
              </li>
            </ul>
            <p>
              Identification apps can be useful as a supplementary tool, but
              they should never be the sole basis for deciding whether a
              mushroom is safe to eat. Studies have shown that even the best AI
              identification apps fail on toxic species at alarming rates. For
              a complete species profile, see our{" "}
              <Link
                href="/mushrooms/amanita-phalloides"
                className="text-primary underline hover:text-primary/80 transition"
              >
                death cap identification guide
              </Link>
              .
            </p>
          </div>
        </section>

        {/* Looking Ahead */}
        <section className="mt-10">
          <h2 className="font-[family-name:var(--font-heading)] text-xl font-semibold text-foreground sm:text-2xl">
            Looking Ahead
          </h2>
          <div className="mt-4 space-y-4 text-sm leading-relaxed text-foreground/80 sm:text-base sm:leading-relaxed">
            <p>
              The 2025 outbreak was the worst in recent California history, but
              mycologists warn it is unlikely to be an anomaly. As climate
              change intensifies the boom-and-bust rainfall cycle in
              California, and as the death cap continues to spread through
              native oak woodlands, the conditions for large-scale poisoning
              events will recur.
            </p>
            <p>
              Research into antidotes offers some hope. In 2023, a team at Sun
              Yat-sen University in China identified indocyanine green (ICG),
              an FDA-approved dye used in medical imaging, as a potential
              antidote for amatoxin poisoning. In mouse studies, ICG blocked
              the cellular uptake of alpha-amanitin by inhibiting the OATP1B3
              transporter that carries the toxin into liver cells. Human trials
              have not yet begun, but the finding was published in{" "}
              <a
                href="https://www.nature.com/articles/s41467-023-37763-y"
                className="text-primary underline hover:text-primary/80 transition"
                target="_blank"
                rel="noopener noreferrer"
              >
                <em>Nature Communications</em>
              </a>{" "}
              and generated significant interest in the toxicology community.
            </p>
            <p>
              Until an effective antidote reaches clinical use, prevention
              remains the only reliable defense. For the communities most at
              risk, that means not just translating existing warnings, but
              fundamentally rethinking how foraging knowledge is shared across
              cultures and continents.
            </p>
          </div>
        </section>

        {/* Closing */}
        <section className="mt-10 space-y-4 text-sm leading-relaxed text-foreground/80 sm:text-base sm:leading-relaxed">
          <p>
            The death cap does not announce itself. It grows quietly under the
            same oaks that shade playgrounds and line residential streets. It
            looks like a dozen edible species from a dozen different countries.
            It tastes, by all accounts, perfectly fine.
          </p>
          <p>
            And by the time you feel sick, it may already be too late.
          </p>
          <p>
            If you think you or someone you know may have eaten a poisonous or
            unidentified wild mushroom, get medical help right away. Do not wait
            for symptoms. After a death cap or western destroying angel, they{" "}
            <a href="https://www.cdph.ca.gov/Programs/CCDPHP/DEODC/EHIB/Pages/EIS/Poisonous-Mushrooms.aspx" className="text-primary underline hover:text-primary/80 transition" target="_blank" rel="noopener noreferrer">
              may not appear for 6 to 24 hours
            </a>
            , and if early symptoms fade, the danger is not over. Vomiting,
            diarrhea or stomach pain that starts{" "}
            <a href="https://www.cdc.gov/mmwr/volumes/75/wr/mm7520a2.htm" className="text-primary underline hover:text-primary/80 transition" target="_blank" rel="noopener noreferrer">
              6 or more hours after the meal
            </a>{" "}
            is a danger sign, but symptoms that start sooner do not rule out a
            deadly mushroom. Call the{" "}
            <a
              href="https://www.calpoison.org/"
              className="text-primary underline hover:text-primary/80 transition"
              target="_blank"
              rel="noopener noreferrer"
            >
              California Poison Control System
            </a>{" "}
            at 1-800-222-1222. Call 911 if the person collapses, has a seizure,
            has trouble breathing or cannot be woken.
          </p>
        </section>

        <aside className="mt-10 rounded-xl border border-border/50 bg-card/50 p-5 text-sm text-foreground/80">
          <p>
            <strong>Correction, December 19, 2026:</strong> An earlier version of this article said 35 people
            were poisoned, 3 died and 3 needed liver transplants between October and December 2025. The
            California Department of Public Health&apos;s current count for the season (November 18, 2025 to
            May 19, 2026) is 50 people poisoned, all hospitalized, at least 4 liver transplants and 4 deaths.
            We updated the figures and timeline to match, removed case and weather details we could not
            confirm, and replaced the main photo. Source:{" "}
            <a href="https://www.cdph.ca.gov/Programs/CCDPHP/DEODC/EHIB/Pages/EIS/Poisonous-Mushrooms.aspx" className="text-primary underline hover:text-primary/80 transition" target="_blank" rel="noopener noreferrer">
              CDPH, Poisonous Wild Mushrooms
            </a>
            , last updated December 2, 2026, checked December 19, 2026.
          </p>
        </aside>

        {/* Related Searches */}
        <section className="mt-12 border-t border-border pt-8">
          <h2 className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">Related Searches</h2>
          <div className="mt-3 flex flex-wrap gap-2">
            {[
              "california mushroom poisoning 2025",
              "death cap mushroom california",
              "amanita phalloides poisoning symptoms",
              "death cap vs paddy straw mushroom",
              "california foraging deaths",
              "amatoxin poisoning treatment",
              "death cap mushroom identification",
              "mushroom poisoning liver failure",
              "UCSF poison control mushroom",
              "death cap mushroom season california",
              "wild mushroom foraging safety",
              "immigrant mushroom poisoning cases",
            ].map((q) => (
              <span key={q} className="rounded-full border border-border bg-card px-3 py-1 text-xs text-muted-foreground">{q}</span>
            ))}
          </div>
        </section>
      </article>
    </>
  );
}
