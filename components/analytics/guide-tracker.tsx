"use client";
// Tells orangutany.com which guide sections get read and which links send people to the app.
// First-party, no cookies, no personal data: just the section, path and link target.
import { useEffect } from "react";
import { usePathname } from "next/navigation";

const ENDPOINT = "https://orangutany.com/api/track";

function send(event: string, metadata: Record<string, string>) {
  try {
    fetch(ENDPOINT, {
      method: "POST",
      mode: "cors",
      credentials: "omit",
      keepalive: true,
      headers: { "Content-Type": "text/plain" },
      body: JSON.stringify({ event, metadata }),
    }).catch(() => {});
  } catch {
    /* never break the page for analytics */
  }
}

export function sectionOf(path: string): string {
  const first = path.split("/").filter(Boolean)[0] || "home";
  return ["home", "mushrooms", "compare", "articles", "library", "authors", "identify"].includes(first) ? first : "other";
}

export function GuideTracker() {
  const pathname = usePathname();
  useEffect(() => {
    if (typeof window === "undefined" || window.location.hostname !== "guide.orangutany.com") return;
    send("guide_view", { section: sectionOf(pathname || "/"), page: (pathname || "/").slice(0, 120) });
  }, [pathname]);
  useEffect(() => {
    if (typeof window === "undefined" || window.location.hostname !== "guide.orangutany.com") return;
    const onClick = (e: MouseEvent) => {
      const a = (e.target as Element | null)?.closest?.("a[href]") as HTMLAnchorElement | null;
      if (!a) return;
      let u: URL;
      try { u = new URL(a.href); } catch { return; }
      if (u.hostname !== "orangutany.com" && u.hostname !== "www.orangutany.com") return;
      const target = u.pathname.startsWith("/upgrade") ? "upgrade" : u.pathname === "/" || u.hash === "#scan" ? "scan" : "other";
      send("guide_click", { target, from: sectionOf(window.location.pathname), page: window.location.pathname.slice(0, 120) });
    };
    document.addEventListener("click", onClick, true);
    return () => document.removeEventListener("click", onClick, true);
  }, []);
  return null;
}
