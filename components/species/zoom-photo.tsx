"use client";

import { useRef } from "react";

/** A photo shown whole. Tap it to see it as large as the screen allows; pinch still works there. */
export function ZoomPhoto({ src, width, height, alt, name, eager = false, className = "sm:aspect-[4/3]" }: { src: string; width?: number; height?: number; alt: string; name: string; eager?: boolean; className?: string }) {
  const dialog = useRef<HTMLDialogElement>(null);
  return (
    <>
      <button
        type="button"
        aria-label={`See the ${name} photo larger`}
        onClick={() => dialog.current?.showModal()}
        className="block w-full cursor-zoom-in focus-visible:outline-3 focus-visible:-outline-offset-3 focus-visible:outline-primary"
      >
        <img src={src} width={width} height={height} alt={alt} loading={eager ? "eager" : "lazy"} className={`aspect-square w-full bg-black/40 object-contain ${className}`} />
      </button>
      {/* The browser's own dialog: Escape closes it and the focus goes back to the photo */}
      <dialog
        ref={dialog}
        aria-label={`${name} photo`}
        onClick={() => dialog.current?.close()}
        className="m-0 h-dvh max-h-none w-screen max-w-none overscroll-contain bg-black p-0"
      >
        <img src={src} width={width} height={height} alt={alt} loading="lazy" className="h-full w-full object-contain" />
        <button
          type="button"
          autoFocus
          className="fixed right-[calc(0.75rem+env(safe-area-inset-right))] top-[calc(0.75rem+env(safe-area-inset-top))] min-h-12 rounded-full bg-primary px-5 text-base font-semibold text-primary-foreground focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-white"
        >
          Close
        </button>
      </dialog>
    </>
  );
}
