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

  /** Classes and aria-current for one link: a 44px cell in the phone grid, plain text in the desktop row. */
  function navLink(href: string, show = "flex") {
    let active = pathname === href || pathname.startsWith(href + "/");
    // If this is the /articles hub link, don't highlight when a sub-article nav link is active
    if (href === "/articles" && articleSubLinks.some((sub) => pathname === sub || pathname.startsWith(sub + "/"))) {
      active = false;
    }
    return {
      href,
      "aria-current": active ? (pathname === href ? ("page" as const) : ("true" as const)) : undefined,
      className: `${show} h-11 items-center justify-center text-sm transition whitespace-nowrap shrink-0 sm:h-9 ${active ? "text-foreground font-semibold underline decoration-primary decoration-2 underline-offset-4" : "text-muted-foreground hover:text-foreground"}`,
    };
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
      {/* Row 2: Identify + nav links. Phones: two rows of three. */}
      <div className="mx-auto max-w-5xl border-t border-border/30">
        <nav aria-label="Guide" className="grid grid-cols-3 items-center py-1 sm:flex sm:gap-x-4">
          <a
            href="https://orangutany.com"
            className="group flex h-11 items-center justify-center whitespace-nowrap shrink-0 sm:h-9"
          >
            <span className="rounded-full bg-primary px-2.5 py-1.5 text-sm font-medium text-background transition group-hover:bg-primary/90 sm:px-4">
              Scan Photo
            </span>
          </a>
          <Link {...navLink("/news")}>
            News
          </Link>
          <Link {...navLink("/mushrooms")}>
            Species
          </Link>
          <Link {...navLink("/articles")}>
            Articles
          </Link>
          <Link {...navLink("/articles/cooking-wild-mushrooms")}>
            Recipes
          </Link>
          <Link {...navLink("/compare")}>
            Compare
          </Link>
          <Link {...navLink("/guides", "hidden sm:flex")}>
            Guides
          </Link>
          <Link {...navLink("/articles/most-dangerous-mushrooms", "hidden md:flex")}>
            Most Dangerous
          </Link>
          <Link {...navLink("/articles/best-edible-mushrooms", "hidden md:flex")}>
            Best Edible
          </Link>
        </nav>
      </div>
    </header>
  );
}
