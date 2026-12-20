"use client";

import { useEffect, useState } from "react";

const KEY = "orangutany_consent";
export const COOKIE_CHOICES_EVENT = "orangutany:cookie-choices";
type Gtag = (...args: unknown[]) => void;

// Every zone covering a country in the consent-denied list (EEA, UK, CH), incl. Cyprus
// (Asia/Nicosia, Asia/Famagusta), the Azores, Canaries, Madeira, Faroe, Svalbard and Iceland.
const EXTRA = ["Atlantic/Reykjavik", "Atlantic/Canary", "Atlantic/Madeira", "Atlantic/Azores", "Atlantic/Faroe", "Atlantic/Faeroe", "Asia/Nicosia", "Asia/Famagusta", "Arctic/Longyearbyen"];

/** Opens the cookie choice from anywhere (footer "Cookie choices" link). */
export function openCookieChoices() {
  window.dispatchEvent(new Event(COOKIE_CHOICES_EVENT));
}

/** Drops Google Analytics cookies on this site after a withdrawal. */
function clearAnalyticsCookies() {
  const host = location.hostname;
  const domains = ["", host, "." + host, "." + host.split(".").slice(-2).join(".")];
  for (const c of document.cookie.split(";")) {
    const name = c.split("=")[0].trim();
    if (!/^_ga(_|$)|^_gid$|^_gat/.test(name)) continue;
    for (const d of domains) document.cookie = `${name}=; Max-Age=0; path=/${d ? "; domain=" + d : ""}`;
  }
}

/**
 * Cookie choice (Doof #68 / #75, approved by Varun Dec 20 2026). Shown automatically once to visitors
 * in the EEA/UK/CH; anyone can reopen it from the footer to change or withdraw their choice.
 */
export function ConsentBanner() {
  const [show, setShow] = useState(false);
  const [current, setCurrent] = useState<string | null>(null);
  useEffect(() => {
    const saved = localStorage.getItem(KEY);
    setCurrent(saved);
    const tz = Intl.DateTimeFormat().resolvedOptions().timeZone || "";
    if (!saved && (tz.startsWith("Europe/") || EXTRA.includes(tz))) setShow(true);
    const open = () => { setCurrent(localStorage.getItem(KEY)); setShow(true); };
    window.addEventListener(COOKIE_CHOICES_EVENT, open);
    return () => window.removeEventListener(COOKIE_CHOICES_EVENT, open);
  }, []);
  if (!show) return null;
  const choose = (granted: boolean) => {
    localStorage.setItem(KEY, granted ? "granted" : "denied");
    const g = (globalThis as { gtag?: Gtag }).gtag;
    g?.("consent", "update", { analytics_storage: granted ? "granted" : "denied" });
    if (!granted) clearAnalyticsCookies();
    setCurrent(granted ? "granted" : "denied");
    setShow(false);
  };
  return (
    <div role="dialog" aria-label="Cookie choices" className="fixed inset-x-3 bottom-[calc(0.75rem+env(safe-area-inset-bottom))] z-[60] mx-auto max-w-lg rounded-xl border border-border bg-background/95 p-4 text-sm shadow-xl backdrop-blur sm:inset-x-auto sm:right-4">
      <p className="text-foreground/90">
        Mind if we use a few analytics cookies to see how Orangutany gets used? You can change this any time from &ldquo;Cookie choices&rdquo; at the bottom of every page.
      </p>
      {current && (
        <p className="mt-2 text-xs text-muted-foreground">Your current choice: {current === "granted" ? "analytics cookies allowed" : "analytics cookies off"}.</p>
      )}
      <div className="mt-3 flex justify-end gap-2">
        <button onClick={() => choose(false)} className="min-h-[40px] rounded-full border border-border px-4 font-semibold text-foreground hover:bg-muted/50">No thanks</button>
        <button onClick={() => choose(true)} className="min-h-[40px] rounded-full bg-primary px-4 font-semibold text-primary-foreground hover:bg-primary/90">Sure</button>
      </div>
    </div>
  );
}

/** Footer link that reopens the cookie choice. */
export function CookieChoicesLink({ className }: { className?: string }) {
  return (
    <button type="button" onClick={openCookieChoices} className={className}>
      Cookie choices
    </button>
  );
}
