import { describe, expect, it } from "vitest";

import { grammarById } from "@/data/grammar";
import { b2Path } from "@/data/path";
import { readingById } from "@/data/readings";
import { wordIds, wordIdsByTheme } from "@/data/words";
import {
  addXp,
  buildSession,
  currentStreak,
  emptyProgress,
  gradeCard,
  unitProgress,
  xpToday,
} from "@/lib/progress";
import { answerMatches, similarity } from "@/lib/text";

describe("word schedule", () => {
  it("brings a new word back tomorrow after a right answer, then after 3 and 7 days", () => {
    const first = gradeCard(undefined, "good", "2026-12-21");
    expect(first).toEqual({ box: 1, due: "2026-12-22" });
    const second = gradeCard(first, "good", "2026-12-22");
    expect(second).toEqual({ box: 2, due: "2026-12-25" });
    expect(gradeCard(second, "good", "2026-12-25")).toEqual({ box: 3, due: "2027-01-01" });
  });

  it("sends a missed word back to the start, due the same day", () => {
    expect(gradeCard({ box: 4, due: "2026-12-21" }, "again", "2026-12-21")).toEqual({
      box: 0,
      due: "2026-12-21",
    });
  });

  it("puts due words before new ones and leaves future words out", () => {
    const cards = { a: { box: 2, due: "2026-12-20" }, b: { box: 3, due: "2026-12-30" } };
    expect(buildSession(["c", "b", "a", "d"], cards, "2026-12-21", 1)).toEqual(["a", "c"]);
  });
});

describe("streak and daily XP", () => {
  it("grows on consecutive days and counts XP per day", () => {
    const day1 = addXp(emptyProgress, 10, "2026-12-21");
    const again = addXp(day1, 5, "2026-12-21");
    expect(again.streak).toBe(1);
    expect(xpToday(again, "2026-12-21")).toBe(15);
    const day2 = addXp(again, 5, "2026-12-22");
    expect(day2.streak).toBe(2);
    expect(xpToday(day2, "2026-12-22")).toBe(5);
    expect(day2.xp).toBe(20);
  });

  it("lapses after a missed day and restarts at one", () => {
    const day1 = addXp(emptyProgress, 10, "2026-12-21");
    expect(currentStreak(day1, "2026-12-23")).toBe(0);
    expect(addXp(day1, 5, "2026-12-23").streak).toBe(1);
  });
});

describe("answer checking", () => {
  it("accepts a word with or without att/en/ett and ignores case", () => {
    expect(answerMatches("att ansöka", "Ansöka")).toBe(true);
    expect(answerMatches("en lön", "en lön ")).toBe(true);
    expect(answerMatches("en lön", "lon")).toBe(false);
  });

  it("scores dictation by the share of words heard, ignoring punctuation", () => {
    expect(similarity("Hur mår du i dag?", "hur mår du i dag")).toBe(1);
    expect(similarity("Hur mår du i dag?", "hur mår du")).toBeCloseTo(0.6);
  });
});

describe("path steps", () => {
  const unit = { wordIds: ["a", "b", "c", "d"], grammarId: "g", readingId: "r" };

  it("counts words answered right once, a grammar score of 80% and a read text", () => {
    const state = {
      ...emptyProgress,
      cards: { a: { box: 1, due: "2026-12-24" }, b: { box: 3, due: "2026-12-30" }, c: { box: 0, due: "2026-12-23" } },
      grammar: { g: 80 },
      readings: { r: 1 },
    };
    expect(unitProgress(unit, state)).toEqual({
      wordsDone: 2,
      wordsTotal: 4,
      grammarPassed: true,
      readingDone: true,
      percent: 83,
      complete: false,
    });
  });

  it("does not pass grammar below 80% and is complete only when all three parts are done", () => {
    const cards = Object.fromEntries(unit.wordIds.map((id) => [id, { box: 1, due: "2026-12-24" }]));
    const almost = { ...emptyProgress, cards, grammar: { g: 67 }, readings: { r: 3 } };
    expect(unitProgress(unit, almost).complete).toBe(false);
    expect(unitProgress(unit, { ...almost, grammar: { g: 100 } })).toMatchObject({ percent: 100, complete: true });
  });

  it("gives every step of the B1 to B2 path its own words, grammar topic and text", () => {
    for (const step of b2Path) {
      expect(wordIdsByTheme.get(step.theme)?.length).toBe(12);
      expect(grammarById.has(step.grammarId)).toBe(true);
      expect(readingById.has(step.readingId)).toBe(true);
    }
    expect(new Set(wordIds).size).toBe(wordIds.length);
  });
});
