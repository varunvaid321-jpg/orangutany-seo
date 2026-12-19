import type { Metadata } from "next";
import Link from "next/link";
import { Breadcrumb } from "@/components/shared/breadcrumb";
import { AuthorArticles } from "@/components/library/author-articles";

export const metadata: Metadata = {
  title: "Puja Vaid, Orangutany",
  description: "Puja Vaid has an MBA, has lived in many countries, loves trekking and the outdoors, and joins Varun on his mushroom hunts.",
  alternates: { canonical: "/authors/puja-vaid" },
};

const jsonLd = {
  "@context": "https://schema.org", "@type": "Person", name: "Puja Vaid",
  url: "https://guide.orangutany.com/authors/puja-vaid",
  worksFor: { "@type": "Organization", name: "Orangutany", url: "https://orangutany.com" },
};

export default function PujaVaidPage() {
  return (
    <article className="mx-auto max-w-3xl px-6 py-8">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <Breadcrumb items={[{ label: "Authors", href: "/authors" }, { label: "Puja Vaid" }]} />
      <h1 className="mt-4 font-[family-name:var(--font-heading)] text-3xl font-bold text-foreground">Puja Vaid</h1>
      <p className="mt-1 text-sm text-muted-foreground">Orangutany · Ontario, Canada</p>
      <div className="mt-6 space-y-4 text-base leading-relaxed text-foreground/85">
        <p>
          Puja has always been drawn to the wild side of life. She has lived in many countries, and wherever she is, she
          heads outdoors: trekking, walking trails and spending as much time in nature as she can.
        </p>
        <p>
          She is the other half of the Orangutany mushroom hunts. When <Link href="/authors/varun-vaid" className="text-primary hover:underline">Varun</Link> goes
          looking for mushrooms, Puja is usually on the trail with him, spotting finds, taking photos and keeping the trip moving.
        </p>
        <p>
          Puja has an MBA and brings that business side to Orangutany. Away from the forest she&apos;s just as happy at the mall,
          and Aritzia is a favourite.
        </p>
      </div>
      <dl className="mt-8 grid gap-3 rounded-xl border border-border p-4 text-sm sm:grid-cols-2">
        <div><dt className="font-medium text-foreground">Education</dt><dd className="text-foreground/70">MBA</dd></div>
        <div><dt className="font-medium text-foreground">Loves</dt><dd className="text-foreground/70">Trekking, the outdoors, mushroom hunts with Varun</dd></div>
      </dl>
      <AuthorArticles author="puja-vaid" heading="Articles by Puja" />
    </article>
  );
}
