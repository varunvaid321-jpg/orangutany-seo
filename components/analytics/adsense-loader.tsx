"use client";

import { useEffect } from "react";

const SRC = "https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-5592460485592025";

/**
 * Starts AdSense once React has taken over the page. AdSense puts its own <script> in front of ours in <head>;
 * doing that earlier made React report that the page did not match the server version (Doof DOOF-2005, Dec 24 2026).
 * The consent defaults are set before this, by the inline script in app/layout.tsx.
 * Skipped inside the Orangutany iOS/Android apps: AdSense is not allowed in app web views.
 */
export function AdsenseLoader() {
  useEffect(() => {
    if (/OrangutanyApp\//.test(navigator.userAgent)) return;
    if (document.querySelector('script[src*="adsbygoogle.js"]')) return;
    const s = document.createElement("script");
    s.async = true;
    s.src = SRC;
    s.crossOrigin = "anonymous";
    document.head.appendChild(s);
  }, []);
  return null;
}
