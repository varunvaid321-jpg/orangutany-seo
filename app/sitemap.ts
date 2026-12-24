import { regions } from "@/lib/regions";
import { MONTHS } from "@/lib/months";
import { generaWith, genusSlug } from "@/lib/genera";
import type { MetadataRoute } from "next";
import { allSpecies } from "@/data/species";
import { articles, guides, authors } from "@/lib/content-index";
import { ACTIVE_RECIPES } from "@/data/recipes";
import { lastModFor } from "@/lib/lastmod";
import { allComparisons } from "@/lib/comparisons";

export const dynamic = "force-static";

const BASE = "https://guide.orangutany.com";

// Real last-modified dates derived from git history per content file —
// never the build timestamp. Google treats perpetually-"fresh" lastmod
// values that don't match content changes as noise and may ignore them.
export default function sitemap(): MetadataRoute.Sitemap {
  const species = allSpecies.map((s) => ({
    url: `${BASE}/mushrooms/${s.slug}`,
    lastModified: lastModFor(`data/species/${s.slug}.ts`),
    changeFrequency: "monthly" as const,
    priority: 0.8,
  }));

  const articleEntries = articles.map((a) => ({
    url: `${BASE}${a.slug}`,
    lastModified: lastModFor(`app${a.slug}/page.tsx`),
    changeFrequency: "monthly" as const,
    priority: 0.7,
  }));

  const guideEntries = guides.map((g) => ({
    url: `${BASE}${g.slug}`,
    lastModified: lastModFor(`app${g.slug}/page.tsx`),
    changeFrequency: "monthly" as const,
    priority: 0.7,
  }));

  const authorEntries = authors.map((a) => ({
    url: `${BASE}${a.slug}`,
    lastModified: lastModFor(`app${a.slug}/page.tsx`),
    changeFrequency: "monthly" as const,
    priority: 0.5,
  }));

  const staticPage = (path: string, changeFrequency: "weekly" | "monthly", priority: number) => ({
    url: `${BASE}${path}`,
    lastModified: lastModFor(`app${path || "/"}/page.tsx`.replace("//", "/")),
    changeFrequency,
    priority,
  });

  return [
    { url: BASE, lastModified: lastModFor("app/page.tsx"), changeFrequency: "weekly" as const, priority: 1.0 },
    staticPage("/mushrooms", "weekly", 0.9),
    staticPage("/articles", "weekly", 0.9),
    staticPage("/news", "weekly", 0.8),
    staticPage("/news/santa-cruz-fungus-fair", "weekly", 0.8),
    staticPage("/news/toronto-winter-fungi", "weekly", 0.8),
    staticPage("/news/pasadena-death-cap-warning", "weekly", 0.8),
    staticPage("/guides", "weekly", 0.9),
    staticPage("/authors", "monthly", 0.6),
    staticPage("/identify-a-mushroom", "monthly", 0.9),
    staticPage("/about", "monthly", 0.6),
    staticPage("/attribution", "monthly", 0.4),
    staticPage("/newsletter", "monthly", 0.5),
    staticPage("/resources", "monthly", 0.6),
    staticPage("/privacy", "monthly", 0.3),
    staticPage("/compare", "weekly", 0.8),
    staticPage("/ontario", "monthly", 0.7),
    { url: `${BASE}/ontario/toronto-gta`, lastModified: lastModFor("app/ontario/toronto-gta/page.tsx"), changeFrequency: "monthly" as const, priority: 0.7 },
    staticPage("/season", "monthly", 0.7),
    staticPage("/regions", "monthly", 0.7),
    ...regions.filter((r) => r.slug !== "ontario").map((r) => ({ url: `${BASE}/regions/${r.slug}`, lastModified: lastModFor("data/local/regions.json"), changeFrequency: "monthly" as const, priority: 0.7 })),
    ...MONTHS.map((m) => ({ url: `${BASE}/season/${m}`, lastModified: lastModFor("app/season/[month]/page.tsx"), changeFrequency: "monthly" as const, priority: 0.7 })),
    { url: `${BASE}/mushrooms/genus`, lastModified: lastModFor("app/mushrooms/genus/page.tsx"), changeFrequency: "monthly" as const, priority: 0.6 },
    ...generaWith(3).map((g) => ({ url: `${BASE}/mushrooms/genus/${genusSlug(g.genus)}`, lastModified: lastModFor("app/mushrooms/genus/[genus]/page.tsx"), changeFrequency: "monthly" as const, priority: 0.7 })),
    ...allComparisons().map((p) => ({
      url: `${BASE}/compare/${p.slug}`,
      // A comparison's content comes from both species files — use the newer.
      lastModified: new Date(
        Math.max(
          lastModFor(`data/species/${p.a.slug}.ts`).getTime(),
          lastModFor(`data/species/${p.b.slug}.ts`).getTime(),
        ),
      ),
      changeFrequency: "monthly" as const,
      priority: 0.7,
    })),
    ...species,
    ...articleEntries,
    ...ACTIVE_RECIPES.map((r) => ({
      url: `${BASE}/articles/cooking-wild-mushrooms/${r.slug}`,
      lastModified: lastModFor("data/recipes.ts"),
      changeFrequency: "monthly" as const,
      priority: 0.6,
    })),
    ...guideEntries,
    ...authorEntries,
  ];
}
