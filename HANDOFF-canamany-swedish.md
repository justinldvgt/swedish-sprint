# Handoff: bring Swedish (Lagom) into Canamany

Written 29 December 2026. For: Justin, and the Claude Code session that does the work in `language-learning-app`.
Checked against Canamany commit `ce6454b` and Lagom commit `91e8320`.

## 1. Summary

- **Goal:** Swedish becomes a third course in Canamany, next to German and English. After that, Lagom (the Lovable app, repo `swedish-sprint`) is no longer needed.
- **Lovable:** Canamany already runs without it (GitHub Pages and its own free Supabase project). Only content moves over, no Lagom app code. No database change is needed.
- **Words:** all 167 Lagom words are in this file, already converted to a Canamany-style format (section 9).
- **The main work is code, not words.** Canamany assumes exactly two courses in many places. If Swedish is only added to the course list, Swedish answers are saved into the **German** progress, without any error. The patch in this file fixes that part.
- **Level:** Lagom's words are B1 (95) and B2 (72). There is no A1 or A2 Swedish yet, so the course is not for beginners.

### What is tested and what is not

| Item | Status |
|---|---|
| 167 words converted, each Lagom word maps to exactly one new word | Tested |
| Foundation patch: progress, daily plan and XP kept apart per course | Tested: 212 existing tests and 3 new ones pass |
| Import of Lagom progress into a Canamany backup | Tested with made-up progress for all 167 words, not with a real export |
| Screens, answer checking and speech for Swedish | Not built, described in sections 4 to 6 |
| Definite and plural forms, "conjunction" labels, 4 synonyms | Written by AI, not in Lagom. Needs a check by a Swedish speaker |

## 2. Start here

1. Copy this file into the Canamany folder and switch to `develop`.
2. Create all files from it. The command never overwrites an existing file:

```bash
node -e 'const fs=require("fs"),p=require("path");const s=fs.readFileSync("HANDOFF-canamany-swedish.md","utf8");for(const m of s.matchAll(/<!-- file: (\S+) -->\n```\w+\n([\s\S]*?)\n```/g)){if(fs.existsSync(m[1])){console.log("exists, skipped:",m[1]);continue}fs.mkdirSync(p.dirname(m[1]),{recursive:true});fs.writeFileSync(m[1],m[2]+"\n");console.log("created:",m[1])}'
```

3. Apply the patch, then delete the patch file:

```bash
git apply swedish-foundation.patch && rm swedish-foundation.patch
```

4. Check:

```bash
npm test && node scripts/check-content-sv.ts && npm run check-content
```

`npm run build` will **not** pass yet. TypeScript then lists 42 places in 11 files that don't know Swedish. That is expected; section 4 deals with them. Keep this off `main` until it builds.

### Prompt for the new session

```text
Read HANDOFF-canamany-swedish.md completely, then PLAN.md and README.md ("Project instructions").
Add Swedish as a third course, phase by phase as in section 7. Work on develop only.
After each phase: run the tests, npm run build and the content checks, show me what to try, update PLAN.md, then stop and wait for "continue".
German and English progress must never change. Ask me the questions in section 3 first.
```

## 3. Decisions

Already made, change them if you disagree:

- **A third course, not a second app.** XP, level, streak and daily goal are shared; words, mistakes, history and plan are per course. This is how German and English work today.
- **Swedish words get their own files** in `src/content/sv/`. The 1,069 German–English words stay as they are.
- **Swedish is hidden until it works.** The patch leaves `"sv"` out of `ALL_COURSES`, so it doesn't appear in the course switch.
- **American spelling** in the English meanings, as in the rest of Canamany (*neighbors*, *cozy*).
- **No paid AI**, as in Canamany's rules. Lagom doesn't use AI either.

Open questions for Justin:

1. **Meanings in English only, or also in German?** Lagom only has English, and this plan assumes that. German meanings would need 167 new translations and one extra field.
2. **Is B1–B2 only fine for now?** Otherwise A1/A2 Swedish words are needed before beginners can use the course.
3. **Should your own Lagom progress move over?** If yes, export it before closing Lovable (section 8).

## 4. Where Canamany assumes two courses

### Fixed by the patch

| File | Problem |
|---|---|
| `src/core/course.ts` | `getCourse()` returned `"de"` for anything but `"en"`. `otherLanguage()` only knew two languages |
| `src/core/storage.ts` | Only English had its own key prefix, so Swedish would write to the German keys. Now `lla:sv:…` |
| `src/core/activity.ts` | The Swedish daily plan would be saved as the German one |
| `src/core/xp.ts` | No bonus XP for the Swedish plan |

### Still to do, and TypeScript does NOT report these

They have the form `course === "en" ? … : …` or ignore the course, so Swedish silently gets the wrong language.

| File | What happens for Swedish | Do this |
|---|---|---|
| `core/content/loader.ts` | All functions return the German–English words | Also load `content/sv/*.json`; return the words of the current course |
| `core/settings.ts` | Levels are only A1 and A2, so `getWords()` finds **no** Swedish words | Levels per course: `sv` → B1, B2 |
| `core/words.ts` | Shows and checks the **English** word | Add a Swedish branch to every helper |
| `core/difficulty.ts`, `core/levelFit.ts` | Mixes A1 and A2 only | Use the course's lower and higher level |
| `core/placement.ts`, `app/PlacementPage.tsx` | Tests A1 and A2 only | Hide the level test for Swedish at first |
| `core/dailyPlan.ts` | Can ask for Tutor chat or Describe the picture. If those are hidden, the plan can **never** be finished | Own Swedish list with available modules only |
| `core/grammar.ts` | Shows German grammar notes | Return no notes, later Swedish ones |
| `core/wordOfDay.ts` | Shows a German word | Pick by date from the Swedish words |
| `modules/types.ts` (`forCourse`) | Shows the German descriptions | Add `inSwedishCourse`, or texts per course |
| `courseTopics.ts`, `courseTexts.ts`, `courseSentences.ts`, `courseScenarios.ts`, `tutor/glossary.ts`, `GuidebookPage.tsx` | Return the German lessons | Add Swedish content or hide the module |
| `core/listening.ts` | Praise in English; only removes *der/die/das/to* before scoring | Swedish praise; also remove *en/ett/att* |
| `core/profile.ts`, `app/GuidePage.tsx`, `app/HomePage.tsx`, `app/RewardToast.tsx`, `ProgressPage.tsx` | German greeting, "A1–A2", German or English badges | Add Swedish texts |
| `TypeRound.tsx`, `DictationRound.tsx`, `ExerciseViews.tsx` | No buttons for special letters | Show å, ä, ö |
| `MultipleChoicePage.tsx`, `McRound.tsx`, `MixedSession.tsx`, `exercises/plan.ts` | Directions are fixed as `"de-en"` and `"en-de"` | Use "learned → meaning" and "meaning → learned" |
| `core/ownWords.ts`, `core/onDeviceAI.ts` | German and English only | Hide My exercises and AI for Swedish at first |
| `core/ui/CourseSwitch.tsx`, `app/CourseChoice.tsx` | Laid out for two buttons; suggestion only German or English | Room for three |

Modules without a `courses` field appear in every course. Give each one an explicit list before Swedish becomes visible.

## 5. Word format

One file per topic in `src/content/sv/`. Lagom's 14 themes stay 14 topics, because the B1 → B2 path depends on them.

| Field | Meaning |
|---|---|
| `id` | Lowercase ASCII (`å ä ö` → `a a o`). Never change it later; progress is saved as `sv-work:lon` |
| `swedish` | Without *en*, *ett* or *att*: `lön`, `ansöka` |
| `article` | `"en"`, `"ett"` or `null` |
| `definite`, `plural` | `lönen`, `löner`. `plural: null` = no usual plural. `null` for other word types |
| `english` | Several meanings separated by ` / ` |
| `synonyms` | Other Swedish answers that count as right |
| `type` | As in Canamany, plus the new `"conjunction"` (5 words such as *eftersom*) |
| `level` | `"B1"` or `"B2"` |
| `example` | `{ "swedish", "english" }` |

**Recommended type:** make `Word` a union of the current German entry and a `SwedishEntry`, instead of adding an optional `swedish` field. Then TypeScript reports every place that still reads `word.german`; with an optional field those places would show `undefined`. Don't store Swedish in the field `german`.

Changes compared with Lagom:

- Articles moved to their own field, *att* and English *a/an/the* removed, commas between meanings changed to ` / `.
- *jämställdhet, konkurrens, konsumtion, ångest, sömnbrist* had no article in Lagom and got `en`. *allemansrätten* is now `allemansrätt` with the definite form `allemansrätten`.
- 17 English texts changed from British to American English.
- *hålla med* and *instämma*, and *däremot* and *å andra sidan*, accept each other, because they have the same English meaning.
- For everyday use, more synonyms are worth adding, for example `ett jobb` for "job". Without them, right answers are marked wrong.

## 6. Swedish answer checking

Create `src/core/answersSwedish.ts` with the same result type as `answers.ts`. Don't copy Lagom's check: it accepts a wrong article and rejects small typos.

| Expected | Typed | Result |
|---|---|---|
| en anställning | `anställning`, `en anställning` | correct |
| en anställning | `ett anställning` | wrong-article |
| en anställning | `en anstallning`, `en anstälning` | typo (counts as right, shows the spelling) |
| att återhämta sig | `aterhamta sig` | typo: missing å/ä/ö never counts as wrong |
| att ansöka | `ansöka`, `att ansöka` | correct |
| ett val | `vad` | wrong: no typos allowed under 4 letters |
| any word | another word from the Swedish list | wrong, not a typo |

`editDistance()` and `allowedTypos()` from `answers.ts` can be reused. `normalizeGerman()` cannot, because it turns `ä` into `ae`.

**En/ett trainer:** `articles-quiz` can serve both courses if the article list comes from the course. There are 67 nouns: 50 *en* and 17 *ett*. Mix the rounds evenly, otherwise always answering *en* is right three times out of four.

## 7. Phases

Canamany's last phase is 18, so these continue from there.

- [ ] **19. Foundation.** Section 2. Then the `Word` type, loader, levels, `words.ts` and module lists, until `npm run build` passes. Swedish stays hidden. *Done when:* build and tests pass, and German and English behave as before.
- [ ] **20. Swedish vocabulary.** Answer checking, Flashcards, Mistakes, Multiple choice, Type the answer, Listen & speak, Progress, word of the day and a daily plan. Add `"sv"` to `ALL_COURSES`. *Done when:* a Swedish daily plan can be finished, and a backup restores all three courses.
- [ ] **21. En/ett trainer, Grammar and Reading.** 14 grammar topics and 10 texts from Lagom (see below).
- [ ] **22. B1 → B2 path.** Six steps, each with one word topic, one grammar topic and one text.
- [ ] **23. More.** Listening (Lagom uses the 167 example sentences), Tutor chats at B1–B2, a Guidebook, more words.

Also in phase 20:

- Every new app text needs a German version in `src/core/i18n/german.ts`; a test checks this. German topic titles are in the table below. Extend `german.test.ts` to read `content/sv/` and to include the type `conjunction`.
- Call `check-content-sv.ts` from `check-content` in `package.json`, so the deployment checks it too.
- Extend the 1 MB account size test in `course.test.ts` to three courses.
- Update README, PLAN and the texts that say "German and English" or "A1–A2".

| Lagom theme | New topic | Words | German title |
|---|---|---|---|
| Work | `sv-work` 💼 Jobs & applications | 12 B1 | Jobs & Bewerbungen |
| Society | `sv-society` 🏛️ Society | 12 B1 | Gesellschaft |
| Feelings | `sv-feelings` 💛 Feelings & opinions | 13 B1 | Gefühle & Meinungen |
| Everyday life | `sv-everyday-life` 🧺 Everyday life | 12 B1 | Alltag |
| Nature and climate | `sv-nature-climate` 🌲 Nature & climate | 12 B1 | Natur & Klima |
| Health | `sv-health` 🩺 Health | 10 B1 | Gesundheit |
| Linking words | `sv-linking-words` 🔗 Linking words | 12 B1 | Verbindungswörter |
| Key verbs | `sv-key-verbs` ⚡ Key verbs | 12 B1 | Wichtige Verben |
| Working life | `sv-working-life` 📈 Working life | 12 B2 | Arbeitsleben |
| Media and information | `sv-media` 📰 Media & information | 12 B2 | Medien & Information |
| Consumption and sustainability | `sv-consumption` ♻️ Consumption & sustainability | 12 B2 | Konsum & Nachhaltigkeit |
| Education and learning | `sv-education` 🎓 Education & learning | 12 B2 | Bildung & Lernen |
| Mind and wellbeing | `sv-wellbeing` 🧘 Mind & wellbeing | 12 B2 | Psyche & Wohlbefinden |
| Debate and opinion | `sv-debate` 🗣️ Debate | 12 B2 | Debatte |

### Grammar, texts and path

These are not in this file. They are plain data without any Lovable code, in the Lagom repo:

| Lagom file | Content | What is missing for Canamany |
|---|---|---|
| `src/data/grammar.ts`, `grammar-b2.ts` | 8 B1 and 6 B2 topics, 6 questions each | `prompt` → `text`; add `level` and a `translation` for all 84 questions. `grammar.test.ts` requires 12 questions and 3 examples per topic, so either write 6 more questions (84 in total) and the missing examples, or relax the test for Swedish and accept that every round repeats |
| `src/data/readings.ts`, `readings-b2.ts` | 4 + 6 texts, 3 questions each | `prompt` → `question`; `glossary` pairs → objects; `why` → `quote`. 29 of 30 quotes can be taken from `why` (remove the surrounding ”…”). The exception is the one about *störa/förstöra* in `allemansratten` |
| `src/data/path.ts` | The 6 path steps | `theme` → the topic id from the table above |

In both apps the first answer option is the right one, so the options can stay in order.

**Don't move over:** everything else in Lagom, especially `src/integrations/`, `src/routes/`, `src/hooks/`, `src/lib/`, `drizzle/`, `supabase/` and `.lovable/`. Canamany already has its own version of these features.

## 8. Your progress, and leaving Lovable

1. **Before closing Lovable,** open the project's database there and copy the `state` value of your row in the table `learning_progress`. Save it as `lagom-state.json`. Don't commit this file.
2. Once Swedish works in Canamany, save a fresh backup under Settings.
3. Merge the two files:

```bash
node scripts/import-lagom-progress.mjs canamany-backup.json lagom-state.json merged-backup.json
```

4. Restore `merged-backup.json` in Settings. **Restoring replaces everything**, so use a fresh backup.
5. Archive the `swedish-sprint` repo on GitHub and close the Lovable project when you no longer need it.

Only word progress moves (box and next review date). XP, streak, and grammar and reading results stay behind: Canamany calculates XP from daily activity, which Lagom doesn't store.

## 9. Files

The command in section 2 creates all of these.

### Foundation patch

<!-- file: swedish-foundation.patch -->
```diff
diff --git a/src/core/activity.ts b/src/core/activity.ts
index cd381c8..6f28548 100644
--- a/src/core/activity.ts
+++ b/src/core/activity.ts
@@ -29,7 +29,7 @@ export type DayPlan = {
   planDone?: boolean;
 };
 
-/** Totals for one day, both courses together. `modules` and `planDone` belong to the German course. */
+/** Totals for one day, all courses together. `modules` and `planDone` belong to the German course. */
 export type DayActivity = DayPlan & {
   answers: number;
   correct: number;
@@ -38,6 +38,8 @@ export type DayActivity = DayPlan & {
   sessions: number;
   /** The plan of the English course. */
   en?: DayPlan;
+  /** The plan of the Swedish course. */
+  sv?: DayPlan;
 };
 
 /** Activity per day, e.g. { "2026-12-19": { answers: 25, correct: 20, ms: 540000, sessions: 2 } }. */
@@ -82,7 +84,7 @@ export function getMistakes(): MistakeLog {
 
 /** The daily plan of one course on one day. */
 export function getDayPlan(day: DayActivity | undefined, course: Course = getCourse()): DayPlan {
-  return (course === "en" ? day?.en : day) ?? {};
+  return (course === "de" ? day : day?.[course]) ?? {};
 }
 
 /**
@@ -109,8 +111,8 @@ export function applyAnswer(
   const plan = getDayPlan(today, course);
   const modules = { ...plan.modules, [answer.moduleId]: (plan.modules?.[answer.moduleId] ?? 0) + 1 };
   const nextPlan: DayPlan = { modules, ...((plan.planDone || isPlanDone(day, modules, course)) && { planDone: true }) };
-  if (course === "en") today.en = nextPlan;
-  else Object.assign(today, nextPlan);
+  if (course === "de") Object.assign(today, nextPlan);
+  else today[course] = nextPlan;
 
   const nextMistakes = { ...mistakes };
   if (!answer.correct && answer.wordKey) {
diff --git a/src/core/course.ts b/src/core/course.ts
index 0500d37..71cb8a1 100644
--- a/src/core/course.ts
+++ b/src/core/course.ts
@@ -5,7 +5,8 @@
 import { onStorageChange, readJSON, writeJSON } from "./storage.ts";
 
 /** Named after the language you learn. */
-export type Course = "de" | "en";
+export type Course = "de" | "en" | "sv";
+/** The courses shown in the course switch. Add "sv" when the Swedish course is ready to be used. */
 export const ALL_COURSES: Course[] = ["de", "en"];
 
 /** Everything that differs between the courses, apart from the content itself. */
@@ -44,13 +45,24 @@ export const COURSES: Record<Course, CourseInfo> = {
     wellDone: "Well done!",
     seeYouTomorrow: "See you tomorrow!",
   },
+  sv: {
+    flag: "🇸🇪",
+    language: "Swedish",
+    nativeName: "Svenska",
+    speechLang: "sv-SE",
+    right: "Rätt! ✓",
+    perfect: "Perfekt!",
+    wellDone: "Bra jobbat!",
+    seeYouTomorrow: "Vi ses i morgon!",
+  },
 };
 
 const KEY = "course";
 
 /** The course the learner is in. Learners from before there were two courses are in the German one. */
 export function getCourse(): Course {
-  return readJSON<unknown>(KEY, "de") === "en" ? "en" : "de";
+  const stored = readJSON<unknown>(KEY, "de");
+  return stored === "en" || stored === "sv" ? stored : "de";
 }
 
 export function setCourse(course: Course): void {
@@ -62,9 +74,9 @@ export function courseInfo(): CourseInfo {
   return COURSES[getCourse()];
 }
 
-/** The other language: the one the learner already speaks. */
-export function otherLanguage(language: Course): Course {
-  return language === "de" ? "en" : "de";
+/** The language of the meanings: German for the English course, English for the German and Swedish ones. */
+export function otherLanguage(language: Course): "de" | "en" {
+  return language === "en" ? "de" : "en";
 }
 
 /** True for new visitors: no course chosen and nothing practised yet. */
diff --git a/src/core/storage.ts b/src/core/storage.ts
index 281a562..dd1da3b 100644
--- a/src/core/storage.ts
+++ b/src/core/storage.ts
@@ -7,12 +7,13 @@
  *
  * Progress is kept per course, without the modules having to know about it:
  * in the English course, readJSON("words") reads "lla:en:words". The German course keeps the
- * plain names it always had, so progress and backups from before still work.
+ * plain names it always had, so progress and backups from before still work. Swedish uses "lla:sv:".
  * Keys in SHARED are the same in both courses.
  */
 
 const PREFIX = "lla:";
-const ENGLISH = "en:";
+/** Where a course keeps its own keys. The German course has no prefix (it was first). */
+const COURSE_PREFIXES: Record<string, string> = { en: "en:", sv: "sv:" };
 
 /** Settings and totals that belong to the learner, not to a course. */
 const SHARED = new Set([
@@ -31,7 +32,8 @@ const SHARED = new Set([
 
 /** The name a key is really stored under, for the current course. */
 function storedKey(key: string): string {
-  return !SHARED.has(key) && readStored<unknown>("course", "de") === "en" ? ENGLISH + key : key;
+  if (SHARED.has(key)) return key;
+  return (COURSE_PREFIXES[String(readStored<unknown>("course", "de"))] ?? "") + key;
 }
 
 /** Functions to call whenever something is saved or deleted (used by account sync). */
@@ -62,7 +64,10 @@ export function writeJSON(key: string, value: unknown): boolean {
 /** The keys of the current course, plus the shared ones, by the names used with readJSON. */
 export function listKeys(): string[] {
   return listStoredKeys()
-    .map((stored) => (stored.startsWith(ENGLISH) ? stored.slice(ENGLISH.length) : stored))
+    .map((stored) => {
+      const prefix = Object.values(COURSE_PREFIXES).find((p) => stored.startsWith(p)) ?? "";
+      return stored.slice(prefix.length);
+    })
     .filter((key, i, keys) => keys.indexOf(key) === i && readStored(storedKey(key), null) !== null);
 }
 
diff --git a/src/core/xp.ts b/src/core/xp.ts
index 61baf51..ec953eb 100644
--- a/src/core/xp.ts
+++ b/src/core/xp.ts
@@ -13,7 +13,8 @@ export const XP_PER_LEVEL = 500;
 
 export function dayXp(day: DayActivity | undefined): number {
   if (!day) return 0;
-  return day.correct * XP_PER_CORRECT + (day.planDone ? PLAN_XP : 0) + (day.en?.planDone ? PLAN_XP : 0);
+  const plansDone = [day, day.en, day.sv].filter((plan) => plan?.planDone).length;
+  return day.correct * XP_PER_CORRECT + plansDone * PLAN_XP;
 }
 
 export function totalXp(log: ActivityLog): number {
```

### Code

<!-- file: src/core/courseSwedish.test.ts -->
```ts
// Tests that the Swedish course never touches the progress of the other courses. Run with: npm test
import assert from "node:assert/strict";
import { beforeEach, test } from "node:test";
import { getActivity, getDayPlan, recordAnswer } from "./activity.ts";
import { createBackup, deleteAllData, restoreBackup } from "./backup.ts";
import { getCourse, otherLanguage, setCourse } from "./course.ts";
import { toDayKey } from "./dates.ts";
import { getLevelFilter } from "./settings.ts";
import { listKeys, readStored, writeJSON } from "./storage.ts";
import { getWordProgress } from "./wordProgress.ts";
import { dayXp, PLAN_XP } from "./xp.ts";

class FakeStorage {
  [key: string]: unknown;
  getItem(key: string) {
    return Object.hasOwn(this, key) ? (this[key] as string) : null;
  }
  setItem(key: string, value: string) {
    this[key] = value;
  }
  removeItem(key: string) {
    delete this[key];
  }
}

beforeEach(() => {
  Object.defineProperty(globalThis, "localStorage", { value: new FakeStorage(), configurable: true, writable: true });
});

const TODAY = toDayKey();

test("Swedish answers leave German and English progress alone", () => {
  recordAnswer({ moduleId: "flashcards", correct: true, wordKey: "food:apfel" });
  setCourse("en");
  recordAnswer({ moduleId: "flashcards", correct: true, wordKey: "food:brot" });
  const german = readStored("words", null);
  const english = readStored("en:words", null);

  setCourse("sv");
  assert.equal(getCourse(), "sv");
  assert.deepEqual(getWordProgress(TODAY), {});
  recordAnswer({ moduleId: "flashcards", correct: false, wordKey: "sv-work:lon" });

  assert.deepEqual(readStored("words", null), german);
  assert.deepEqual(readStored("en:words", null), english);
  assert.deepEqual(Object.keys(readStored<object>("sv:words", {})), ["sv-work:lon"]);
  // Answers count for the shared goal and streak, but only for the Swedish plan.
  const day = getActivity()[TODAY];
  assert.equal(day.answers, 3);
  assert.deepEqual(day.modules, { flashcards: 1 });
  assert.deepEqual(day.en?.modules, { flashcards: 1 });
  assert.deepEqual(getDayPlan(day).modules, { flashcards: 1 });
});

test("each finished daily plan earns its own bonus XP", () => {
  const day = { answers: 0, correct: 0, ms: 0, sessions: 0, planDone: true, en: { planDone: true }, sv: { planDone: true } };
  assert.equal(dayXp(day), 3 * PLAN_XP);
});

test("listKeys, meanings and backups know the Swedish course", () => {
  writeJSON("words", { a: 1 });
  setCourse("sv");
  writeJSON("srs", { b: 1 });
  assert.deepEqual(listKeys().sort(), ["course", "srs"]);
  assert.equal(otherLanguage("sv"), "en");
  assert.ok(getLevelFilter().length > 0);

  const backup = createBackup();
  assert.ok("words" in backup.data && "sv:srs" in backup.data);
  deleteAllData();
  restoreBackup(backup);
  assert.deepEqual(createBackup().data, backup.data);
});
```

<!-- file: scripts/check-content-sv.ts -->
```ts
/**
 * Checks the Swedish topic files in src/content/sv/.
 * Run with: node scripts/check-content-sv.ts   (then add it to "check-content" in package.json)
 */
import { readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";

type Entry = {
  id: string; swedish: string; article: string | null; definite: string | null; plural: string | null;
  english: string; synonyms?: string[]; type: string; level: string; example: { swedish: string; english: string };
};

const dir = join(import.meta.dirname, "..", "src", "content", "sv");
const TYPES = ["noun", "verb", "adjective", "adverb", "number", "phrase", "conjunction"];
const LEVELS = ["A1", "A2", "B1", "B2"];
const isText = (value: unknown): value is string => typeof value === "string" && value.trim() !== "";
const problems: string[] = [];
const seen = new Map<string, string>();
let count = 0;

const files = readdirSync(dir).filter((name) => name.endsWith(".json"));
for (const file of files) {
  const topic = JSON.parse(readFileSync(join(dir, file), "utf8")) as { id: string; title: string; icon: string; description: string; words: Entry[] };
  if (`${topic.id}.json` !== file) problems.push(`${file}: "id" must match the file name`);
  if (![topic.title, topic.icon, topic.description].every(isText)) problems.push(`${file}: title, icon or description is missing`);
  const ids = new Set<string>();
  for (const w of topic.words) {
    const add = (message: string) => problems.push(`${file}: ${w.swedish}: ${message}`);
    count++;
    if (!/^[a-z0-9]+(-[a-z0-9]+)*$/.test(w.id) || ids.has(w.id)) add("bad or duplicate id");
    ids.add(w.id);
    if (![w.swedish, w.english, w.example?.swedish, w.example?.english].every(isText)) add("a text is missing");
    if (!TYPES.includes(w.type)) add(`unknown type "${w.type}"`);
    if (!LEVELS.includes(w.level)) add(`unknown level "${w.level}"`);
    if (w.type === "noun") {
      if (w.article !== "en" && w.article !== "ett") add("nouns need the article en or ett");
      if (!isText(w.definite)) add("nouns need the definite form");
      if (w.plural !== null && !isText(w.plural)) add("plural must be text or null");
    } else if (w.article !== null || w.definite !== null || w.plural !== null) add("only nouns have article, definite and plural");
    if (/^(att|en|ett) /.test(w.swedish)) add('write the word without "att", "en" or "ett"');
    if (w.synonyms && (w.synonyms.length === 0 || !w.synonyms.every(isText))) add("synonyms must be a list of texts");
    if (w.type === "noun" && w.synonyms?.some((s) => !/^(en|ett) \S/.test(s))) add("synonyms of nouns need their article");
    const key = `${w.type}:${w.article}:${w.swedish}`;
    if (seen.has(key)) add(`already in ${seen.get(key)}`);
    seen.set(key, file);
  }
}

if (problems.length > 0) {
  console.error(`✗ Found ${problems.length} problem(s):\n  - ${problems.join("\n  - ")}`);
  process.exit(1);
}
console.log(`✓ Swedish: ${files.length} topics, ${count} words. All good.`);
```

<!-- file: scripts/import-lagom-progress.mjs -->
```js
/**
 * Adds word progress from Lagom to a Canamany backup file. Nothing else in the backup changes.
 *
 *   node scripts/import-lagom-progress.mjs canamany-backup.json lagom-state.json merged-backup.json
 *
 * lagom-state.json is the "state" value of your row in Lagom's table learning_progress.
 * Restoring a backup REPLACES everything in the app, so always start from a fresh Canamany backup.
 */
import { readdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const [backupFile, lagomFile, outFile] = process.argv.slice(2);
if (!outFile) throw new Error("Usage: node scripts/import-lagom-progress.mjs <canamany-backup> <lagom-state> <output>");
const readFile = (path) => JSON.parse(readFileSync(path, "utf8"));
const backup = readFile(backupFile);
const lagom = readFile(lagomFile);
if (backup.app !== "language-learning-app" || !backup.data) throw new Error("The first file is not a Canamany backup.");
if (!lagom.cards) throw new Error('The second file has no "cards": is it the value of "state"?');

// Lagom saved words by their Swedish text, with "att", "en" or "ett", or in the definite form (allemansrätten).
const keyByLagomId = new Map();
const dir = join(import.meta.dirname, "..", "src", "content", "sv");
for (const file of readdirSync(dir).filter((name) => name.endsWith(".json"))) {
  const topic = readFile(join(dir, file));
  for (const w of topic.words) {
    const key = `${topic.id}:${w.id}`;
    const ids = w.type === "noun" ? [`${w.article} ${w.swedish}`, w.swedish, w.definite] : w.type === "verb" ? [`att ${w.swedish}`] : [w.swedish];
    for (const id of ids) if (!keyByLagomId.has(id)) keyByLagomId.set(id, key);
  }
}

const LAGOM_DAYS = [0, 1, 3, 7, 14, 30]; // days per box in Lagom
const addDays = (day, amount) => {
  const [y, m, d] = day.split("-").map(Number);
  return new Date(Date.UTC(y, m - 1, d + amount)).toISOString().slice(0, 10);
};

const srs = { ...backup.data["sv:srs"] };
const unknown = [];
let added = 0;
for (const [id, card] of Object.entries(lagom.cards)) {
  const key = keyByLagomId.get(id);
  if (!key) unknown.push(id);
  else if (!srs[key]) {
    // Lagom has boxes 0 to 5, Canamany 1 to 5. The due date stays the same.
    srs[key] = { box: Math.min(5, card.box + 1), due: card.due, lastReviewed: addDays(card.due, -(LAGOM_DAYS[card.box] ?? 0)), reviews: Math.max(1, card.box), lapses: 0 };
    added++;
  }
}
backup.data["sv:srs"] = srs;
writeFileSync(outFile, JSON.stringify(backup, null, 2));
console.log(`${added} words added to ${outFile}.`);
if (unknown.length > 0) console.log(`Not found, skipped: ${unknown.join(", ")}`);
```

### Words

<!-- file: src/content/sv/sv-work.json -->
```json
{
  "id": "sv-work",
  "title": "Jobs & applications",
  "icon": "💼",
  "description": "Applying for jobs, salaries and responsibilities.",
  "words": [
    {"id": "anstallning", "swedish": "anställning", "article": "en", "definite": "anställningen", "plural": "anställningar", "english": "job / employment", "type": "noun", "level": "B1", "example": {"swedish": "Hon fick en fast anställning efter sex månader.", "english": "She got a permanent job after six months."}},
    {"id": "erfarenhet", "swedish": "erfarenhet", "article": "en", "definite": "erfarenheten", "plural": "erfarenheter", "english": "experience", "type": "noun", "level": "B1", "example": {"swedish": "Jag har lång erfarenhet av kundservice.", "english": "I have long experience in customer service."}},
    {"id": "ansoka", "swedish": "ansöka", "article": null, "definite": null, "plural": null, "english": "to apply", "type": "verb", "level": "B1", "example": {"swedish": "Jag ska ansöka om jobbet i morgon.", "english": "I'm going to apply for the job tomorrow."}},
    {"id": "lon", "swedish": "lön", "article": "en", "definite": "lönen", "plural": "löner", "english": "salary", "type": "noun", "level": "B1", "example": {"swedish": "Lönen betalas ut den tjugofemte varje månad.", "english": "The salary is paid on the twenty-fifth of every month."}},
    {"id": "foresla", "swedish": "föreslå", "article": null, "definite": null, "plural": null, "english": "to suggest", "type": "verb", "level": "B1", "example": {"swedish": "Kan du föreslå en bättre lösning?", "english": "Can you suggest a better solution?"}},
    {"id": "ansvar", "swedish": "ansvar", "article": "ett", "definite": "ansvaret", "plural": null, "english": "responsibility", "type": "noun", "level": "B1", "example": {"swedish": "Hon tar stort ansvar för projektet.", "english": "She takes great responsibility for the project."}},
    {"id": "utveckla", "swedish": "utveckla", "article": null, "definite": null, "plural": null, "english": "to develop", "type": "verb", "level": "B1", "example": {"swedish": "Företaget vill utveckla nya produkter.", "english": "The company wants to develop new products."}},
    {"id": "mojlighet", "swedish": "möjlighet", "article": "en", "definite": "möjligheten", "plural": "möjligheter", "english": "opportunity", "type": "noun", "level": "B1", "example": {"swedish": "Det här är en fantastisk möjlighet för dig.", "english": "This is a fantastic opportunity for you."}},
    {"id": "saga-upp-sig", "swedish": "säga upp sig", "article": null, "definite": null, "plural": null, "english": "to resign", "type": "verb", "level": "B1", "example": {"swedish": "Han sa upp sig för att börja studera.", "english": "He resigned in order to start studying."}},
    {"id": "arbetsgivare", "swedish": "arbetsgivare", "article": "en", "definite": "arbetsgivaren", "plural": "arbetsgivare", "english": "employer", "type": "noun", "level": "B1", "example": {"swedish": "Min arbetsgivare betalar för kursen.", "english": "My employer pays for the course."}},
    {"id": "erbjuda", "swedish": "erbjuda", "article": null, "definite": null, "plural": null, "english": "to offer", "type": "verb", "level": "B1", "example": {"swedish": "Hotellet erbjuder gratis frukost.", "english": "The hotel offers free breakfast."}},
    {"id": "krava", "swedish": "kräva", "article": null, "definite": null, "plural": null, "english": "to require / to demand", "type": "verb", "level": "B1", "example": {"swedish": "Jobbet kräver goda kunskaper i svenska.", "english": "The job requires good knowledge of Swedish."}}
  ]
}
```

<!-- file: src/content/sv/sv-society.json -->
```json
{
  "id": "sv-society",
  "title": "Society",
  "icon": "🏛️",
  "description": "Government, laws, voting and change.",
  "words": [
    {"id": "samhalle", "swedish": "samhälle", "article": "ett", "definite": "samhället", "plural": "samhällen", "english": "society", "type": "noun", "level": "B1", "example": {"swedish": "Vi lever i ett samhälle som förändras snabbt.", "english": "We live in a society that is changing fast."}},
    {"id": "myndighet", "swedish": "myndighet", "article": "en", "definite": "myndigheten", "plural": "myndigheter", "english": "government agency", "type": "noun", "level": "B1", "example": {"swedish": "Du måste kontakta myndigheten själv.", "english": "You have to contact the agency yourself."}},
    {"id": "skatt", "swedish": "skatt", "article": "en", "definite": "skatten", "plural": "skatter", "english": "tax", "type": "noun", "level": "B1", "example": {"swedish": "Alla som arbetar betalar skatt.", "english": "Everyone who works pays tax."}},
    {"id": "rosta", "swedish": "rösta", "article": null, "definite": null, "plural": null, "english": "to vote", "type": "verb", "level": "B1", "example": {"swedish": "Många unga röstade i valet.", "english": "Many young people voted in the election."}},
    {"id": "val", "swedish": "val", "article": "ett", "definite": "valet", "plural": "val", "english": "election / choice", "type": "noun", "level": "B1", "example": {"swedish": "Nästa val hålls om två år.", "english": "The next election is held in two years."}},
    {"id": "regering", "swedish": "regering", "article": "en", "definite": "regeringen", "plural": "regeringar", "english": "government", "type": "noun", "level": "B1", "example": {"swedish": "Regeringen presenterade ett nytt förslag.", "english": "The government presented a new proposal."}},
    {"id": "lag", "swedish": "lag", "article": "en", "definite": "lagen", "plural": "lagar", "english": "law", "type": "noun", "level": "B1", "example": {"swedish": "Den nya lagen gäller från januari.", "english": "The new law applies from January."}},
    {"id": "rattighet", "swedish": "rättighet", "article": "en", "definite": "rättigheten", "plural": "rättigheter", "english": "right", "type": "noun", "level": "B1", "example": {"swedish": "Att gå i skolan är en rättighet för alla barn.", "english": "Going to school is a right for all children."}},
    {"id": "paverka", "swedish": "påverka", "article": null, "definite": null, "plural": null, "english": "to influence / to affect", "type": "verb", "level": "B1", "example": {"swedish": "Vädret påverkar mitt humör.", "english": "The weather affects my mood."}},
    {"id": "forandring", "swedish": "förändring", "article": "en", "definite": "förändringen", "plural": "förändringar", "english": "change", "type": "noun", "level": "B1", "example": {"swedish": "Det har skett en stor förändring här.", "english": "A big change has taken place here."}},
    {"id": "jamstalldhet", "swedish": "jämställdhet", "article": "en", "definite": "jämställdheten", "plural": null, "english": "gender equality", "type": "noun", "level": "B1", "example": {"swedish": "Jämställdhet är en viktig fråga i Sverige.", "english": "Gender equality is an important issue in Sweden."}},
    {"id": "invanare", "swedish": "invånare", "article": "en", "definite": "invånaren", "plural": "invånare", "english": "inhabitant", "type": "noun", "level": "B1", "example": {"swedish": "Staden har ungefär hundra tusen invånare.", "english": "The city has about a hundred thousand inhabitants."}}
  ]
}
```

<!-- file: src/content/sv/sv-feelings.json -->
```json
{
  "id": "sv-feelings",
  "title": "Feelings & opinions",
  "icon": "💛",
  "description": "Say how you feel and what you think.",
  "words": [
    {"id": "uppskatta", "swedish": "uppskatta", "article": null, "definite": null, "plural": null, "english": "to appreciate", "type": "verb", "level": "B1", "example": {"swedish": "Jag uppskattar verkligen din hjälp.", "english": "I really appreciate your help."}},
    {"id": "besviken", "swedish": "besviken", "article": null, "definite": null, "plural": null, "english": "disappointed", "type": "adjective", "level": "B1", "example": {"swedish": "Hon blev besviken när konserten ställdes in.", "english": "She was disappointed when the concert was canceled."}},
    {"id": "orolig", "swedish": "orolig", "article": null, "definite": null, "plural": null, "english": "worried", "type": "adjective", "level": "B1", "example": {"swedish": "Jag är orolig för provet i morgon.", "english": "I'm worried about the test tomorrow."}},
    {"id": "stolt", "swedish": "stolt", "article": null, "definite": null, "plural": null, "english": "proud", "type": "adjective", "level": "B1", "example": {"swedish": "Föräldrarna är stolta över sin dotter.", "english": "The parents are proud of their daughter."}},
    {"id": "halla-med", "swedish": "hålla med", "article": null, "definite": null, "plural": null, "english": "to agree", "synonyms": ["instämma"], "type": "verb", "level": "B1", "example": {"swedish": "Jag håller med dig om det.", "english": "I agree with you about that."}},
    {"id": "asikt", "swedish": "åsikt", "article": "en", "definite": "åsikten", "plural": "åsikter", "english": "opinion", "type": "noun", "level": "B1", "example": {"swedish": "Vi har olika åsikter om filmen.", "english": "We have different opinions about the film."}},
    {"id": "angra", "swedish": "ångra", "article": null, "definite": null, "plural": null, "english": "to regret", "type": "verb", "level": "B1", "example": {"swedish": "Jag ångrar att jag inte ringde henne.", "english": "I regret that I didn't call her."}},
    {"id": "nojd", "swedish": "nöjd", "article": null, "definite": null, "plural": null, "english": "satisfied / pleased", "type": "adjective", "level": "B1", "example": {"swedish": "Kunden var mycket nöjd med servicen.", "english": "The customer was very pleased with the service."}},
    {"id": "lita-pa", "swedish": "lita på", "article": null, "definite": null, "plural": null, "english": "to trust", "type": "verb", "level": "B1", "example": {"swedish": "Du kan lita på mig.", "english": "You can trust me."}},
    {"id": "forvanad", "swedish": "förvånad", "article": null, "definite": null, "plural": null, "english": "surprised", "type": "adjective", "level": "B1", "example": {"swedish": "Jag blev förvånad över resultatet.", "english": "I was surprised by the result."}},
    {"id": "klaga", "swedish": "klaga", "article": null, "definite": null, "plural": null, "english": "to complain", "type": "verb", "level": "B1", "example": {"swedish": "Grannarna klagade på ljudet.", "english": "The neighbors complained about the noise."}},
    {"id": "avundsjuk", "swedish": "avundsjuk", "article": null, "definite": null, "plural": null, "english": "jealous / envious", "type": "adjective", "level": "B1", "example": {"swedish": "Han är avundsjuk på sin brors nya bil.", "english": "He is envious of his brother's new car."}},
    {"id": "langta-efter", "swedish": "längta efter", "article": null, "definite": null, "plural": null, "english": "to long for", "type": "verb", "level": "B1", "example": {"swedish": "Jag längtar efter sommaren.", "english": "I'm longing for summer."}}
  ]
}
```

<!-- file: src/content/sv/sv-everyday-life.json -->
```json
{
  "id": "sv-everyday-life",
  "title": "Everyday life",
  "icon": "🧺",
  "description": "Home, bills, habits and errands.",
  "words": [
    {"id": "hyra", "swedish": "hyra", "article": "en", "definite": "hyran", "plural": "hyror", "english": "rent", "type": "noun", "level": "B1", "example": {"swedish": "Hyran har höjts med fem procent.", "english": "The rent has been raised by five percent."}},
    {"id": "hushall", "swedish": "hushåll", "article": "ett", "definite": "hushållet", "plural": "hushåll", "english": "household", "type": "noun", "level": "B1", "example": {"swedish": "Vårt hushåll består av fyra personer.", "english": "Our household consists of four people."}},
    {"id": "laga", "swedish": "laga", "article": null, "definite": null, "plural": null, "english": "to repair / to cook", "type": "verb", "level": "B1", "example": {"swedish": "Kan du laga min cykel?", "english": "Can you repair my bike?"}},
    {"id": "vana", "swedish": "vana", "article": "en", "definite": "vanan", "plural": "vanor", "english": "habit", "type": "noun", "level": "B1", "example": {"swedish": "Det är en dålig vana att äta sent.", "english": "It's a bad habit to eat late."}},
    {"id": "hinna", "swedish": "hinna", "article": null, "definite": null, "plural": null, "english": "to have time to / to make it", "type": "verb", "level": "B1", "example": {"swedish": "Jag hinner inte äta frukost i dag.", "english": "I don't have time to eat breakfast today."}},
    {"id": "orka", "swedish": "orka", "article": null, "definite": null, "plural": null, "english": "to have the energy to", "type": "verb", "level": "B1", "example": {"swedish": "Jag orkar inte gå ut i kväll.", "english": "I don't have the energy to go out tonight."}},
    {"id": "lana", "swedish": "låna", "article": null, "definite": null, "plural": null, "english": "to borrow / to lend", "type": "verb", "level": "B1", "example": {"swedish": "Får jag låna din laddare?", "english": "May I borrow your charger?"}},
    {"id": "rakning", "swedish": "räkning", "article": "en", "definite": "räkningen", "plural": "räkningar", "english": "bill", "type": "noun", "level": "B1", "example": {"swedish": "Jag måste betala räkningen före fredag.", "english": "I have to pay the bill before Friday."}},
    {"id": "slanga", "swedish": "slänga", "article": null, "definite": null, "plural": null, "english": "to throw away", "type": "verb", "level": "B1", "example": {"swedish": "Släng inte flaskan, vi kan panta den.", "english": "Don't throw the bottle away, we can return it for the deposit."}},
    {"id": "bekvam", "swedish": "bekväm", "article": null, "definite": null, "plural": null, "english": "comfortable", "type": "adjective", "level": "B1", "example": {"swedish": "Soffan är gammal men väldigt bekväm.", "english": "The sofa is old but very comfortable."}},
    {"id": "bestamma-sig", "swedish": "bestämma sig", "article": null, "definite": null, "plural": null, "english": "to make up one's mind", "type": "verb", "level": "B1", "example": {"swedish": "Har du bestämt dig än?", "english": "Have you made up your mind yet?"}},
    {"id": "arende", "swedish": "ärende", "article": "ett", "definite": "ärendet", "plural": "ärenden", "english": "errand", "type": "noun", "level": "B1", "example": {"swedish": "Jag har några ärenden på stan.", "english": "I have a few errands in town."}}
  ]
}
```

<!-- file: src/content/sv/sv-nature-climate.json -->
```json
{
  "id": "sv-nature-climate",
  "title": "Nature & climate",
  "icon": "🌲",
  "description": "The environment, the seasons and the climate.",
  "words": [
    {"id": "miljo", "swedish": "miljö", "article": "en", "definite": "miljön", "plural": "miljöer", "english": "environment", "type": "noun", "level": "B1", "example": {"swedish": "Vi måste ta hand om miljön.", "english": "We have to take care of the environment."}},
    {"id": "klimat", "swedish": "klimat", "article": "ett", "definite": "klimatet", "plural": "klimat", "english": "climate", "type": "noun", "level": "B1", "example": {"swedish": "Klimatet blir varmare för varje år.", "english": "The climate gets warmer every year."}},
    {"id": "atervinna", "swedish": "återvinna", "article": null, "definite": null, "plural": null, "english": "to recycle", "type": "verb", "level": "B1", "example": {"swedish": "I Sverige återvinner man nästan alla burkar.", "english": "In Sweden almost all cans are recycled."}},
    {"id": "hallbar", "swedish": "hållbar", "article": null, "definite": null, "plural": null, "english": "sustainable", "type": "adjective", "level": "B1", "example": {"swedish": "Tåget är ett mer hållbart sätt att resa.", "english": "The train is a more sustainable way to travel."}},
    {"id": "utslapp", "swedish": "utsläpp", "article": "ett", "definite": "utsläppet", "plural": "utsläpp", "english": "emission", "type": "noun", "level": "B1", "example": {"swedish": "Utsläppen från trafiken måste minska.", "english": "Emissions from traffic have to go down."}},
    {"id": "skydda", "swedish": "skydda", "article": null, "definite": null, "plural": null, "english": "to protect", "type": "verb", "level": "B1", "example": {"swedish": "Lagen ska skydda hotade djur.", "english": "The law is meant to protect endangered animals."}},
    {"id": "arstid", "swedish": "årstid", "article": "en", "definite": "årstiden", "plural": "årstider", "english": "season", "type": "noun", "level": "B1", "example": {"swedish": "Hösten är min favoritårstid.", "english": "Autumn is my favorite season."}},
    {"id": "allemansratt", "swedish": "allemansrätt", "article": "en", "definite": "allemansrätten", "plural": null, "english": "right of public access", "type": "noun", "level": "B1", "example": {"swedish": "Tack vare allemansrätten får man tälta i naturen.", "english": "Thanks to the right of public access you may camp in nature."}},
    {"id": "fororening", "swedish": "förorening", "article": "en", "definite": "föroreningen", "plural": "föroreningar", "english": "pollution / pollutant", "type": "noun", "level": "B1", "example": {"swedish": "Föroreningarna i luften är ett stort problem.", "english": "The pollutants in the air are a big problem."}},
    {"id": "minska", "swedish": "minska", "article": null, "definite": null, "plural": null, "english": "to decrease / to reduce", "type": "verb", "level": "B1", "example": {"swedish": "Vi försöker minska vår elförbrukning.", "english": "We are trying to reduce our electricity use."}},
    {"id": "oka", "swedish": "öka", "article": null, "definite": null, "plural": null, "english": "to increase", "type": "verb", "level": "B1", "example": {"swedish": "Priserna har ökat mycket i år.", "english": "Prices have increased a lot this year."}},
    {"id": "skog", "swedish": "skog", "article": "en", "definite": "skogen", "plural": "skogar", "english": "forest", "type": "noun", "level": "B1", "example": {"swedish": "Vi plockade svamp i skogen i går.", "english": "We picked mushrooms in the forest yesterday."}}
  ]
}
```

<!-- file: src/content/sv/sv-health.json -->
```json
{
  "id": "sv-health",
  "title": "Health",
  "icon": "🩺",
  "description": "Illness, rest and seeing a doctor.",
  "words": [
    {"id": "halsa", "swedish": "hälsa", "article": "en", "definite": "hälsan", "plural": null, "english": "health", "type": "noun", "level": "B1", "example": {"swedish": "Sömn är viktig för hälsan.", "english": "Sleep is important for your health."}},
    {"id": "ma", "swedish": "må", "article": null, "definite": null, "plural": null, "english": "to feel (well or unwell)", "type": "verb", "level": "B1", "example": {"swedish": "Hur mår du i dag?", "english": "How are you feeling today?"}},
    {"id": "forkylning", "swedish": "förkylning", "article": "en", "definite": "förkylningen", "plural": "förkylningar", "english": "cold", "type": "noun", "level": "B1", "example": {"swedish": "Jag har haft en förkylning i en vecka.", "english": "I have had a cold for a week."}},
    {"id": "recept", "swedish": "recept", "article": "ett", "definite": "receptet", "plural": "recept", "english": "prescription / recipe", "type": "noun", "level": "B1", "example": {"swedish": "Läkaren skrev ut ett recept på antibiotika.", "english": "The doctor wrote a prescription for antibiotics."}},
    {"id": "vardcentral", "swedish": "vårdcentral", "article": "en", "definite": "vårdcentralen", "plural": "vårdcentraler", "english": "health center", "type": "noun", "level": "B1", "example": {"swedish": "Ring vårdcentralen om febern inte går ner.", "english": "Call the health center if the fever doesn't go down."}},
    {"id": "utmattad", "swedish": "utmattad", "article": null, "definite": null, "plural": null, "english": "exhausted", "type": "adjective", "level": "B1", "example": {"swedish": "Efter loppet var jag helt utmattad.", "english": "After the race I was completely exhausted."}},
    {"id": "smarta", "swedish": "smärta", "article": "en", "definite": "smärtan", "plural": "smärtor", "english": "pain", "type": "noun", "level": "B1", "example": {"swedish": "Smärtan försvann efter några dagar.", "english": "The pain disappeared after a few days."}},
    {"id": "vila", "swedish": "vila", "article": null, "definite": null, "plural": null, "english": "to rest", "type": "verb", "level": "B1", "example": {"swedish": "Du behöver vila ordentligt i helgen.", "english": "You need to rest properly this weekend."}},
    {"id": "frisk", "swedish": "frisk", "article": null, "definite": null, "plural": null, "english": "healthy / well", "type": "adjective", "level": "B1", "example": {"swedish": "Barnen är friska igen.", "english": "The children are well again."}},
    {"id": "undvika", "swedish": "undvika", "article": null, "definite": null, "plural": null, "english": "to avoid", "type": "verb", "level": "B1", "example": {"swedish": "Försök att undvika socker på kvällen.", "english": "Try to avoid sugar in the evening."}}
  ]
}
```

<!-- file: src/content/sv/sv-linking-words.json -->
```json
{
  "id": "sv-linking-words",
  "title": "Linking words",
  "icon": "🔗",
  "description": "Connect your sentences: because, although, however.",
  "words": [
    {"id": "dessutom", "swedish": "dessutom", "article": null, "definite": null, "plural": null, "english": "moreover / besides", "type": "adverb", "level": "B1", "example": {"swedish": "Lägenheten är billig. Dessutom ligger den centralt.", "english": "The apartment is cheap. Besides, it's centrally located."}},
    {"id": "daremot", "swedish": "däremot", "article": null, "definite": null, "plural": null, "english": "on the other hand", "synonyms": ["å andra sidan"], "type": "adverb", "level": "B1", "example": {"swedish": "Jag gillar kaffe. Te dricker jag däremot aldrig.", "english": "I like coffee. Tea, on the other hand, I never drink."}},
    {"id": "trots-att", "swedish": "trots att", "article": null, "definite": null, "plural": null, "english": "although", "type": "conjunction", "level": "B1", "example": {"swedish": "Hon gick till jobbet trots att hon var sjuk.", "english": "She went to work although she was sick."}},
    {"id": "eftersom", "swedish": "eftersom", "article": null, "definite": null, "plural": null, "english": "because / since", "type": "conjunction", "level": "B1", "example": {"swedish": "Vi stannade hemma eftersom det regnade.", "english": "We stayed at home because it was raining."}},
    {"id": "darfor", "swedish": "därför", "article": null, "definite": null, "plural": null, "english": "therefore / that's why", "type": "adverb", "level": "B1", "example": {"swedish": "Bussen var sen. Därför missade jag mötet.", "english": "The bus was late. That's why I missed the meeting."}},
    {"id": "aven-om", "swedish": "även om", "article": null, "definite": null, "plural": null, "english": "even if / even though", "type": "conjunction", "level": "B1", "example": {"swedish": "Jag går ut även om det snöar.", "english": "I'm going out even if it snows."}},
    {"id": "namligen", "swedish": "nämligen", "article": null, "definite": null, "plural": null, "english": "you see / namely", "type": "adverb", "level": "B1", "example": {"swedish": "Jag kan inte komma. Jag ska nämligen jobba.", "english": "I can't come. I'm working, you see."}},
    {"id": "annars", "swedish": "annars", "article": null, "definite": null, "plural": null, "english": "otherwise", "type": "adverb", "level": "B1", "example": {"swedish": "Skynda dig, annars missar vi tåget.", "english": "Hurry up, otherwise we'll miss the train."}},
    {"id": "anda", "swedish": "ändå", "article": null, "definite": null, "plural": null, "english": "anyway / still", "type": "adverb", "level": "B1", "example": {"swedish": "Det var dyrt, men jag köpte det ändå.", "english": "It was expensive, but I bought it anyway."}},
    {"id": "medan", "swedish": "medan", "article": null, "definite": null, "plural": null, "english": "while", "type": "conjunction", "level": "B1", "example": {"swedish": "Han lagade mat medan hon dukade bordet.", "english": "He cooked while she set the table."}},
    {"id": "sa-lange", "swedish": "så länge", "article": null, "definite": null, "plural": null, "english": "as long as", "type": "conjunction", "level": "B1", "example": {"swedish": "Du får stanna så länge du vill.", "english": "You may stay as long as you want."}},
    {"id": "till-exempel", "swedish": "till exempel", "article": null, "definite": null, "plural": null, "english": "for example", "type": "phrase", "level": "B1", "example": {"swedish": "Jag gillar nordiska städer, till exempel Stockholm.", "english": "I like Nordic cities, for example Stockholm."}}
  ]
}
```

<!-- file: src/content/sv/sv-key-verbs.json -->
```json
{
  "id": "sv-key-verbs",
  "title": "Key verbs",
  "icon": "⚡",
  "description": "Verbs you need in almost every conversation.",
  "words": [
    {"id": "forklara", "swedish": "förklara", "article": null, "definite": null, "plural": null, "english": "to explain", "type": "verb", "level": "B1", "example": {"swedish": "Kan du förklara vad ordet betyder?", "english": "Can you explain what the word means?"}},
    {"id": "bero-pa", "swedish": "bero på", "article": null, "definite": null, "plural": null, "english": "to depend on", "type": "verb", "level": "B1", "example": {"swedish": "Det beror på vädret.", "english": "It depends on the weather."}},
    {"id": "verka", "swedish": "verka", "article": null, "definite": null, "plural": null, "english": "to seem", "type": "verb", "level": "B1", "example": {"swedish": "Hon verkar trött i dag.", "english": "She seems tired today."}},
    {"id": "marka", "swedish": "märka", "article": null, "definite": null, "plural": null, "english": "to notice", "type": "verb", "level": "B1", "example": {"swedish": "Jag märkte inte att du kom in.", "english": "I didn't notice that you came in."}},
    {"id": "jamfora", "swedish": "jämföra", "article": null, "definite": null, "plural": null, "english": "to compare", "type": "verb", "level": "B1", "example": {"swedish": "Det är svårt att jämföra de två städerna.", "english": "It's hard to compare the two cities."}},
    {"id": "lyckas", "swedish": "lyckas", "article": null, "definite": null, "plural": null, "english": "to succeed", "type": "verb", "level": "B1", "example": {"swedish": "Till slut lyckades vi hitta nyckeln.", "english": "In the end we managed to find the key."}},
    {"id": "misslyckas", "swedish": "misslyckas", "article": null, "definite": null, "plural": null, "english": "to fail", "type": "verb", "level": "B1", "example": {"swedish": "Planen misslyckades helt.", "english": "The plan failed completely."}},
    {"id": "upptacka", "swedish": "upptäcka", "article": null, "definite": null, "plural": null, "english": "to discover", "type": "verb", "level": "B1", "example": {"swedish": "Jag upptäckte ett mysigt kafé i närheten.", "english": "I discovered a cozy café nearby."}},
    {"id": "fortsatta", "swedish": "fortsätta", "article": null, "definite": null, "plural": null, "english": "to continue", "type": "verb", "level": "B1", "example": {"swedish": "Vi fortsätter lektionen efter pausen.", "english": "We'll continue the lesson after the break."}},
    {"id": "skilja-sig", "swedish": "skilja sig", "article": null, "definite": null, "plural": null, "english": "to differ / to get divorced", "type": "verb", "level": "B1", "example": {"swedish": "Svenskan skiljer sig från tyskan på många sätt.", "english": "Swedish differs from German in many ways."}},
    {"id": "tillhora", "swedish": "tillhöra", "article": null, "definite": null, "plural": null, "english": "to belong to", "type": "verb", "level": "B1", "example": {"swedish": "Vem tillhör den här väskan?", "english": "Who does this bag belong to?"}},
    {"id": "flytta", "swedish": "flytta", "article": null, "definite": null, "plural": null, "english": "to move (house)", "type": "verb", "level": "B1", "example": {"swedish": "Vi ska flytta till Göteborg i höst.", "english": "We're moving to Gothenburg this autumn."}}
  ]
}
```

<!-- file: src/content/sv/sv-working-life.json -->
```json
{
  "id": "sv-working-life",
  "title": "Working life",
  "icon": "📈",
  "description": "Careers, contracts and how work is changing.",
  "words": [
    {"id": "befordran", "swedish": "befordran", "article": "en", "definite": "befordran", "plural": "befordringar", "english": "promotion", "type": "noun", "level": "B2", "example": {"swedish": "Hon fick en befordran efter bara ett år.", "english": "She got a promotion after only one year."}},
    {"id": "anstalla", "swedish": "anställa", "article": null, "definite": null, "plural": null, "english": "to hire", "type": "verb", "level": "B2", "example": {"swedish": "Företaget ska anställa tio nya säljare.", "english": "The company is going to hire ten new salespeople."}},
    {"id": "uppsagning", "swedish": "uppsägning", "article": "en", "definite": "uppsägningen", "plural": "uppsägningar", "english": "notice of termination", "type": "noun", "level": "B2", "example": {"swedish": "Uppsägningen kom som en chock för alla.", "english": "The termination came as a shock to everyone."}},
    {"id": "fackforbund", "swedish": "fackförbund", "article": "ett", "definite": "fackförbundet", "plural": "fackförbund", "english": "trade union", "type": "noun", "level": "B2", "example": {"swedish": "Han gick med i ett fackförbund direkt.", "english": "He joined a trade union straight away."}},
    {"id": "konkurrens", "swedish": "konkurrens", "article": "en", "definite": "konkurrensen", "plural": null, "english": "competition", "type": "noun", "level": "B2", "example": {"swedish": "Konkurrensen om jobben är hård.", "english": "The competition for the jobs is tough."}},
    {"id": "forhandla", "swedish": "förhandla", "article": null, "definite": null, "plural": null, "english": "to negotiate", "type": "verb", "level": "B2", "example": {"swedish": "Vi måste förhandla om lönen.", "english": "We have to negotiate the salary."}},
    {"id": "kompetens", "swedish": "kompetens", "article": "en", "definite": "kompetensen", "plural": "kompetenser", "english": "skill / competence", "type": "noun", "level": "B2", "example": {"swedish": "Hon har rätt kompetens för tjänsten.", "english": "She has the right skills for the position."}},
    {"id": "genomfora", "swedish": "genomföra", "article": null, "definite": null, "plural": null, "english": "to carry out", "type": "verb", "level": "B2", "example": {"swedish": "Vi genomförde projektet på tre månader.", "english": "We carried out the project in three months."}},
    {"id": "tjanst", "swedish": "tjänst", "article": "en", "definite": "tjänsten", "plural": "tjänster", "english": "position / favor", "type": "noun", "level": "B2", "example": {"swedish": "Jag har sökt en tjänst som projektledare.", "english": "I have applied for a position as project manager."}},
    {"id": "flexibel", "swedish": "flexibel", "article": null, "definite": null, "plural": null, "english": "flexible", "type": "adjective", "level": "B2", "example": {"swedish": "Jag har flexibla arbetstider.", "english": "I have flexible working hours."}},
    {"id": "prioritera", "swedish": "prioritera", "article": null, "definite": null, "plural": null, "english": "to prioritize", "type": "verb", "level": "B2", "example": {"swedish": "Du måste lära dig att prioritera.", "english": "You have to learn to prioritize."}},
    {"id": "arbetsbelastning", "swedish": "arbetsbelastning", "article": "en", "definite": "arbetsbelastningen", "plural": "arbetsbelastningar", "english": "workload", "type": "noun", "level": "B2", "example": {"swedish": "Arbetsbelastningen har ökat under hösten.", "english": "The workload has increased during the autumn."}}
  ]
}
```

<!-- file: src/content/sv/sv-media.json -->
```json
{
  "id": "sv-media",
  "title": "Media & information",
  "icon": "📰",
  "description": "Follow the news and weigh up what you read.",
  "words": [
    {"id": "kalla", "swedish": "källa", "article": "en", "definite": "källan", "plural": "källor", "english": "source", "type": "noun", "level": "B2", "example": {"swedish": "Journalisten vill inte avslöja sin källa.", "english": "The journalist doesn't want to reveal her source."}},
    {"id": "granska", "swedish": "granska", "article": null, "definite": null, "plural": null, "english": "to examine / to scrutinize", "type": "verb", "level": "B2", "example": {"swedish": "Medierna ska granska makten.", "english": "The media are supposed to scrutinize those in power."}},
    {"id": "trovardig", "swedish": "trovärdig", "article": null, "definite": null, "plural": null, "english": "credible", "type": "adjective", "level": "B2", "example": {"swedish": "Det låter inte som en trovärdig förklaring.", "english": "That doesn't sound like a credible explanation."}},
    {"id": "rubrik", "swedish": "rubrik", "article": "en", "definite": "rubriken", "plural": "rubriker", "english": "headline", "type": "noun", "level": "B2", "example": {"swedish": "Rubriken stämde inte med innehållet.", "english": "The headline didn't match the content."}},
    {"id": "sprida", "swedish": "sprida", "article": null, "definite": null, "plural": null, "english": "to spread", "type": "verb", "level": "B2", "example": {"swedish": "Rykten sprids snabbt på nätet.", "english": "Rumors spread quickly online."}},
    {"id": "pastaende", "swedish": "påstående", "article": "ett", "definite": "påståendet", "plural": "påståenden", "english": "claim", "type": "noun", "level": "B2", "example": {"swedish": "Det är ett påstående som saknar bevis.", "english": "It is a claim that lacks evidence."}},
    {"id": "ifragasatta", "swedish": "ifrågasätta", "article": null, "definite": null, "plural": null, "english": "to question", "type": "verb", "level": "B2", "example": {"swedish": "Man bör ifrågasätta det man läser.", "english": "You should question what you read."}},
    {"id": "opartisk", "swedish": "opartisk", "article": null, "definite": null, "plural": null, "english": "impartial", "type": "adjective", "level": "B2", "example": {"swedish": "En domare måste vara opartisk.", "english": "A judge must be impartial."}},
    {"id": "nyhet", "swedish": "nyhet", "article": "en", "definite": "nyheten", "plural": "nyheter", "english": "piece of news", "type": "noun", "level": "B2", "example": {"swedish": "Har du hört den senaste nyheten?", "english": "Have you heard the latest news?"}},
    {"id": "avsloja", "swedish": "avslöja", "article": null, "definite": null, "plural": null, "english": "to reveal", "type": "verb", "level": "B2", "example": {"swedish": "Tidningen avslöjade en stor skandal.", "english": "The newspaper revealed a big scandal."}},
    {"id": "bevis", "swedish": "bevis", "article": "ett", "definite": "beviset", "plural": "bevis", "english": "piece of evidence", "type": "noun", "level": "B2", "example": {"swedish": "Polisen har inga bevis mot honom.", "english": "The police have no evidence against him."}},
    {"id": "vilseleda", "swedish": "vilseleda", "article": null, "definite": null, "plural": null, "english": "to mislead", "type": "verb", "level": "B2", "example": {"swedish": "Reklamen vilseleder konsumenterna.", "english": "The ad misleads consumers."}}
  ]
}
```

<!-- file: src/content/sv/sv-consumption.json -->
```json
{
  "id": "sv-consumption",
  "title": "Consumption & sustainability",
  "icon": "♻️",
  "description": "What we buy, use and throw away.",
  "words": [
    {"id": "konsumtion", "swedish": "konsumtion", "article": "en", "definite": "konsumtionen", "plural": null, "english": "consumption", "type": "noun", "level": "B2", "example": {"swedish": "Vår konsumtion påverkar klimatet.", "english": "Our consumption affects the climate."}},
    {"id": "slosa", "swedish": "slösa", "article": null, "definite": null, "plural": null, "english": "to waste", "type": "verb", "level": "B2", "example": {"swedish": "Han slösar pengar på onödiga saker.", "english": "He wastes money on unnecessary things."}},
    {"id": "begagnad", "swedish": "begagnad", "article": null, "definite": null, "plural": null, "english": "second-hand / used", "type": "adjective", "level": "B2", "example": {"swedish": "Jag köpte en begagnad cykel.", "english": "I bought a second-hand bike."}},
    {"id": "forpackning", "swedish": "förpackning", "article": "en", "definite": "förpackningen", "plural": "förpackningar", "english": "package / packaging", "type": "noun", "level": "B2", "example": {"swedish": "Förpackningen är gjord av återvunnen plast.", "english": "The packaging is made of recycled plastic."}},
    {"id": "avsta", "swedish": "avstå", "article": null, "definite": null, "plural": null, "english": "to refrain / to go without", "type": "verb", "level": "B2", "example": {"swedish": "Hon avstår från att flyga.", "english": "She refrains from flying."}},
    {"id": "resurs", "swedish": "resurs", "article": "en", "definite": "resursen", "plural": "resurser", "english": "resource", "type": "noun", "level": "B2", "example": {"swedish": "Vatten är en begränsad resurs.", "english": "Water is a limited resource."}},
    {"id": "forbruka", "swedish": "förbruka", "article": null, "definite": null, "plural": null, "english": "to use up / to consume", "type": "verb", "level": "B2", "example": {"swedish": "Huset förbrukar väldigt lite energi.", "english": "The house uses very little energy."}},
    {"id": "fornybar", "swedish": "förnybar", "article": null, "definite": null, "plural": null, "english": "renewable", "type": "adjective", "level": "B2", "example": {"swedish": "Sol och vind är förnybara energikällor.", "english": "Sun and wind are renewable energy sources."}},
    {"id": "avfall", "swedish": "avfall", "article": "ett", "definite": "avfallet", "plural": null, "english": "waste", "type": "noun", "level": "B2", "example": {"swedish": "Avfallet sorteras i olika kärl.", "english": "The waste is sorted into different bins."}},
    {"id": "bidra", "swedish": "bidra", "article": null, "definite": null, "plural": null, "english": "to contribute", "type": "verb", "level": "B2", "example": {"swedish": "Alla kan bidra till en bättre miljö.", "english": "Everyone can contribute to a better environment."}},
    {"id": "efterfragan", "swedish": "efterfrågan", "article": "en", "definite": "efterfrågan", "plural": null, "english": "demand", "type": "noun", "level": "B2", "example": {"swedish": "Efterfrågan på elbilar har ökat.", "english": "The demand for electric cars has increased."}},
    {"id": "ersatta", "swedish": "ersätta", "article": null, "definite": null, "plural": null, "english": "to replace", "type": "verb", "level": "B2", "example": {"swedish": "Vi har ersatt plastpåsarna med tygkassar.", "english": "We have replaced the plastic bags with cloth bags."}}
  ]
}
```

<!-- file: src/content/sv/sv-education.json -->
```json
{
  "id": "sv-education",
  "title": "Education & learning",
  "icon": "🎓",
  "description": "Studies, courses and second chances.",
  "words": [
    {"id": "utbildning", "swedish": "utbildning", "article": "en", "definite": "utbildningen", "plural": "utbildningar", "english": "education / degree program", "type": "noun", "level": "B2", "example": {"swedish": "Hon har en utbildning inom ekonomi.", "english": "She has a degree in economics."}},
    {"id": "betyg", "swedish": "betyg", "article": "ett", "definite": "betyget", "plural": "betyg", "english": "grade", "type": "noun", "level": "B2", "example": {"swedish": "Han fick bra betyg i matematik.", "english": "He got good grades in math."}},
    {"id": "anmala-sig", "swedish": "anmäla sig", "article": null, "definite": null, "plural": null, "english": "to sign up", "type": "verb", "level": "B2", "example": {"swedish": "Jag har anmält mig till en kvällskurs.", "english": "I have signed up for an evening course."}},
    {"id": "forelasning", "swedish": "föreläsning", "article": "en", "definite": "föreläsningen", "plural": "föreläsningar", "english": "lecture", "type": "noun", "level": "B2", "example": {"swedish": "Föreläsningen börjar klockan nio.", "english": "The lecture starts at nine o'clock."}},
    {"id": "beharska", "swedish": "behärska", "article": null, "definite": null, "plural": null, "english": "to master", "type": "verb", "level": "B2", "example": {"swedish": "Hon behärskar fyra språk.", "english": "She masters four languages."}},
    {"id": "kunskap", "swedish": "kunskap", "article": "en", "definite": "kunskapen", "plural": "kunskaper", "english": "knowledge", "type": "noun", "level": "B2", "example": {"swedish": "Han har goda kunskaper i svenska.", "english": "He has a good knowledge of Swedish."}},
    {"id": "uppmuntra", "swedish": "uppmuntra", "article": null, "definite": null, "plural": null, "english": "to encourage", "type": "verb", "level": "B2", "example": {"swedish": "Läraren uppmuntrar oss att ställa frågor.", "english": "The teacher encourages us to ask questions."}},
    {"id": "stipendium", "swedish": "stipendium", "article": "ett", "definite": "stipendiet", "plural": "stipendier", "english": "scholarship", "type": "noun", "level": "B2", "example": {"swedish": "Hon fick ett stipendium för att studera utomlands.", "english": "She got a scholarship to study abroad."}},
    {"id": "fordjupa-sig", "swedish": "fördjupa sig", "article": null, "definite": null, "plural": null, "english": "to study in depth", "type": "verb", "level": "B2", "example": {"swedish": "Jag vill fördjupa mig i svensk historia.", "english": "I want to study Swedish history in depth."}},
    {"id": "grundlaggande", "swedish": "grundläggande", "article": null, "definite": null, "plural": null, "english": "basic / fundamental", "type": "adjective", "level": "B2", "example": {"swedish": "Kursen ger grundläggande kunskaper i programmering.", "english": "The course gives basic knowledge of programming."}},
    {"id": "forutsattning", "swedish": "förutsättning", "article": "en", "definite": "förutsättningen", "plural": "förutsättningar", "english": "prerequisite / condition", "type": "noun", "level": "B2", "example": {"swedish": "Bra lärare är en förutsättning för en bra skola.", "english": "Good teachers are a prerequisite for a good school."}},
    {"id": "avbryta", "swedish": "avbryta", "article": null, "definite": null, "plural": null, "english": "to interrupt / to break off", "type": "verb", "level": "B2", "example": {"swedish": "Han avbröt sina studier efter ett år.", "english": "He broke off his studies after a year."}}
  ]
}
```

<!-- file: src/content/sv/sv-wellbeing.json -->
```json
{
  "id": "sv-wellbeing",
  "title": "Mind & wellbeing",
  "icon": "🧘",
  "description": "Stress, rest and balance.",
  "words": [
    {"id": "valmaende", "swedish": "välmående", "article": "ett", "definite": "välmåendet", "plural": null, "english": "wellbeing", "type": "noun", "level": "B2", "example": {"swedish": "Sömn är viktig för vårt välmående.", "english": "Sleep is important for our wellbeing."}},
    {"id": "pafrestande", "swedish": "påfrestande", "article": null, "definite": null, "plural": null, "english": "demanding / stressful", "type": "adjective", "level": "B2", "example": {"swedish": "Det har varit en påfrestande period.", "english": "It has been a stressful period."}},
    {"id": "balans", "swedish": "balans", "article": "en", "definite": "balansen", "plural": "balanser", "english": "balance", "type": "noun", "level": "B2", "example": {"swedish": "Det är svårt att hitta balans mellan jobb och fritid.", "english": "It is hard to find a balance between work and free time."}},
    {"id": "aterhamta-sig", "swedish": "återhämta sig", "article": null, "definite": null, "plural": null, "english": "to recover", "type": "verb", "level": "B2", "example": {"swedish": "Kroppen behöver tid att återhämta sig.", "english": "The body needs time to recover."}},
    {"id": "angest", "swedish": "ångest", "article": "en", "definite": "ångesten", "plural": null, "english": "anxiety", "type": "noun", "level": "B2", "example": {"swedish": "Många unga lider av ångest.", "english": "Many young people suffer from anxiety."}},
    {"id": "hantera", "swedish": "hantera", "article": null, "definite": null, "plural": null, "english": "to handle / to cope with", "type": "verb", "level": "B2", "example": {"swedish": "Hur hanterar du stress?", "english": "How do you cope with stress?"}},
    {"id": "somnbrist", "swedish": "sömnbrist", "article": "en", "definite": "sömnbristen", "plural": null, "english": "lack of sleep", "type": "noun", "level": "B2", "example": {"swedish": "Sömnbrist gör det svårare att koncentrera sig.", "english": "Lack of sleep makes it harder to concentrate."}},
    {"id": "varva-ner", "swedish": "varva ner", "article": null, "definite": null, "plural": null, "english": "to wind down", "type": "verb", "level": "B2", "example": {"swedish": "Jag varvar ner med en bok på kvällen.", "english": "I wind down with a book in the evening."}},
    {"id": "grans", "swedish": "gräns", "article": "en", "definite": "gränsen", "plural": "gränser", "english": "limit / boundary", "type": "noun", "level": "B2", "example": {"swedish": "Man måste lära sig att sätta gränser.", "english": "You have to learn to set boundaries."}},
    {"id": "uppleva", "swedish": "uppleva", "article": null, "definite": null, "plural": null, "english": "to experience", "type": "verb", "level": "B2", "example": {"swedish": "Många upplever att tempot har ökat.", "english": "Many people feel that the pace has increased."}},
    {"id": "avkopplande", "swedish": "avkopplande", "article": null, "definite": null, "plural": null, "english": "relaxing", "type": "adjective", "level": "B2", "example": {"swedish": "En promenad i skogen är avkopplande.", "english": "A walk in the forest is relaxing."}},
    {"id": "bearbeta", "swedish": "bearbeta", "article": null, "definite": null, "plural": null, "english": "to process / to work through", "type": "verb", "level": "B2", "example": {"swedish": "Det tar tid att bearbeta en förlust.", "english": "It takes time to work through a loss."}}
  ]
}
```

<!-- file: src/content/sv/sv-debate.json -->
```json
{
  "id": "sv-debate",
  "title": "Debate",
  "icon": "🗣️",
  "description": "Build an argument and weigh two sides.",
  "words": [
    {"id": "argument", "swedish": "argument", "article": "ett", "definite": "argumentet", "plural": "argument", "english": "argument", "type": "noun", "level": "B2", "example": {"swedish": "Det är ett starkt argument för förslaget.", "english": "That is a strong argument for the proposal."}},
    {"id": "havda", "swedish": "hävda", "article": null, "definite": null, "plural": null, "english": "to claim / to assert", "type": "verb", "level": "B2", "example": {"swedish": "Kritikerna hävdar att reformen är för dyr.", "english": "The critics claim that the reform is too expensive."}},
    {"id": "standpunkt", "swedish": "ståndpunkt", "article": "en", "definite": "ståndpunkten", "plural": "ståndpunkter", "english": "standpoint", "type": "noun", "level": "B2", "example": {"swedish": "Hon ändrade inte sin ståndpunkt.", "english": "She did not change her standpoint."}},
    {"id": "invanda", "swedish": "invända", "article": null, "definite": null, "plural": null, "english": "to object", "type": "verb", "level": "B2", "example": {"swedish": "Mot detta kan man invända att kostnaderna ökar.", "english": "Against this you can object that the costs go up."}},
    {"id": "forslag", "swedish": "förslag", "article": "ett", "definite": "förslaget", "plural": "förslag", "english": "proposal", "type": "noun", "level": "B2", "example": {"swedish": "Regeringen har lagt fram ett nytt förslag.", "english": "The government has put forward a new proposal."}},
    {"id": "instamma", "swedish": "instämma", "article": null, "definite": null, "plural": null, "english": "to agree / to concur", "synonyms": ["hålla med"], "type": "verb", "level": "B2", "example": {"swedish": "Jag instämmer helt i det du säger.", "english": "I fully agree with what you say."}},
    {"id": "nackdel", "swedish": "nackdel", "article": "en", "definite": "nackdelen", "plural": "nackdelar", "english": "disadvantage", "type": "noun", "level": "B2", "example": {"swedish": "Den största nackdelen är priset.", "english": "The biggest disadvantage is the price."}},
    {"id": "fordel", "swedish": "fördel", "article": "en", "definite": "fördelen", "plural": "fördelar", "english": "advantage", "type": "noun", "level": "B2", "example": {"swedish": "En fördel med tåget är att man kan arbeta under resan.", "english": "One advantage of the train is that you can work during the journey."}},
    {"id": "overtyga", "swedish": "övertyga", "article": null, "definite": null, "plural": null, "english": "to convince", "type": "verb", "level": "B2", "example": {"swedish": "Han lyckades övertyga hela styrelsen.", "english": "He managed to convince the whole board."}},
    {"id": "a-andra-sidan", "swedish": "å andra sidan", "article": null, "definite": null, "plural": null, "english": "on the other hand", "synonyms": ["däremot"], "type": "phrase", "level": "B2", "example": {"swedish": "Bilen är bekväm. Å andra sidan är den dyr.", "english": "The car is comfortable. On the other hand, it is expensive."}},
    {"id": "foljaktligen", "swedish": "följaktligen", "article": null, "definite": null, "plural": null, "english": "consequently", "type": "adverb", "level": "B2", "example": {"swedish": "Priserna steg, och följaktligen minskade försäljningen.", "english": "Prices rose, and consequently sales fell."}},
    {"id": "ta-stallning", "swedish": "ta ställning", "article": null, "definite": null, "plural": null, "english": "to take a stand", "type": "verb", "level": "B2", "example": {"swedish": "Det är dags att ta ställning i frågan.", "english": "It is time to take a stand on the issue."}}
  ]
}
```
