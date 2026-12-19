import Link from "next/link";
import { articles, guides } from "@/lib/content-index";

/** Lists the published articles and guides bylined to one author. */
export function AuthorArticles({ author, heading }: { author: string; heading: string }) {
  const items = [...articles, ...guides].filter((a) => a.published && (a as { author?: string }).author === author);
  if (!items.length) return null;
  return (
    <section className="mt-10">
      <h2 className="mb-4 font-[family-name:var(--font-heading)] text-lg font-semibold text-foreground">{heading}</h2>
      <ul className="divide-y divide-border rounded-xl border border-border">
        {items.map((a) => (
          <li key={a.slug}>
            <Link href={a.slug} className="block p-3 hover:bg-muted/40">
              <span className="text-sm font-semibold text-foreground">{a.title}</span>
              <span className="mt-0.5 block text-xs text-muted-foreground">{a.summary}</span>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
