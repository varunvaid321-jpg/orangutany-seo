import Link from "next/link";
import { Breadcrumb } from "@/components/shared/breadcrumb";
import { AuthorArticles } from "@/components/library/author-articles";

/** Author page for a guide writer: topic focus and articles, no invented credentials. */
export function PenNamePage({ slug, name, focus }: { slug: string; name: string; focus: string }) {
  return (
    <article className="mx-auto max-w-3xl px-6 py-8">
      <Breadcrumb items={[{ label: "Authors", href: "/authors" }, { label: name }]} />
      <h1 className="mt-4 font-[family-name:var(--font-heading)] text-3xl font-bold text-foreground">{name}</h1>
      <p className="mt-1 text-sm text-muted-foreground">Orangutany</p>
      <div className="mt-6 space-y-4 text-base leading-relaxed text-foreground/85">
        <p>
          {name} writes about {focus} for <Link href="/authors/orangutany-team" className="text-primary hover:underline">Orangutany</Link>.
          Articles are researched from the sources cited on each page and reviewed before publishing.
        </p>
        <p>Nothing on this site tells you a wild mushroom is safe to eat.</p>
      </div>
      <AuthorArticles author={slug} heading={`Articles by ${name}`} />
    </article>
  );
}
