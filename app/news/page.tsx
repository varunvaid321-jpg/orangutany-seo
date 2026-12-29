import { Metadata } from "next";
import Link from "next/link";
import { newsItems } from "@/components/news/news-list";

export const metadata: Metadata = {
  title: "Mushroom News: Poisonings, Warnings and Discoveries",
  description:
    "Current mushroom news from Orangutany: official poisoning warnings, outbreaks and discoveries, checked against public health sources.",
  alternates: { canonical: "/news" },
};

export default function NewsIndexPage() {
  return (
    <div className="mx-auto max-w-4xl px-6 py-10">
      <h1 className="font-[family-name:var(--font-heading)] text-2xl font-bold text-foreground sm:text-3xl md:text-4xl">
        Mushroom News
      </h1>
      <p className="mt-2 text-sm text-muted-foreground sm:text-base">
        Official warnings, outbreaks and discoveries, checked against public health sources.
      </p>
      <ul className="mt-8 space-y-6">
        {newsItems.map((n) => (
          <li key={n.slug}>
            <Link href={n.slug} className="group grid gap-4 rounded-xl border border-border/40 bg-card/40 p-4 transition hover:border-primary/40 sm:grid-cols-[220px_1fr]">
              <img src={n.image} alt={n.imageAlt} className="aspect-[4/3] w-full rounded-lg bg-black/40 object-contain" loading="lazy" />
              <div>
                <p className="text-xs uppercase tracking-wider text-primary">{n.region} · {n.dateLabel}</p>
                <p className="mt-1 text-xs text-muted-foreground">By {n.author}</p>
                <h2 className="mt-1 font-[family-name:var(--font-heading)] text-lg font-semibold text-foreground group-hover:text-primary sm:text-xl">{n.title}</h2>
                <p className="mt-2 text-sm text-foreground/75">{n.dek}</p>
              </div>
            </Link>
            <p className="mt-1 px-4 text-xs text-muted-foreground">
              Photo: {n.photo.author} /{" "}
              <a href={n.photo.sourcePage} target="_blank" rel="noopener noreferrer" className="text-primary hover:underline">{n.photo.site}</a>{" "}
              (<a href={n.photo.licenseUrl} target="_blank" rel="noopener noreferrer" className="text-primary hover:underline">{n.photo.license}</a>)
            </p>
          </li>
        ))}
      </ul>
    </div>
  );
}
