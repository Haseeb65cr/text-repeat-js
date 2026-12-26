/**
 * Repeat text with a separator and optional numbering.
 *
 * @param {string} text
 * @param {number} count                    whole number, 0 or more
 * @param {object} [options]
 * @param {string} [options.separator="\n"] placed between copies only
 * @param {boolean} [options.numbered=false] put "1. ", "2. " ... before each copy
 * @param {number} [options.start=1]        first number when numbered
 * @param {number} [options.pad=0]          minimum digits, e.g. 3 gives 001
 * @param {number} [options.maxLength=10000000] refuse to build anything longer
 * @returns {string}
 */
export function repeatText(text, count, options = {}) {
  const { separator = "\n", numbered = false, start = 1, pad = 0, maxLength = 10_000_000 } = options;
  if (!Number.isInteger(count) || count < 0) throw new RangeError("count must be a whole number, 0 or more");
  if (count === 0) return "";

  const label = (i) => (numbered ? `${String(start + i).padStart(pad, "0")}. ` : "");
  // Longest possible label, so the check runs before any memory is used.
  const labelMax = Math.max(label(0).length, label(count - 1).length);
  const estimate = (text.length + labelMax) * count + separator.length * (count - 1);
  if (estimate > maxLength) throw new RangeError(`result could be ${estimate} characters, limit is ${maxLength}`);

  if (!numbered) return (text + separator).repeat(count - 1) + text;
  return Array.from({ length: count }, (_, i) => label(i) + text).join(separator);
}

/** Count the characters a person sees, so a family emoji counts as 1. */
export function countVisible(text, locale = "en") {
  let n = 0;
  for (const _ of new Intl.Segmenter(locale, { granularity: "grapheme" }).segment(text)) n++;
  return n;
}
