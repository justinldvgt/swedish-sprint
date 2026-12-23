import { Link, createFileRoute } from "@tanstack/react-router";
import { ArrowRight, BookOpen, Headphones, Layers, Mic, Milestone, PenLine } from "lucide-react";

import { PageHeader, Panel } from "@/components/app-shell";
import { Progress } from "@/components/ui/progress";
import { grammarTopics } from "@/data/grammar";
import { b2Path } from "@/data/path";
import { readings } from "@/data/readings";
import { wordIds, wordIdsByTheme } from "@/data/words";
import { useProgress } from "@/hooks/use-progress";
import {
  DAILY_GOAL,
  GRAMMAR_PASS,
  LEARNED_BOX,
  buildSession,
  currentStreak,
  unitProgress,
  xpToday,
} from "@/lib/progress";

export const Route = createFileRoute("/_authenticated/today")({
  head: () => ({
    meta: [
      { title: "Today's plan — Lagom" },
      { name: "description", content: "Your daily Swedish plan: words due, the next grammar lesson and a text to read." },
      { property: "og:title", content: "Today's plan — Lagom" },
      { property: "og:description", content: "Your daily Swedish plan: words due, the next grammar lesson and a text to read." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: Today,
});

function Today() {
  const { state, today } = useProgress();
  const earned = xpToday(state, today);
  const streak = currentStreak(state, today);
  const wordsWaiting = buildSession(wordIds, state.cards, today).length;
  const learned = Object.values(state.cards).filter((c) => c.box >= LEARNED_BOX).length;
  const grammarDone = grammarTopics.filter((t) => (state.grammar[t.id] ?? 0) >= GRAMMAR_PASS).length;
  const readingsDone = readings.filter((r) => state.readings[r.id] !== undefined).length;
  const nextTopic = grammarTopics.find((t) => (state.grammar[t.id] ?? 0) < GRAMMAR_PASS);
  const nextReading = readings.find((r) => state.readings[r.id] === undefined);
  const course = Math.round(
    (learned / wordIds.length) * 50 +
      (grammarDone / grammarTopics.length) * 30 +
      (readingsDone / readings.length) * 20,
  );

  const nextStep = b2Path.findIndex(
    (unit) =>
      !unitProgress(
        { wordIds: wordIdsByTheme.get(unit.theme) ?? [], grammarId: unit.grammarId, readingId: unit.readingId },
        state,
      ).complete,
  );
  const nextUnit = b2Path[nextStep];

  const plan = [
    { to: "/path", icon: Milestone, name: "B1 → B2 path", detail: nextUnit ? `Step ${nextStep + 1} of ${b2Path.length}: ${nextUnit.title}` : "All steps complete" },
    { to: "/words", icon: Layers, name: "Words", detail: wordsWaiting > 0 ? `${wordsWaiting} waiting for you` : "All caught up for today" },
    { to: "/grammar", icon: PenLine, name: "Grammar", detail: nextTopic ? `Next: ${nextTopic.title}` : "All topics passed" },
    { to: "/reading", icon: BookOpen, name: "Reading", detail: nextReading ? `Next: ${nextReading.title}` : "All texts read" },
    { to: "/listen", icon: Headphones, name: "Listening", detail: `${state.listened} practised so far` },
    { to: "/speak", icon: Mic, name: "Speaking", detail: `${state.spoken} practised so far` },
  ] as const;

  return (
    <>
      <PageHeader eyebrow="Hej!" title="Dags för svenska">
        {streak > 0
          ? `You're on a ${streak}-day streak. Earn ${DAILY_GOAL} XP today to make it count.`
          : `Earn ${DAILY_GOAL} XP today to start a streak.`}
      </PageHeader>

      <div className="grid gap-4 md:grid-cols-2">
        <Panel>
          <h2 className="text-lg font-semibold">Today's goal</h2>
          <p className="mt-3 font-display text-5xl font-semibold tabular-nums text-primary">
            {earned}
            <span className="text-2xl text-muted-foreground"> / {DAILY_GOAL} XP</span>
          </p>
          <Progress
            className="mt-4 h-3"
            value={Math.min(100, (earned / DAILY_GOAL) * 100)}
            aria-label="Today's goal"
          />
          <p className="mt-3 text-sm text-muted-foreground">
            {earned >= DAILY_GOAL ? "Bra jobbat! Goal reached." : "About fifteen minutes of practice."}
          </p>
        </Panel>

        <Panel>
          <h2 className="text-lg font-semibold">Course progress</h2>
          <p className="mt-3 font-display text-5xl font-semibold tabular-nums text-primary">{course}%</p>
          <Progress className="mt-4 h-3" value={course} aria-label="Course progress" />
          <p className="mt-3 text-sm text-muted-foreground">
            {learned} of {wordIds.length} words learned · {grammarDone} of {grammarTopics.length} grammar
            topics · {readingsDone} of {readings.length} texts
          </p>
        </Panel>
      </div>

      <h2 className="mt-10 text-2xl font-semibold">Today's plan</h2>
      <ul className="mt-4 grid gap-3">
        {plan.map(({ to, icon: Icon, name, detail }) => (
          <li key={to}>
            <Link
              to={to}
              className="grid grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-4 rounded-2xl border bg-card p-4 shadow-card transition-colors hover:border-primary"
            >
              <span className="flex size-11 items-center justify-center rounded-xl bg-secondary text-primary">
                <Icon className="size-5" aria-hidden="true" />
              </span>
              <span className="min-w-0">
                <span className="block font-semibold">{name}</span>
                <span className="block truncate text-sm text-muted-foreground">{detail}</span>
              </span>
              <ArrowRight className="size-5 shrink-0 text-muted-foreground" aria-hidden="true" />
            </Link>
          </li>
        ))}
      </ul>
    </>
  );
}
