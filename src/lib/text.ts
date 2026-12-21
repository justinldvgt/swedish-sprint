export function normalizeText(value: string): string {
  return value
    .toLowerCase()
    .replace(/[^\p{L}\p{N}\s]/gu, " ")
    .replace(/\s+/g, " ")
    .trim();
}

/** Share of the expected words that appear, in order, in what was typed or said (0 to 1). */
export function similarity(expected: string, actual: string): number {
  const a = normalizeText(expected).split(" ").filter(Boolean);
  const b = normalizeText(actual).split(" ").filter(Boolean);
  if (a.length === 0) return 0;
  let prev = new Array<number>(b.length + 1).fill(0);
  for (const wordA of a) {
    const row = new Array<number>(b.length + 1).fill(0);
    for (let j = 1; j <= b.length; j++) {
      row[j] =
        wordA === b[j - 1] ? (prev[j - 1] ?? 0) + 1 : Math.max(prev[j] ?? 0, row[j - 1] ?? 0);
    }
    prev = row;
  }
  return (prev[b.length] ?? 0) / a.length;
}

function stripParticle(value: string): string {
  return normalizeText(value).replace(/^(att|en|ett) /, "");
}

/** A typed Swedish word counts with or without its "att", "en" or "ett". */
export function answerMatches(expected: string, typed: string): boolean {
  const t = stripParticle(typed);
  return t.length > 0 && t === stripParticle(expected);
}

function hash(value: string): number {
  let h = 2166136261;
  for (let i = 0; i < value.length; i++) {
    h ^= value.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

/** Same order every time for the same seed, so a page renders identically twice. */
export function seededShuffle<T>(items: readonly T[], seed: string): T[] {
  let s = hash(seed);
  const next = () => {
    s = (s + 0x6d2b79f5) | 0;
    let t = Math.imul(s ^ (s >>> 15), 1 | s);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
  const out = [...items];
  for (let i = out.length - 1; i > 0; i--) {
    const j = Math.floor(next() * (i + 1));
    const a = out[i] as T;
    out[i] = out[j] as T;
    out[j] = a;
  }
  return out;
}
