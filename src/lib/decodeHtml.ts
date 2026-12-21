/**
 * Decodes HTML entities such as `&quot;`, `&#039;`, `&eacute;` or `&amp;`
 * into plain text. Uses the browser's own parser, so every named and numeric
 * entity is handled, and nothing is ever rendered as HTML.
 */
export function decodeHtml(text: string): string {
  if (typeof DOMParser !== "undefined") {
    const doc = new DOMParser().parseFromString(`<!doctype html><body>${text}`, "text/html");
    return doc.body.textContent ?? text;
  }
  // Fallback for non-browser environments: numeric entities + the common named ones.
  const named: Record<string, string> = { amp: "&", lt: "<", gt: ">", quot: '"', apos: "'", nbsp: "\u00a0" };
  return text
    .replace(/&#(\d+);/g, (_, dec: string) => String.fromCodePoint(Number(dec)))
    .replace(/&#x([0-9a-f]+);/gi, (_, hex: string) => String.fromCodePoint(parseInt(hex, 16)))
    .replace(/&([a-z]+);/gi, (match, name: string) => named[name.toLowerCase()] ?? match);
}
