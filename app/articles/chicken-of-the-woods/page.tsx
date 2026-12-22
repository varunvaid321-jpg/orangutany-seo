import { Metadata } from "next";
import Link from "next/link";
import { articleSchema } from "@/lib/schema";
import { Breadcrumb, breadcrumbJsonLd } from "@/components/shared/breadcrumb";
import { CtaBlock } from "@/components/shared/cta-block";
import { PoisonHelp } from "@/components/poison-help";

const slug = "/articles/chicken-of-the-woods";
const title = "Chicken of the Woods Identification: A Forager's Field Guide";
const description =
  "How to identify Chicken of the Woods (Laetiporus sulphureus) in the field. What it looks like, where it grows, what it is confused with, and why it can make people ill.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: slug },
  openGraph: { title, description },
};

const SEO_TAGS = [
  "chicken of the woods identification",
  "Laetiporus sulphureus",
  "chicken mushroom on oak",
  "chicken of the woods look-alikes",
  "chicken of the woods allergic reaction",
  "foraging chicken of the woods",
  "sulfur shelf mushroom",
];

export default function ChickenOfTheWoodsPage() {
  return (
    <article className="mx-auto max-w-4xl px-6 py-10">
      <Breadcrumb
        items={[
          { label: "Articles", href: "/articles" },
          { label: "Chicken of the Woods" },
        ]}
      />

      {/* Header */}
      <div className="mb-8">
        <h1 className="font-[family-name:var(--font-heading)] text-2xl font-bold text-foreground sm:text-3xl">
          Chicken of the Woods Identification: A Forager&apos;s Field Guide
        </h1>
        <p className="mt-2 text-xs text-muted-foreground">
          By{" "}
          <Link
            href="/authors/varun-vaid"
            className="text-primary hover:underline"
          >
            Varun Vaid
          </Link>{" "}
          &middot;{" "}
          <a
            href="https://orangutany.com"
            className="text-primary hover:underline"
          >
            Orangutany
          </a>
        </p>
        <PoisonHelp />
      </div>

      <div className="space-y-8">
        {/* Opening personal story */}
        <section>
          <p className="text-base leading-relaxed text-foreground/90">
            The first time I found <Link href="/mushrooms/laetiporus-sulphureus" className="text-primary underline hover:text-primary/80 transition">chicken of the woods</Link>, I genuinely thought
            someone had stuck a painted shelf onto a fallen oak log. It was
            mid-August, somewhere along the Bruce Trail north of Toronto, and
            this thing was screaming orange. Not subtle orange, not
            &ldquo;autumn leaves&rdquo; orange. Electric, almost fluorescent,
            like someone had taken a highlighter to a tree stump. I crouched
            down and just stared at it for a good thirty seconds before I even
            touched it.
          </p>
          <p className="mt-3 text-sm leading-relaxed text-foreground/80">
            The edges were soft and pliable, almost like raw chicken breast. The
            top surface faded from bright orange at the growing edge into a
            muted yellow closer to where it attached to the wood. Underneath,
            instead of gills, there were thousands of tiny pores, pale sulfur
            yellow, smooth to the touch. I had been reading about this mushroom
            for months. My PhD supervisor back in Lancaster, who first got me
            into foraging, had told me &ldquo;when you find your first chicken
            of the woods, you&apos;ll know.&rdquo; It is a striking
            mushroom, but color alone is not enough to identify it.
          </p>
        </section>

        <figure className="my-8">
          <img
            src="/articles/chicken-of-the-woods/01.jpg"
            alt="Chicken of the woods (Laetiporus sulphureus) growing in bright orange shelves on a tree trunk"
            className="w-full rounded-xl"
            loading="lazy"
          />
          <figcaption className="mt-2 text-center text-xs text-muted-foreground">
            Chicken of the woods (Laetiporus sulphureus) fruiting on a tree — bright orange brackets — Photo: Andreas Eichler / <a href="https://commons.wikimedia.org/wiki/File:2015.07.04.-06-Eilenburg_Ost--Gemeiner_Schwefelporling.jpg" target="_blank" rel="noopener noreferrer" className="text-primary hover:underline">Wikimedia Commons</a> (CC BY-SA 4.0)
          </figcaption>
        </figure>

        {/* What It Looks Like */}
        <section>
          <h2 className="mb-3 font-[family-name:var(--font-heading)] text-lg font-semibold text-foreground">
            What It Looks Like
          </h2>
          <p className="text-sm leading-relaxed text-foreground/80">
            Chicken of the woods (<em>Laetiporus sulphureus</em>), described in detail on{" "}
            <a href="https://www.mushroomexpert.com" className="text-primary underline hover:text-primary/80 transition" target="_blank" rel="noopener noreferrer">MushroomExpert.com</a>, grows in
            overlapping brackets or shelves, often in large rosettes that can
            weigh several kilograms. Individual shelves range from 5 to 30 cm
            across. The top surface is bright orange to orange-yellow, often
            with a suede-like texture when young. The color fades as it ages,
            eventually turning pale and chalky. The growing edge is usually the
            most vivid, sometimes almost pinkish-orange.
          </p>
          <p className="mt-3 text-sm leading-relaxed text-foreground/80">
            Flip it over and you will see pores, not gills. This is a polypore.
            The pore surface is sulfur yellow when fresh, with very fine, almost
            pinprick-sized holes. If you do a spore print (place the pore
            surface face-down on dark paper), you will get a white print. The
            flesh is white to pale yellow, firm and somewhat moist in young
            specimens. Older specimens get dry, crumbly, and chalky.
          </p>
          <p className="mt-3 text-sm leading-relaxed text-foreground/80">
            There is usually no obvious stem. Chicken of
            the woods attaches directly to wood via a broad base. No single feature is enough to identify it.
          </p>
        </section>

        {/* Where and When to Find It */}
        <section>
          <h2 className="mb-3 font-[family-name:var(--font-heading)] text-lg font-semibold text-foreground">
            Where and When to Find It
          </h2>
          <p className="text-sm leading-relaxed text-foreground/80">
            <em>Laetiporus sulphureus</em> is a wood-decay fungus. It feeds on
            dead or dying hardwood trees, with a strong preference for oak. You
            will also find it on cherry, beech, willow, and occasionally maple.
            It fruits from late spring through early fall in eastern North
            America, with peak season from June to September depending on your
            latitude and rainfall.
          </p>
          <p className="mt-3 text-sm leading-relaxed text-foreground/80">
            Look for it on standing dead trees, fallen logs, and large stumps.
            It tends to appear after a few days of rain followed by warm
            weather. The same log or stump will often produce flushes year after
            year. My neighbor has a sugar maple in their front yard that
            produces a beautiful cluster of chicken of the woods every September
            like clockwork. I have been watching it for three years now. Same
            spot on the trunk, same time of year, without fail.
          </p>
          <p className="mt-3 text-sm leading-relaxed text-foreground/80">
            If you are on the west coast, be aware that the species situation is
            different. <em>Laetiporus conifericola</em> grows on conifers in the
            Pacific Northwest. It looks very similar.
          </p>
        </section>

        {/* The Trees Matter */}
        <section>
          <h2 className="mb-3 font-[family-name:var(--font-heading)] text-lg font-semibold text-foreground">
            The Trees Matter
          </h2>
          <p className="text-sm leading-relaxed text-foreground/80">
            Several related species share the name chicken of the woods. Some
            grow mostly on hardwoods such as oak, others on conifers. The host
            tree helps an expert tell them apart.
          </p>
          <p className="mt-3 text-sm leading-relaxed text-foreground/80">
            The tree does not show that a mushroom is safe to eat. People have
            been ill after eating chicken of the woods, and a mushroom from an
            oak is not proven safe. Ask a local expert to identify the whole
            mushroom.
          </p>
        </section>

        <figure className="my-8">
          <img
            src="/articles/chicken-of-the-woods/03.jpg"
            alt="Laetiporus sulphureus growing on a tree stump in a forest setting"
            className="w-full rounded-xl"
            loading="lazy"
          />
          <figcaption className="mt-2 text-center text-xs text-muted-foreground">
            Chicken of the woods on a fallen tree — the same stump can produce flushes year after year — Photo: Agnes Monkelbaan / <a href="https://commons.wikimedia.org/wiki/File:Zwavelzwam_(Laetiporus_sulphureus)._Locatie,_Stuttebosch_in_de_lendevallei._27-08-2020._(actm.)_01.jpg" target="_blank" rel="noopener noreferrer" className="text-primary hover:underline">Wikimedia Commons</a> (CC BY-SA 4.0)
          </figcaption>
        </figure>

        {/* Look-alikes */}
        <section>
          <h2 className="mb-3 font-[family-name:var(--font-heading)] text-lg font-semibold text-foreground">
            Look-alikes
          </h2>
          <p className="mb-4 text-sm leading-relaxed text-foreground/80">
            Other mushrooms can be mistaken for it, including the poisonous
            Jack O&apos;Lantern.
          </p>

          <div className="space-y-4">
            <div className="rounded-lg border border-border bg-card p-4">
              <h3 className="text-sm font-semibold text-foreground">
                Black-staining Polypore (<em>Meripilus giganteus</em>)
              </h3>
              <p className="mt-1 text-sm text-foreground/80">
                This is probably the most common mix-up. <em>Meripilus</em>{" "}
                grows in large overlapping rosettes at the base of trees,
                similar to chicken of the woods. But the color is different:
                brown to tan on top, not orange, and the flesh stains black when
                pressed or cut. Neither feature on its own is enough to
                identify a mushroom.
              </p>
            </div>

            <div className="rounded-lg border border-border bg-card p-4">
              <h3 className="text-sm font-semibold text-foreground">
                Jack O&apos;Lantern (<em>Omphalotus olearius</em>)
              </h3>
              <p className="mt-1 text-sm text-foreground/80">
                <Link href="/mushrooms/omphalotus-olearius" className="text-primary underline hover:text-primary/80 transition">Jack O&apos;Lanterns</Link> are poisonous. They are also orange and grow on wood. They have true gills (not pores), they grow
                in clusters of individual capped mushrooms with stems, and they
                have a different shape from the shelf-like brackets of
                chicken of the woods. They cause severe vomiting and stomach
                cramps. Seeing pores instead of gills does not show that a
                mushroom is safe to eat.
              </p>
            </div>
          </div>
        </section>

        {/* Allergic Reactions */}
        <section className="rounded-xl border border-orange-800/30 bg-orange-950/20 p-6">
          <h2 className="mb-3 font-[family-name:var(--font-heading)] text-lg font-semibold text-orange-300">
            It Can Make People Ill
          </h2>
          <p className="text-sm leading-relaxed text-foreground/90">
            Chicken of the woods can make people ill, even when it has been
            identified correctly and cooked. Reported symptoms include nausea,
            vomiting and stomach cramps.
          </p>
          <p className="mt-3 text-sm leading-relaxed text-foreground/90">
            Trying a small piece is not a safety test. It cannot show that a
            mushroom was identified correctly, and poisoning symptoms can take
            many hours to start.
          </p>
        </section>

        <CtaBlock ctaType="identify" variant="inline" />

        {/* SEO keyword pills */}
        <section className="border-t border-border pt-4">
          <h3 className="mb-2 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
            People also search for
          </h3>
          <div className="flex flex-wrap gap-2">
            {SEO_TAGS.map((q) => (
              <span
                key={q}
                className="rounded-full bg-muted px-3 py-1 text-xs text-muted-foreground"
              >
                {q}
              </span>
            ))}
          </div>
        </section>
      </div>

      {/* JSON-LD Article schema */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(
            articleSchema({
              title,
              description,
              slug,
              author: "Varun Vaid",
              authorSlug: "varun-vaid",
              datePublished: "2026-03-06",
            })
          ),
        }}
      />

      {/* JSON-LD Breadcrumb schema */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(
            breadcrumbJsonLd([
              { name: "Articles", url: "/articles" },
              { name: "Chicken of the Woods", url: slug },
            ])
          ),
        }}
      />
    </article>
  );
}
