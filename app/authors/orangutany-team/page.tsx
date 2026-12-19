import type { Metadata } from "next";
import Link from "next/link";
import { Breadcrumb } from "@/components/shared/breadcrumb";
import { AuthorArticles } from "@/components/library/author-articles";

export const metadata: Metadata = {
  title: "Orangutany Team: How the Mushroom Guide Is Written",
  description: "Who writes the Orangutany mushroom guide, where the information comes from, and how species pages and articles are checked.",
  alternates: { canonical: "/authors/orangutany-team" },
};

export default function TeamPage() {
  return (
    <article className="mx-auto max-w-3xl px-6 py-8">
      <Breadcrumb items={[{ label: "Authors", href: "/authors" }, { label: "Orangutany Team" }]} />
      <h1 className="mt-4 font-[family-name:var(--font-heading)] text-3xl font-bold text-foreground">Orangutany Team</h1>
      <div className="mt-6 space-y-4 text-base leading-relaxed text-foreground/85">
        <p>
          Orangutany is a small team led by <Link href="/authors/varun-vaid" className="text-primary hover:underline">Varun Vaid</Link> and{" "}
          <Link href="/authors/puja-vaid" className="text-primary hover:underline">Puja Vaid</Link> in Ontario, Canada. Articles and species pages
          bylined &quot;Orangutany Team&quot; are researched and written in-house, with AI tools helping to draft, and reviewed before publishing.
        </p>
        <p>
          Facts come from published field guides, public health agencies, scientific papers and public observation records such as
          iNaturalist and GBIF, cited on the page where they are used. Every photo carries its photographer and licence.
        </p>
        <p>
          We are not mycologists or doctors. Nothing on this site tells you a wild mushroom is safe to eat. Found a mistake? Email{" "}
          <a href="mailto:support@orangutany.com" className="text-primary hover:underline">support@orangutany.com</a>.
        </p>
      </div>
      <AuthorArticles author="orangutany-team" heading="Articles by the Orangutany Team" />
    </article>
  );
}
