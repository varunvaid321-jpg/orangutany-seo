/** Helpers for page-specific meta descriptions (Google skips templated boilerplate). */

/** Split into sentences without breaking after a genus initial or common abbreviation ("A. phalloides", "e.g.", "approx."). */
export const sentences = (text: string) => {
  const t = text.replace(/\s+/g, " ").trim();
  const out: string[] = [];
  let start = 0;
  const re = /[.!?]+(?=\s|$)/g;
  let m: RegExpExecArray | null;
  while ((m = re.exec(t))) {
    const end = m.index + m[0].length;
    const word = t.slice(start, end).split(" ").pop() ?? "";
    if (/^\(?([A-Z]|e\.g|i\.e|approx|var|ssp|subsp|sp|spp|cf|vs|St|Mt|Dr|etc)\.$/.test(word) && end < t.length) continue;
    out.push(t.slice(start, end).trim());
    start = end;
  }
  if (start < t.length) out.push(t.slice(start).trim());
  return out.filter(Boolean);
};

/**
 * The first informative sentence of a text: skips short lead-ins ("The critical confusion.")
 * and returns "" if no sentence fits within `max` characters.
 */
export function leadSentence(text: string | undefined, max = 120, minLen = 45): string {
  if (!text) return "";
  const all = sentences(text);
  return all.find((s) => s.length >= minLen && s.length <= max) ?? all.find((s) => s.length <= max) ?? "";
}

/** Join parts in order, adding each optional part only if the result stays within `max` characters. */
export function fitDescription(required: string[], optional: string[], max = 160): string {
  let out = required.filter(Boolean).join(" ");
  for (const part of optional) {
    if (part && (out + " " + part).length <= max) out += " " + part;
  }
  return out;
}
