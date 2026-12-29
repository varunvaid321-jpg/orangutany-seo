import type { Metadata } from "next";
import Link from "next/link";
import type { ReactNode } from "react";
import { ScanLine } from "@/components/conversion/scan-line";
import { Breadcrumb } from "@/components/shared/breadcrumb";

const SITE = "https://guide.orangutany.com";
const DATE = "2026-12-24";
export const seasonLink = "text-primary underline hover:text-primary/80";
export const seasonH2 = "pt-4 font-[family-name:var(--font-heading)] text-xl font-bold text-foreground";

interface Info { slug: string; title: string; description: string; ready: boolean }

export function seasonMetadata({ slug, title, description, ready }: Info): Metadata {
  return { title, description, alternates: { canonical: `/articles/${slug}` }, ...(ready ? {} : { robots: { index: false, follow: true } }), openGraph: { title, description, type: "article", url: `/articles/${slug}` } };
}

export function SeasonPage({ info, short, scan = true, children }: { info: Info; short: ReactNode; /** No scanner offer on pages about poisoning. */ scan?: boolean; children: ReactNode }) {
  const url = `${SITE}/articles/${info.slug}`;
  const ld = {
    "@context": "https://schema.org", "@type": "Article", headline: info.title, description: info.description,
    author: { "@type": "Person", name: "Elena Marchetti", url: `${SITE}/authors/elena-marchetti` },
    publisher: { "@type": "Organization", name: "Orangutany", url: "https://orangutany.com" },
    datePublished: DATE, dateModified: DATE, mainEntityOfPage: { "@type": "WebPage", "@id": url },
  };
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }} />
      <article className="mx-auto max-w-3xl px-6 py-8">
        <Breadcrumb items={[{ label: "Articles", href: "/articles" }, { label: info.title }]} />
        <h1 className="font-[family-name:var(--font-heading)] text-2xl font-bold text-foreground sm:text-3xl">{info.title}</h1>
        <p className="mt-2 text-xs text-muted-foreground">
          By <Link href="/authors/elena-marchetti" className="text-primary hover:underline">Elena Marchetti</Link> &middot; December 24, 2026
        </p>
        <div className="mt-6 space-y-4 text-base leading-relaxed text-foreground/80">
          <p className="rounded-lg border border-primary/30 bg-primary/5 p-3"><strong>Short answer:</strong> {short}</p>
          {scan && <ScanLine campaign={info.slug}>Found a mushroom?</ScanLine>}
          {children}
        </div>
      </article>
    </>
  );
}

export function PoisonBox({ children }: { children: ReactNode }) {
  return (
    <section className="rounded-xl border border-red-800/50 bg-red-950/30 p-4 text-[15px] leading-relaxed text-foreground/90">
      <p className="font-semibold text-red-300">If someone may have eaten a wild mushroom</p>
      <div className="mt-2 space-y-2">{children}</div>
    </section>
  );
}

export function CountNote({ country }: { country: string }) {
  return (
    <p className="text-sm text-muted-foreground">
      These are sightings of gilled mushrooms in {country} shared by people from 2015 to 2026, counted on{" "}
      <a href="https://www.gbif.org/" target="_blank" rel="noopener noreferrer" className={seasonLink}>GBIF</a> on December 24, 2026. They show when people
      see and photograph mushrooms, which also depends on where people live and when they go out. They are not a count of all mushrooms.
    </p>
  );
}
