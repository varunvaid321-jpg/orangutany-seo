"use client";
// Tells orangutany.com which guide sections get read and which links send people to the app.
// First-party, no cookies, no personal data: just the section, path, link target and, on the first page of a
// visit, one word from a fixed list for the kind of site that sent the reader (such as "google" or "other").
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

// Same list as lib/came-from.ts in the app. Which kind of site sent this visitor: one short code from a fixed list. The other site's address, its page and any
// tag in our own address are never sent.
const SITES: [string, RegExp][] = [
  ["ai", /(^|\.)(chatgpt\.com|openai\.com|perplexity\.ai|claude\.ai|gemini\.google\.com|copilot\.microsoft\.com)$/],
  ["google", /(^|\.)google\.(com?\.)?[a-z]{2,3}$|^com\.google\.android\.googlequicksearchbox$/], ["bing", /(^|\.)bing\.com$/], ["duckduckgo", /(^|\.)duckduckgo\.com$/],
  ["yahoo", /(^|\.)yahoo\.(com?\.)?[a-z]{2,3}$/], ["search", /(^|\.)(ecosia\.org|baidu\.com|yandex\.[a-z]{2,3}|search\.brave\.com|startpage\.com)$/],
  ["facebook", /(^|\.)(facebook\.com|instagram\.com|fb\.com|threads\.(net|com))$/], ["reddit", /(^|\.)reddit\.com$|^com\.reddit\.frontpage$/], ["pinterest", /(^|\.)pinterest\.(com?\.)?[a-z]{2,3}$/],
  ["quora", /(^|\.)quora\.com$/], ["youtube", /(^|\.)youtube\.com$/], ["x", /^(t\.co|(www\.)?(x|twitter)\.com)$/],
];

// null = came from our own site.
export function siteName(referrer: string): string | null {
  if (!referrer) return "direct";
  try {
    const host = new URL(referrer).hostname.toLowerCase();
    if (!host || host === "orangutany.com" || host.endsWith(".orangutany.com")) return null;
    return SITES.find(([, re]) => re.test(host))?.[0] ?? "other";
  } catch {
    return null;
  }
}

let reported = false;
function cameFrom(): string | null {
  if (reported) return null;
  reported = true;
  return siteName(document.referrer);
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
