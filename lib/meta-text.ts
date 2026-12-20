/** Helpers for page-specific meta descriptions (Google skips templated boilerplate). */

const sentences = (text: string) =>
  text.replace(/\s+/g, " ").trim().match(/[^.!?]+[.!?]+(?=\s|$)/g)?.map((s) => s.trim()) ?? [];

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
