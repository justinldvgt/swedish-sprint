import { describe, expect, it } from "vitest";

import { addXp, buildSession, currentStreak, emptyProgress, gradeCard, xpToday } from "@/lib/progress";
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
