import type { ReactElement } from "react";

type ClaimLink = { text: string; url: string };

/** Throws at build time when a source link no longer matches the text it supports. */
export function assertClaimLinks(slug: string, description: string, links: ClaimLink[] = []) {
  for (const l of links) {
    const count = description.split(l.text).length - 1;
    if (count !== 1) throw new Error(`${slug}: claim link text "${l.text}" found ${count} times, expected once`);
  }
}

/** Plain text with each claim phrase turned into a link to its source. */
export function LinkedText({ text, links = [] }: { text: string; links?: ClaimLink[] }) {
  let parts: (string | ReactElement)[] = [text];
  for (const l of links) {
    parts = parts.flatMap((part) => {
      if (typeof part !== "string" || !part.includes(l.text)) return [part];
      const [before, after] = part.split(l.text);
      return [
        before,
        <a key={l.text} href={l.url} target="_blank" rel="noopener noreferrer" className="text-primary underline">{l.text}</a>,
        after,
      ];
    });
  }
  return <>{parts}</>;
}
