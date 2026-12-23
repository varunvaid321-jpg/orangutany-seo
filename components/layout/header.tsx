"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

export function Header() {
  const pathname = usePathname();

  // Sub-article links that should NOT trigger the parent "Articles" highlight
  const articleSubLinks = [
    "/articles/most-dangerous-mushrooms",
    "/articles/best-edible-mushrooms",
    "/articles/cooking-wild-mushrooms",
  ];

  function navClass(href: string) {
    let active = pathname === href || pathname.startsWith(href + "/");
    // If this is the /articles hub link, don't highlight when a sub-article nav link is active
    if (href === "/articles" && articleSubLinks.some((sub) => pathname === sub || pathname.startsWith(sub + "/"))) {
      active = false;
    }
    return `py-2 text-xs sm:text-sm transition whitespace-nowrap shrink-0 ${active ? "text-foreground font-semibold" : "text-muted-foreground hover:text-foreground"}`;
  }

  return (
    <header className="border-b border-border/50 px-4 sm:px-6">
      {/* Row 1: logo + back to app */}
      <div className="mx-auto flex max-w-5xl items-center justify-between py-3">
        <Link href="/" className="font-[family-name:var(--font-heading)] text-lg sm:text-2xl font-bold text-foreground whitespace-nowrap">
          Orangutany <span className="text-primary">Mushroom ID</span>{" "}<span className="align-middle text-xs sm:text-sm font-medium text-muted-foreground">Guide</span>
        </Link>
        <a
          href="https://orangutany.com"
          className="hidden sm:inline text-xs sm:text-sm text-muted-foreground hover:text-foreground transition whitespace-nowrap shrink-0"
        >
          Go to Orangutany Mushroom ID &rarr;
        </a>
      </div>
      {/* Row 2: Identify + nav links */}
      <div className="mx-auto max-w-5xl border-t border-border/30">
        <nav className="flex flex-wrap items-center gap-x-2.5 sm:gap-x-4 py-1">
          <a
            href="https://orangutany.com"
            className="rounded-full bg-primary px-2.5 py-1 text-xs sm:px-4 sm:py-1.5 sm:text-sm font-medium text-background transition hover:bg-primary/90 whitespace-nowrap shrink-0"
          >
            Scan Photo
          </a>
          <Link href="/news" className={navClass("/news")}>
            News
          </Link>
          <Link href="/mushrooms" className={navClass("/mushrooms")}>
            Species
          </Link>
          <Link href="/articles" className={navClass("/articles")}>
            Articles
          </Link>
          <Link href="/articles/cooking-wild-mushrooms" className={navClass("/articles/cooking-wild-mushrooms")}>
            Recipes
          </Link>
          <Link href="/compare" className={navClass("/compare")}>
            Compare
          </Link>
          <Link href="/guides" className={`hidden sm:block ${navClass("/guides")}`}>
            Guides
          </Link>
          <Link href="/articles/most-dangerous-mushrooms" className={`hidden md:block ${navClass("/articles/most-dangerous-mushrooms")}`}>
            Most Dangerous
          </Link>
          <Link href="/articles/best-edible-mushrooms" className={`hidden md:block ${navClass("/articles/best-edible-mushrooms")}`}>
            Best Edible
          </Link>
        </nav>
      </div>
    </header>
  );
}
