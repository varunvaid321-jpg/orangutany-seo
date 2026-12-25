import type { Metadata } from "next";
import Link from "next/link";
import { Fragment } from "react";
import { ScanLine } from "@/components/conversion/scan-line";
import { Breadcrumb } from "@/components/shared/breadcrumb";
import { CtaBlock } from "@/components/shared/cta-block";
import { WholePhoto } from "@/components/whole-photo";
import { countryReady, hrefOf, HUB, rareCountries, readyCountries, type RareCountry } from "@/lib/rare-by-country";

const SITE = "https://guide.orangutany.com";
const DATE = "2026-12-24";
const link = "text-primary underline hover:text-primary/80";
const h2 = "font-[family-name:var(--font-heading)] text-xl font-bold text-foreground";
const ext = { target: "_blank", rel: "noopener noreferrer" } as const;

export const findCountry = (slug: string) => {
  const c = rareCountries.find((x) => x.slug === slug);
  if (!c) throw new Error(`No country page called ${slug}`);
  return c;
};

const leadPhoto = (c: RareCountry) => c.items.find((i) => i.photo)?.photo;

export function rareCountryMetadata(slug: string): Metadata {
  const c = findCountry(slug);
  const photo = leadPhoto(c);
  return {
    title: c.title,
    description: c.description,
    alternates: { canonical: hrefOf(c) },
    ...(countryReady(c) ? {} : { robots: { index: false, follow: true } }),
    openGraph: { title: c.title, description: c.description, type: "article", url: hrefOf(c), ...(photo ? { images: [{ url: photo.src, width: photo.size[0], height: photo.size[1], alt: photo.alt }] } : {}) },
  };
}

/** Scientific names in running text are set in italics. */
const LATIN = [...new Set([...rareCountries.flatMap((c) => c.items.flatMap((i) => i.latin.split(", also called "))), "Craterellus cyathiformis", "Cantharellus subcarneus", "Amanita phalloides"])];
const latinPattern = new RegExp(`(${LATIN.join("|")}|\\bAmanitas?\\b)`, "g");
const Text = ({ children }: { children: string }) => children.split(latinPattern).map((s, n) => (n % 2 ? <em key={n}>{s}</em> : <Fragment key={n}>{s}</Fragment>));

const licenseLink = (license: string) => {
  const m = /^CC (BY|BY-SA) (\d\.\d)$/.exec(license);
  if (m) return `https://creativecommons.org/licenses/${m[1].toLowerCase()}/${m[2]}/`;
  return license.startsWith("CC0") ? "https://creativecommons.org/publicdomain/zero/1.0/" : undefined;
};

const Sources = ({ list }: { list: { label: string; url: string }[] }) =>
  list.map((x, n) => (
    <span key={x.url}>
      {n > 0 && ", "}
      <a href={x.url} {...ext} className={link}>{x.label}</a>
    </span>
  ));

export function RareCountryPage({ slug }: { slug: string }) {
  const c = findCountry(slug);
  const photo = leadPhoto(c);
  const others = readyCountries.filter((x) => x.slug !== slug);
  const url = `${SITE}${hrefOf(c)}`;
  const ld = [
    { "@context": "https://schema.org", "@type": "BreadcrumbList", itemListElement: [["Home", SITE], ["Articles", `${SITE}/articles`], ["Rarest Mushrooms in the World", SITE + HUB], [c.title, url]].map(([name, item], n) => ({ "@type": "ListItem", position: n + 1, name, item })) },
    {
      "@context": "https://schema.org", "@type": "Article", headline: c.title, description: c.description,
      author: { "@type": "Person", name: "Elena Marchetti", url: `${SITE}/authors/elena-marchetti` },
      publisher: { "@type": "Organization", name: "Orangutany", url: "https://orangutany.com" },
      datePublished: DATE, dateModified: DATE, mainEntityOfPage: { "@type": "WebPage", "@id": url },
      ...(photo ? { image: SITE + photo.src } : {}),
    },
  ];
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }} />
      <article className="mx-auto max-w-3xl px-6 py-8">
        <Breadcrumb items={[{ label: "Articles", href: "/articles" }, { label: "Rarest in the World", href: HUB }, { label: c.title }]} />
        <header>
          <h1 className="font-[family-name:var(--font-heading)] text-2xl font-bold text-foreground sm:text-3xl">{c.title}</h1>
          <p className="mt-2 text-xs text-muted-foreground">
            By <Link href="/authors/elena-marchetti" className="text-primary hover:underline">Elena Marchetti</Link> &middot; December 24, 2026
          </p>
        </header>

        <section className="mt-6 space-y-4 text-base leading-relaxed text-foreground/80">
          <div className="space-y-3 rounded-lg border border-primary/30 bg-primary/5 p-3">
            {c.short.map((t, n) => (
              <p key={t}>{n === 0 && <strong>Short answer: </strong>}<Text>{t}</Text></p>
            ))}
          </div>
          <p>
            <Text>{c.intro}</Text> This page is part of our guide to{" "}
            <Link href={HUB} className={link}>the rarest mushrooms in the world</Link>. The numbers are for finding your place, not a ranking.
          </p>
          <ScanLine campaign={c.slug}>Seen an unusual mushroom?</ScanLine>
        </section>

        <ul className="mt-6 divide-y divide-border rounded-xl border border-border text-sm">
          {c.items.map((r) => (
            <li key={r.id} className="p-3">
              <a href={`#${r.id}`} className={`${link} font-semibold`}><Text>{r.name}</Text></a>
              <p className="mt-1 text-foreground/80">{r.where}</p>
              <p className="text-muted-foreground">{r.status}</p>
            </li>
          ))}
        </ul>

        {c.items.map((r, i) => (
          <section key={r.id} id={r.id} className="mt-10 scroll-mt-28">
            <h2 className={h2}>{i + 1}. <Text>{r.name}</Text></h2>
            {r.name !== r.latin && <p className="text-sm text-muted-foreground"><Text>{r.latin}</Text></p>}
            {r.photo && (
              <figure className="my-4">
                <WholePhoto src={r.photo.src} alt={r.photo.alt} size={r.photo.size} eager={i === 0} />
                <figcaption className="mt-2 text-center text-xs text-muted-foreground">
                  {r.photo.caption} Photo: {r.photo.by} / <a href={r.photo.url} {...ext} className={link}>{r.photo.site}</a> (
                  {licenseLink(r.photo.license) ? <a href={licenseLink(r.photo.license)} {...ext} className={link}>{r.photo.license}</a> : r.photo.license})
                </figcaption>
              </figure>
            )}
            <div className="mt-3 space-y-3 text-base leading-relaxed text-foreground/80">
              <p><strong>Where:</strong> {r.where}<br /><strong>Status:</strong> {r.status}</p>
              {r.text.map((t) => <p key={t}><Text>{t}</Text></p>)}
              {r.noPhoto && <p className="text-sm text-muted-foreground">We could not find a photo of this one that we may use and whose name we could confirm.</p>}
              <p className="text-sm text-muted-foreground">
                {r.more && <><Link href={r.more.href} className={link}>{r.more.label}</Link>{" · "}</>}
                {r.sources.length > 1 ? "Sources: " : "Source: "}<Sources list={r.sources} />
              </p>
            </div>
          </section>
        ))}

        <section className="mt-12 space-y-4 text-base leading-relaxed text-foreground/80">
          {c.sections.map((s) => (
            <Fragment key={s.title}>
              <h2 className={h2}>{s.title}</h2>
              {s.text.map((t) => <p key={t}><Text>{t}</Text></p>)}
            </Fragment>
          ))}
          <h2 className={h2}>If you think you have found one</h2>
          <p>Take photos and leave it where it is. Never eat a wild mushroom based on an app, a photo or an article.</p>
          <h2 className={h2}>Read next</h2>
          <ul className="list-disc space-y-1 pl-5">
            <li><Link href={HUB} className={link}>The rarest mushrooms in the world</Link></li>
            {others.map((o) => <li key={o.slug}><Link href={hrefOf(o)} className={link}>{o.title}</Link></li>)}
            <li><Link href="/articles/what-makes-mushroom-rare" className={link}>What makes a mushroom rare?</Link></li>
          </ul>
          {c.sources.length > 0 && <p className="text-sm text-muted-foreground">More sources: <Sources list={c.sources} /></p>}
        </section>
        <div className="mt-12"><CtaBlock ctaType="try-app" variant="card" /></div>
      </article>
    </>
  );
}
