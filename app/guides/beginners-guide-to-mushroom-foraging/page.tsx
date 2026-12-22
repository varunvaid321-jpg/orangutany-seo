import { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title:
    "A Beginner's Guide to Mushroom Foraging",
  description:
    "Everything you need to know to start mushroom foraging: gear, where to go, 10 well-known species and their look-alikes, and the mistakes to avoid.",
  alternates: { canonical: "/guides/beginners-guide-to-mushroom-foraging" },
  openGraph: {
    title:
      "A Beginner's Guide to Mushroom Foraging",
    description:
      "Everything you need to know to start mushroom foraging: gear, where to go, 10 well-known species and their look-alikes, and the mistakes to avoid.",
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Article",
  headline:
    "A Beginner's Guide to Mushroom Foraging",
  description:
    "Everything you need to know to start mushroom foraging: gear, where to go, 10 well-known species and their look-alikes, and the mistakes to avoid.",
  author: {
    "@type": "Organization",
    name: "Orangutany Team",
  },
  publisher: {
    "@type": "Organization",
    name: "Orangutany",
    url: "https://orangutany.com",
  },
  datePublished: "2025-09-14",
  dateModified: "2026-12-22",
  mainEntityOfPage: {
    "@type": "WebPage",
    "@id": "https://guide.orangutany.com/guides/beginners-guide-to-mushroom-foraging",
  },
};

const SPECIES = [
  {
    name: "Chicken of the Woods",
    slug: "laetiporus-sulphureus",
    image: "/guides/beginners-guide-to-mushroom-foraging/03.jpg",
    imageAlt: "Bright orange Chicken of the Woods (Laetiporus sulphureus) shelf mushrooms growing on a tree trunk",
    imageCaption: 'Chicken of the Woods in the wild — Photo: Andreas Eichler / <a href="https://commons.wikimedia.org/wiki/File:2017.05.13.-04-Bruehl_Rohrhof--Laetiporus_sulphureus_(Gemeiner_Schwefelporling).jpg" target="_blank" rel="noopener noreferrer" class="text-primary hover:underline">Wikimedia Commons</a> (CC BY-SA 4.0)',
    text: `Bright orange and yellow shelves growing right out of a tree trunk; hard to miss. The underside has tiny pores, not gills. Other shelf fungi can look similar, including toxic ones such as Hapalopilus, and some people get sick from Chicken of the Woods even when it is cooked.  Find it on oaks, cherry, and willow from late summer through fall. Bright, tender edges tell you it's fresh, not that it's safe. If it's dried out and chalky, leave it.`,
  },
  {
    name: "Chanterelles",
    slug: "cantharellus-cibarius",
    image: "/guides/beginners-guide-to-mushroom-foraging/04.jpg",
    imageAlt: "Golden chanterelles (Cantharellus cibarius) growing on the forest floor among moss and leaves",
    imageCaption: 'Golden chanterelles in their natural habitat — Photo: George Chernilevsky / <a href="https://commons.wikimedia.org/wiki/File:Cantharellus_cibarius_2009_G3.jpg" target="_blank" rel="noopener noreferrer" class="text-primary hover:underline">Wikimedia Commons</a> (Public domain)',
    text: `Golden, funnel-shaped, often with a smell like apricots, which is a clue and not proof. One feature to compare is the "false gills": instead of thin blade-like gills, chanterelles have blunt, forking ridges that run down the stem. They grow on the ground near hardwoods, especially oaks and beeches. The toxic jack-o'-lantern mushroom has true gills and usually grows in clusters on wood, but that wood can be buried, so it can look like it is growing from soil. People do confuse them, so check every feature and get an expert to look.`,
  },
  {
    name: "Porcini (King Bolete)",
    slug: "boletus-edulis",
    image: "/guides/beginners-guide-to-mushroom-foraging/05.jpg",
    imageAlt: "A thick sturdy porcini mushroom (Boletus edulis) growing on the forest floor",
    imageCaption: 'Porcini in the wild — Photo: Bernie / <a href="https://commons.wikimedia.org/wiki/File:AD2009Sep13_Boletus_edulis_01.jpg" target="_blank" rel="noopener noreferrer" class="text-primary hover:underline">Wikimedia Commons</a> (Public domain)',
    text: `Thick, sturdy stem with a brown cap and a spongy pore surface underneath instead of gills. That sponge layer points to a bolete, but it doesn't tell you which one, and some boletes are poisonous. Porcini grow on the ground near conifers and some hardwoods. They're widely prized. Check for worm holes in the stem; older specimens get buggy fast.`,
  },
  {
    name: "Giant Puffball",
    slug: "calvatia-gigantea",
    image: "/guides/beginners-guide-to-mushroom-foraging/06.jpg",
    imageAlt: "A massive white giant puffball mushroom (Calvatia gigantea) in a grassy meadow",
    imageCaption: 'Giant puffball in a meadow — Photo: Holger Krisp / <a href="https://commons.wikimedia.org/wiki/File:Riesenbovist_Calvatia_gigantea.JPG" target="_blank" rel="noopener noreferrer" class="text-primary hover:underline">Wikimedia Commons</a> (CC BY 3.0)',
    text: `Big, round and white, with solid white flesh all the way through when it's young. Size and colour alone don't prove what it is. Slice every one from top to bottom: any colour inside (yellow, brown, purple), or the outline of a tiny mushroom, means put it down. That outline can be a young deadly Amanita. White flesh is not proof that it's safe, so get an expert to confirm it. They grow in meadows, lawns, and field edges from late summer into fall.`,
  },
  {
    name: "Oyster Mushroom",
    slug: "pleurotus-ostreatus",
    image: "/guides/beginners-guide-to-mushroom-foraging/07.jpg",
    imageAlt: "Oyster mushrooms (Pleurotus ostreatus) growing in overlapping shelf clusters on dead wood",
    imageCaption: 'Oyster mushrooms on dead wood — Photo: Dominicus Johannes Bergsma / <a href="https://commons.wikimedia.org/wiki/File:Gewone_oesterzwam_(Pleurotus_ostreatus)_25-12-2020_(d.j.b.)_01.jpg" target="_blank" rel="noopener noreferrer" class="text-primary hover:underline">Wikimedia Commons</a> (CC BY-SA 4.0)',
    text: `These grow in overlapping shelf clusters on dead or dying hardwoods, especially beech, aspen, and oak. White to pale gray, with a short offset stem and gills that run down to the attachment point. They're popular in the kitchen, but several other pale, shelf-like mushrooms look similar. You can find them almost year-round in mild climates. Angel wings look similar, are usually thinner and mostly grow on conifers, and have been linked to deaths. The type of wood does not make a mushroom safe, so compare every feature and get an expert to check.`,
  },
  {
    name: "Morels",
    slug: "morchella-esculenta",
    image: "/guides/beginners-guide-to-mushroom-foraging/08.jpg",
    imageAlt: "A wild morel mushroom (Morchella esculenta) with its distinctive honeycomb cap on the forest floor",
    imageCaption: 'Wild morel in spring — Photo: U.S. Fish and Wildlife Service / <a href="https://commons.wikimedia.org/wiki/File:Wild_morel_sponge_mushroom_morchella_esculenta_vaporarius.jpg" target="_blank" rel="noopener noreferrer" class="text-primary hover:underline">Wikimedia Commons</a> (Public domain)',
    text: `Pitted, ridged cap, and usually hollow when you slice them lengthwise. False morels (Gyromitra species) often have cottony or chambered insides, but some have hollow areas too, so the cut alone does not settle it. True morels can also make people ill, especially raw or undercooked. Morels fruit in spring, often near dead elms, tulip poplars, and in old orchards. They're also notorious for popping up in burn areas the year after a forest fire. Learn the false morels before you go morel hunting. This one matters.`,
  },
  {
    name: "Lion's Mane",
    slug: "hericium-erinaceus",
    image: "/guides/beginners-guide-to-mushroom-foraging/09.jpg",
    imageAlt: "Wild Lion's Mane mushroom (Hericium erinaceus) with white cascading spines growing on a tree",
    imageCaption: 'Lion\'s Mane in the wild — Photo: Robert Volpe / <a href="https://commons.wikimedia.org/wiki/File:Hericium_erinaceus_wild.jpg" target="_blank" rel="noopener noreferrer" class="text-primary hover:underline">Wikimedia Commons</a> (CC BY 4.0)',
    text: `This mushroom looks like a white waterfall of icicles hanging off a tree. Its close relatives in the Hericium group look similar, so check the whole mushroom, not just the spines. It grows on dead or dying hardwoods, especially beech and oak.`,
  },
  {
    name: "Hen of the Woods (Maitake)",
    slug: "grifola-frondosa",
    image: "/guides/beginners-guide-to-mushroom-foraging/10.jpg",
    imageAlt: "A large Hen of the Woods mushroom (Grifola frondosa) rosette growing at the base of a tree",
    imageCaption: 'Hen of the Woods at the base of a tree — Photo: George Chernilevsky / <a href="https://commons.wikimedia.org/wiki/File:Grifola_frondosa_2014_G1.jpg" target="_blank" rel="noopener noreferrer" class="text-primary hover:underline">Wikimedia Commons</a> (Public domain)',
    text: `A massive rosette of overlapping gray-brown caps growing at the base of oak trees. These can get huge. Large ones are very heavy. They fruit in fall, often returning to the same tree year after year.`,
  },
  {
    name: "Hedgehog Mushroom",
    slug: "hydnum-repandum",
    image: "/guides/beginners-guide-to-mushroom-foraging/11.jpg",
    imageAlt: "Hedgehog mushroom (Hydnum repandum) showing its distinctive teeth-like spines underneath the cap",
    imageCaption: 'Hedgehog mushroom showing its teeth — Photo: Holger Krisp / <a href="https://commons.wikimedia.org/wiki/File:Semmel-Stoppelpilz_Semmelgelber_Stacheling_Hydnum_repandum.JPG" target="_blank" rel="noopener noreferrer" class="text-primary hover:underline">Wikimedia Commons</a> (CC BY 3.0)',
    text: `Instead of gills or pores, the underside of the cap is covered in tiny teeth-like spines. That's a helpful feature, not the whole ID. The cap is pale orange to cream-colored, and they grow on the ground in mixed forests. Other mushrooms have teeth too, and not all of them are good to eat, so check the cap, stem, flesh and habitat as well and have an expert confirm it.`,
  },
  {
    name: "Black Trumpet",
    slug: "craterellus-cornucopioides",
    image: "/guides/beginners-guide-to-mushroom-foraging/12.jpg",
    imageAlt: "Dark funnel-shaped Black Trumpet mushrooms (Craterellus cornucopioides) growing in leaf litter",
    imageCaption: 'Black trumpets in leaf litter — Photo: Marko Vainu / <a href="https://commons.wikimedia.org/wiki/File:Craterellus_cornucopioides_Eestis.JPG" target="_blank" rel="noopener noreferrer" class="text-primary hover:underline">Wikimedia Commons</a> (CC BY-SA 3.0)',
    text: `Dark gray to black, funnel-shaped, thin-fleshed, and growing in clusters on the ground near oaks and beeches. They have no gills; the outer surface is smooth or slightly wrinkled. They're hard to spot because they blend in with leaf litter. Some have a fruity smell, but smell is not proof. Other dark, cup-shaped or funnel-shaped fungi can be mistaken for them, so have an expert confirm the identification. The French call them "trumpets of death" because of the color, which is terrible marketing for an amazing mushroom.`,
  },
];

export default function BeginnersGuidePage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <article className="mx-auto max-w-5xl px-6 py-8">
        {/* Header */}
        <header>
          <h1 className="font-[family-name:var(--font-heading)] text-2xl font-bold text-foreground sm:text-3xl md:text-4xl leading-tight">
            A Beginner&apos;s Guide to Mushroom Foraging
          </h1>
          <p className="mt-3 text-xs text-muted-foreground">
            By Orangutany Team &middot; Updated December 2026
          </p>
        </header>

        {/* Opening */}
        <section className="mt-8 space-y-4 text-sm leading-relaxed text-foreground/80">
          <figure className="my-8">
            <img
              src="/guides/beginners-guide-to-mushroom-foraging/01.jpg"
              alt="A basket full of freshly foraged wild mushrooms in the forest"
              className="w-full rounded-xl"
              loading="lazy"
            />
            <figcaption className="mt-2 text-center text-xs text-muted-foreground">
              A forager&apos;s haul — Photo: AS Photography / <a href="https://commons.wikimedia.org/wiki/File:Basket_full_of_mushrooms_(54817225577).jpg" target="_blank" rel="noopener noreferrer" className="text-primary hover:underline">Wikimedia Commons</a> (CC BY 4.0)
            </figcaption>
          </figure>

          <p>
            This guide covers basic gear, where to look, ten well-known species and
            the mistakes that catch beginners. It is a place to start learning, not
            a way to decide what is safe to eat.
          </p>
        </section>

        <aside className="mt-8 rounded-xl border border-red-500/40 bg-red-500/10 p-4 text-sm leading-relaxed text-foreground/90">
          <p>
              <strong>If someone may have eaten a poisonous or unknown mushroom, call a poison centre right away.</strong>{" "}
              Do not wait for symptoms or scan the mushroom first. US: <a href="tel:+18002221222" className="underline">1-800-222-1222</a>. Canada: <a href="tel:+18447647669" className="underline">1-844-764-7669</a> (Quebec: <a href="tel:+18004635060" className="underline">1-800-463-5060</a>).
              If the person collapses, has a seizure, has trouble breathing or cannot be woken, call <a href="tel:911" className="underline">911</a>.{" "}
              Sources: <a href="https://www.poison.org/first-aid-for-poisonings" target="_blank" rel="noopener noreferrer" className="underline">Poison Control</a>, <a href="https://www.canada.ca/en/health-canada/news/2023/03/canada-launches-new-toll-free-1-844-poison-x-number-for-poison-centres.html" target="_blank" rel="noopener noreferrer" className="underline">Health Canada</a>.
          </p>
        </aside>

        {/* What You Actually Need */}
        <section className="mt-8">
          <h2 className="font-[family-name:var(--font-heading)] text-xl font-bold text-foreground">
            What You Actually Need
          </h2>
          <div className="mt-4 space-y-4 text-sm leading-relaxed text-foreground/80">
            <p>
              You do not need expensive gear. The basics:
            </p>
            <ul className="ml-4 list-disc space-y-2">
              <li>
                <strong className="text-foreground">
                  A basket or mesh bag
                </strong>{" "}
               , NOT a plastic bag. Mushrooms sweat in plastic, and by the time
                you get home they&apos;re a soggy, decomposing mess. A mesh bag
                also lets spores fall as you walk, which is good for the forest.
              </li>
              <li>
                <strong className="text-foreground">A knife</strong>, any
                pocket knife works. You want to cut mushrooms at the base rather
                than pulling them out of the ground, partly to keep the
                mycelium intact and partly so you can check the base for
                identification.
              </li>
              <li>
                <strong className="text-foreground">
                  A field guide specific to your region
                </strong>{" "}
               , not a global one, not an app. Online resources like <a href="https://www.mushroomexpert.com" className="text-primary underline hover:text-primary/80 transition" target="_blank" rel="noopener noreferrer">MushroomExpert.com</a> are also invaluable. A book written by someone who
                forages in your area. The species in the Pacific Northwest are
                different from the Southeast. Get the right book.
              </li>
              <li>
                <strong className="text-foreground">Your phone camera</strong>{" "}
               . Photograph everything. Top, bottom, stem, cross-section,
                habitat. You&apos;ll want those photos later when you&apos;re
                comparing at home.
              </li>
              <li>
                <strong className="text-foreground">Comfortable boots</strong>{" "}
               . You&apos;re going off trail, through underbrush, over logs.
                Waterproof is a plus since you&apos;ll often be out after rain.
              </li>
            </ul>
            <p>
              That&apos;s it. Don&apos;t overthink the gear. The forest
              doesn&apos;t care what you&apos;re wearing.
            </p>
          </div>
        </section>

        {/* Where to Go */}
        <section className="mt-8">
          <h2 className="font-[family-name:var(--font-heading)] text-xl font-bold text-foreground">
            Where to Go (And Where Not To)
          </h2>
          <div className="mt-4 space-y-4 text-sm leading-relaxed text-foreground/80">
            <figure className="my-8">
              <img
                src="/guides/beginners-guide-to-mushroom-foraging/02.jpg"
                alt="Wild mushrooms growing on a damp forest floor among leaf litter"
                className="w-full rounded-xl"
                loading="lazy"
              />
              <figcaption className="mt-2 text-center text-xs text-muted-foreground">
                Mushrooms on the forest floor after rain — Photo: U.S. Forest Service Northern Region / <a href="https://commons.wikimedia.org/wiki/File:Unidentified_mushrooms_growing_on_the_forest_floor,_Tally_Lake_Ranger_District_(52517824795).jpg" target="_blank" rel="noopener noreferrer" className="text-primary hover:underline">Wikimedia Commons</a> (Public domain)
              </figcaption>
            </figure>

            <p>
              <strong className="text-foreground">
                State and national forests
              </strong>{" "}
              are generally your best bet. Most allow foraging for personal use
             ; no permit needed, just don&apos;t show up with a truck. Check
              the specific forest&apos;s regulations before you go, but rules differ
              from place to place.
            </p>
            <p>
              <strong className="text-foreground">Private land</strong>: ask
              permission. Seriously. Most landowners are cool about it if you
              ask first. Some will even tell you where the good spots are.
              Showing up unannounced on someone&apos;s property with a knife is
              a bad look.
            </p>
            <p>
              <strong className="text-foreground">City and county parks</strong>{" "}
             : check the rules. Many parks prohibit removing any natural
              material, mushrooms included. Getting a fine for picking a
              chanterelle is not the foraging story you want to tell.
            </p>
            <p>
              <strong className="text-foreground">
                Places to absolutely avoid:
              </strong>{" "}
              roadsides, golf courses, treated lawns, agricultural fields with
              pesticide use, and anywhere near industrial sites. Mushrooms are
              bioaccumulators; they absorb heavy metals, pesticides, and
              pollutants from the soil. A beautiful porcini growing next to a
              highway is not the porcini you want to eat.
            </p>
            <p>
              <strong className="text-foreground">Timing matters.</strong> The
              best time to forage is 2 to 3 days after heavy rain. Mushrooms
              need moisture to fruit, and that post-rain window is when
              everything pops. Check the weather forecast when you plan a trip.
            </p>
          </div>
        </section>

        {/* 10 Species */}
        <section className="mt-8">
          <h2 className="font-[family-name:var(--font-heading)] text-xl font-bold text-foreground">
            10 Species to Start Learning About
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-foreground/80">
            Use these notes as a place to start learning, not as a test for what to
            eat. Every one of them can be confused with something else. No photo,
            app or single feature can prove a mushroom is safe, so have each find
            checked in person by a local expert.
          </p>

          <div className="mt-6 space-y-8">
            {SPECIES.map((species, i) => (
              <div
                key={species.slug}
                className="border-l-2 border-primary pl-5 py-3"
              >
                {species.image && (
                  <figure className="my-4">
                    <img src={species.image} alt={species.imageAlt} className="w-full rounded-xl" loading="lazy" />
                    <figcaption className="mt-2 text-center text-xs text-muted-foreground" dangerouslySetInnerHTML={{ __html: species.imageCaption || "" }} />
                  </figure>
                )}
                <div className="flex items-baseline gap-3">
                  <span className="text-xs font-bold text-green-400">
                    #{i + 1}
                  </span>
                  <h3 className="font-[family-name:var(--font-heading)] text-lg font-semibold text-foreground">
                    <Link
                      href={`/mushrooms/${species.slug}`}
                      className="hover:text-primary transition"
                    >
                      {species.name}
                    </Link>
                  </h3>
                </div>
                <p className="mt-2 text-sm leading-relaxed text-foreground/80">
                  {species.text}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Mistakes */}
        <section className="mt-8">
          <h2 className="font-[family-name:var(--font-heading)] text-xl font-bold text-foreground">
            Common Beginner Mistakes
          </h2>
          <div className="mt-4 space-y-4 text-sm leading-relaxed text-foreground/80">
            <figure className="my-8">
              <img
                src="/guides/beginners-guide-to-mushroom-foraging/13.jpg"
                alt="A mushroom collector foraging in an autumn forest near Berlin, Germany"
                className="w-full rounded-xl"
                loading="lazy"
              />
              <figcaption className="mt-2 text-center text-xs text-muted-foreground">
                A forager searching the forest floor — Photo: onnola / <a href="https://commons.wikimedia.org/wiki/File:Mushroom_collector_in_a_forest,_south_of_Berlin_in_Brandenburg,_2012-10-21_140012.jpg" target="_blank" rel="noopener noreferrer" className="text-primary hover:underline">Wikimedia Commons</a> (CC BY-SA 2.0)
              </figcaption>
            </figure>

            <div className="space-y-4 rounded-xl border border-border bg-card p-5">
              <p>
                <strong className="text-foreground">
                  Mistake #1: The plastic bag.
                </strong>{" "}
                Mushrooms sweat in plastic and can turn slimy within hours. Use a basket or a mesh bag.
              </p>
              <p>
                <strong className="text-foreground">
                  Mistake #2: Trusting an app.
                </strong>{" "}
                An app can give a high score to the wrong mushroom. <em>Chlorophyllum molybdites</em>, which causes severe stomach illness, can look like an edible parasol. No app result is a reason to put something in your mouth.
              </p>
              <p>
                <strong className="text-foreground">
                  Mistake #3: Not checking the base.
                </strong>{" "}
                Death caps and their relatives have a cup-like volva at the base of the stem, often underground. If the whole mushroom is not dug up, this key feature can be missed.
              </p>
              <p>
                <strong className="text-foreground">
                  Mistake #4: Assuming plenty means safe.
                </strong>{" "}
                A large patch says nothing about whether a mushroom is edible. If you are not certain, leave it.
              </p>
            </div>
          </div>
        </section>

        {/* Golden Rules */}
        <section className="mt-8">
          <h2 className="font-[family-name:var(--font-heading)] text-xl font-bold text-foreground">
            The Golden Rules
          </h2>
          <div className="mt-4 space-y-4 text-sm leading-relaxed text-foreground/80">
            <ol className="ml-4 list-decimal space-y-3">
              <li>
                <strong className="text-foreground">
                  Never eat anything you can&apos;t identify with 100%
                  confidence.
                </strong>{" "}
                Not 95%. Not &ldquo;pretty sure.&rdquo; One hundred percent.
                There are mushrooms that will kill you, and they look ordinary. If someone may have eaten one, call a poison centre right away (numbers near the top of this page).
              </li>
              <li>
                <strong className="text-foreground">
                  When you find a new species, take it home and verify against
                  three sources.
                </strong>{" "}
                Photograph it in the field. Take a spore print at home. Compare
                to your field guide, a second reference, and ideally confirm
                with an experienced forager or mycological society. Three
                sources, minimum.
              </li>
              <li>
                <strong className="text-foreground">
                  Cooking is not a safety test.
                </strong>{" "}
                Cooking does not make a poisonous mushroom safe, and some edible species still make people ill, especially raw or undercooked.
              </li>
              <li>
                <strong className="text-foreground">
                  Start with ONE species.
                </strong>{" "}
                Master it. Learn every feature, every look-alike, every habitat
                cue. Then move to the next. Trying to learn ten species at once
                is how you end up confusing them.
              </li>
              <li>
                <strong className="text-foreground">
                  Join a local mycological society.
                </strong>{" "}
                Group forays and experienced members are the best way to learn and to have finds checked in person.
              </li>
            </ol>
          </div>
        </section>

        {/* Closing */}
        <section className="mt-10 space-y-4 text-sm leading-relaxed text-foreground/80">
          <figure className="my-8">
            <img
              src="/guides/beginners-guide-to-mushroom-foraging/14.jpg"
              alt="A wild mushroom on the forest floor bathed in soft autumn morning light"
              className="w-full rounded-xl"
              loading="lazy"
            />
            <figcaption className="mt-2 text-center text-xs text-muted-foreground">
              Autumn morning on the forest floor — Photo: Roberto Arias / <a href="https://commons.wikimedia.org/wiki/File:Gilled_mushroom_on_an_autumn_morning_(Unsplash).jpg" target="_blank" rel="noopener noreferrer" className="text-primary hover:underline">Wikimedia Commons</a> (CC0)
            </figcaption>
          </figure>

          <p>
            Go slowly and keep learning. If something does not look right, leave it.
          </p>
        </section>

        {/* CTA */}
        <section className="mt-12 rounded-xl border border-border bg-card p-6 text-center">
          <p className="text-sm text-foreground/70">
            Found something on a hike and not sure what it is?{" "}
            <a
              href="https://orangutany.com"
              className="text-primary hover:underline"
            >
              Orangutany
            </a>{" "}
            can suggest possible matches from a photo. It can&apos;t tell you whether
            a mushroom is safe to eat.
          </p>
        </section>

        {/* SEO keyword block */}
        <footer className="mt-12 border-t border-border pt-6">
          <p className="text-xs text-muted-foreground leading-relaxed">
            Related searches: mushroom foraging for beginners, how to start
            mushroom hunting, best mushrooms for beginners, mushroom foraging
            tips, mushroom hunting gear,
            easiest wild mushrooms to identify, is mushroom foraging legal,
            beginner mushroom foraging guide,
            how to forage mushrooms safely.
          </p>
        </footer>
      </article>
    </>
  );
}
