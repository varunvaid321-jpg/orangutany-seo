"use client";
// Tells orangutany.com which guide sections get read and which links send people to the app.
// First-party, no cookies, no personal data: just the section, path, link target and, on the first page of a
// visit, the name of the site that sent the reader (such as "google.com", never the full address).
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

// null = came from our own site, or not worth reporting. Same rules as lib/came-from.ts in the app.
export function siteName(referrer: string, search: string): string | null {
  const tag = new URLSearchParams(search).get("utm_source");
  if (tag && /^[a-z0-9._-]{1,40}$/i.test(tag)) return tag.toLowerCase();
  if (!referrer) return "direct";
  try {
    const host = new URL(referrer).hostname.toLowerCase();
    return !host || host === "orangutany.com" || host.endsWith(".orangutany.com") ? null : host.slice(0, 80);
  } catch {
    return null;
  }
}

let reported = false;
function cameFrom(): string | null {
  if (reported) return null;
  reported = true;
  return siteName(document.referrer, window.location.search);
}

export function GuideTracker() {
  const pathname = usePathname();
  useEffect(() => {
    if (typeof window === "undefined" || window.location.hostname !== "guide.orangutany.com") return;
    const ref = cameFrom();
    send("guide_view", { section: sectionOf(pathname || "/"), page: (pathname || "/").slice(0, 120), ...(ref ? { ref } : {}) });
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
