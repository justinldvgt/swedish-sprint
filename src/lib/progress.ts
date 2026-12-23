export type CardState = { box: number; due: string };

export type ProgressState = {
  xp: number;
  streak: number;
  lastActiveDay: string | null;
  todayXp: number;
  cards: Record<string, CardState>;
  grammar: Record<string, number>;
  readings: Record<string, number>;
  listened: number;
  spoken: number;
};

export type Grade = "again" | "good";

/** XP to earn per day to keep the streak feeling earned. */
export const DAILY_GOAL = 50;
/** Days until a word comes back, by box. A word in box 3 or higher counts as learned. */
export const INTERVALS = [0, 1, 3, 7, 14, 30] as const;
export const LEARNED_BOX = 3;
/** Best quiz score, in percent, that passes a grammar topic. */
export const GRAMMAR_PASS = 80;

export const emptyProgress: ProgressState = {
  xp: 0,
  streak: 0,
  lastActiveDay: null,
  todayXp: 0,
  cards: {},
  grammar: {},
  readings: {},
  listened: 0,
  spoken: 0,
};

export function dayKey(date: Date): string {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, "0");
  const d = String(date.getDate()).padStart(2, "0");
  return `${y}-${m}-${d}`;
}

export function addDays(day: string, amount: number): string {
  const [y = 1970, m = 1, d = 1] = day.split("-").map(Number);
  return dayKey(new Date(y, m - 1, d + amount));
}

export function gradeCard(card: CardState | undefined, grade: Grade, today: string): CardState {
  if (grade === "again") return { box: 0, due: today };
  const box = Math.min(INTERVALS.length - 1, (card?.box ?? 0) + 1);
  return { box, due: addDays(today, INTERVALS[box] ?? 1) };
}

export function isDue(card: CardState, today: string): boolean {
  return card.due <= today;
}

/** Words to practise now: everything due (oldest first), then a few new ones. */
export function buildSession(
  wordIds: string[],
  cards: Record<string, CardState>,
  today: string,
  maxNew = 8,
  maxDue = 20,
): string[] {
  const due = wordIds
    .filter((id) => {
      const card = cards[id];
      return card !== undefined && isDue(card, today);
    })
    .sort((a, b) => (cards[a]?.due ?? "").localeCompare(cards[b]?.due ?? ""))
    .slice(0, maxDue);
  const fresh = wordIds.filter((id) => cards[id] === undefined).slice(0, maxNew);
  return [...due, ...fresh];
}

/** The streak as it stands today: it lapses when a full day was missed. */
export function currentStreak(state: ProgressState, today: string): number {
  if (state.lastActiveDay === today || state.lastActiveDay === addDays(today, -1)) {
    return state.streak;
  }
  return 0;
}

export function xpToday(state: ProgressState, today: string): number {
  return state.lastActiveDay === today ? state.todayXp : 0;
}

export function addXp(state: ProgressState, amount: number, today: string): ProgressState {
  if (amount <= 0) return state;
  const sameDay = state.lastActiveDay === today;
  return {
    ...state,
    xp: state.xp + amount,
    todayXp: (sameDay ? state.todayXp : 0) + amount,
    streak: sameDay ? state.streak : currentStreak(state, today) + 1,
    lastActiveDay: today,
  };
}

export type UnitContent = { wordIds: string[]; grammarId: string; readingId: string };

export type UnitProgress = {
  wordsDone: number;
  wordsTotal: number;
  grammarPassed: boolean;
  readingDone: boolean;
  percent: number;
  complete: boolean;
};

/**
 * How far a path step is: its words count once answered right, its grammar topic once passed,
 * its text once read. The three parts weigh the same.
 */
export function unitProgress(unit: UnitContent, state: ProgressState): UnitProgress {
  const wordsTotal = unit.wordIds.length;
  const wordsDone = unit.wordIds.filter((id) => (state.cards[id]?.box ?? 0) >= 1).length;
  const grammarPassed = (state.grammar[unit.grammarId] ?? 0) >= GRAMMAR_PASS;
  const readingDone = state.readings[unit.readingId] !== undefined;
  const wordShare = wordsTotal === 0 ? 1 : wordsDone / wordsTotal;
  const complete = wordsDone === wordsTotal && grammarPassed && readingDone;
  const percent = complete
    ? 100
    : Math.min(99, Math.round(((wordShare + Number(grammarPassed) + Number(readingDone)) / 3) * 100));
  return { wordsDone, wordsTotal, grammarPassed, readingDone, percent, complete };
}

function numberRecord(value: unknown): Record<string, number> {
  const out: Record<string, number> = {};
  if (value && typeof value === "object") {
    for (const [key, v] of Object.entries(value)) if (typeof v === "number") out[key] = v;
  }
  return out;
}

/** Turns whatever is stored into a complete progress record. */
export function normalizeState(raw: unknown): ProgressState {
  if (!raw || typeof raw !== "object") return emptyProgress;
  const r = raw as Record<string, unknown>;
  const num = (key: string) => (typeof r[key] === "number" ? (r[key] as number) : 0);
  const cards: Record<string, CardState> = {};
  const rawCards = r["cards"];
  if (rawCards && typeof rawCards === "object") {
    for (const [id, c] of Object.entries(rawCards)) {
      const card = c as Partial<CardState> | null;
      if (card && typeof card.box === "number" && typeof card.due === "string") {
        cards[id] = { box: card.box, due: card.due };
      }
    }
  }
  return {
    xp: num("xp"),
    streak: num("streak"),
    lastActiveDay: typeof r["lastActiveDay"] === "string" ? r["lastActiveDay"] : null,
    todayXp: num("todayXp"),
    cards,
    grammar: numberRecord(r["grammar"]),
    readings: numberRecord(r["readings"]),
    listened: num("listened"),
    spoken: num("spoken"),
  };
}
