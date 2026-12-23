import { Link, createFileRoute } from "@tanstack/react-router";
import { BookOpen, CheckCircle2, Circle, Layers, PenLine } from "lucide-react";
import type { ReactNode } from "react";

import { PageHeader, Panel } from "@/components/app-shell";
import { Progress } from "@/components/ui/progress";
import { b1GrammarTopics, grammarById } from "@/data/grammar";
import { b2Path } from "@/data/path";
import { b1Readings, readingById } from "@/data/readings";
import { b1Words, wordIdsByTheme } from "@/data/words";
import { useProgress } from "@/hooks/use-progress";
import { GRAMMAR_PASS, LEARNED_BOX, unitProgress } from "@/lib/progress";

const description =
  "A step-by-step Swedish path from B1 to B2: six themes, each with new words, a grammar topic and a text.";

export const Route = createFileRoute("/_authenticated/path")({
  head: () => ({
    meta: [
      { title: "B1 to B2 path — Lagom" },
      { name: "description", content: description },
      { property: "og:title", content: "B1 to B2 path — Lagom" },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: PathPage,
});

const stepClass =
  "grid grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-3 rounded-xl border bg-background px-3 py-2.5 transition-colors hover:border-primary";

function StepRow({ done, icon, label, detail }: { done: boolean; icon: ReactNode; label: string; detail: string }) {
  return (
    <>
      <span className="flex size-9 items-center justify-center rounded-lg bg-secondary text-primary">{icon}</span>
      <span className="min-w-0">
        <span className="block truncate font-medium">{label}</span>
        <span className="block truncate text-sm text-muted-foreground">{detail}</span>
      </span>
      {done ? (
        <CheckCircle2 className="size-5 shrink-0 text-success" aria-label="Done" />
      ) : (
        <Circle className="size-5 shrink-0 text-muted-foreground/50" aria-label="Not done yet" />
      )}
    </>
  );
}

function PathPage() {
  const { state } = useProgress();

  const b1Learned = b1Words.filter((w) => (state.cards[w.id]?.box ?? 0) >= LEARNED_BOX).length;
  const b1Grammar = b1GrammarTopics.filter((t) => (state.grammar[t.id] ?? 0) >= GRAMMAR_PASS).length;
  const b1Read = b1Readings.filter((r) => state.readings[r.id] !== undefined).length;
  const foundation = Math.round(
    ((b1Learned / b1Words.length + b1Grammar / b1GrammarTopics.length + b1Read / b1Readings.length) / 3) * 100,
  );

  const units = b2Path.map((unit) => ({
    unit,
    progress: unitProgress(
      { wordIds: wordIdsByTheme.get(unit.theme) ?? [], grammarId: unit.grammarId, readingId: unit.readingId },
      state,
    ),
  }));
  const done = units.filter((u) => u.progress.complete).length;
  const nextId = units.find((u) => !u.progress.complete)?.unit.id;

  return (
    <>
      <PageHeader eyebrow="Din väg" title="From B1 to B2">
        Six steps, each built around one theme: twelve new words, one grammar topic and one text that uses both.
        Work through them in order, or jump to what you need.
      </PageHeader>

      <Panel>
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <h2 className="text-lg font-semibold">Foundation: A2 → B1</h2>
          <p className="text-sm font-semibold tabular-nums text-primary">{foundation}%</p>
        </div>
        <Progress className="mt-3 h-2" value={foundation} aria-label="Foundation progress" />
        <p className="mt-3 text-sm text-muted-foreground">
          {b1Learned} of {b1Words.length} words learned · {b1Grammar} of {b1GrammarTopics.length} grammar topics ·{" "}
          {b1Read} of {b1Readings.length} texts. Keep these going on the Words, Grammar and Reading pages while you
          climb.
        </p>
      </Panel>

      <div className="mt-10 flex flex-wrap items-baseline justify-between gap-2">
        <h2 className="text-2xl font-semibold">B1 → B2</h2>
        <p className="text-sm text-muted-foreground">
          {done} of {units.length} steps complete
        </p>
      </div>

      <ol className="mt-4 grid gap-4">
        {units.map(({ unit, progress }, index) => {
          const topic = grammarById.get(unit.grammarId);
          const text = readingById.get(unit.readingId);
          return (
            <li key={unit.id}>
              <Panel className={unit.id === nextId ? "border-primary" : ""}>
                <div className="grid grid-cols-[minmax(0,1fr)_auto] items-start gap-3">
                  <div className="min-w-0">
                    <p className="text-xs font-semibold uppercase tracking-widest text-muted-foreground">
                      Step {index + 1} · <span lang="sv">{unit.sv}</span>
                    </p>
                    <h3 className="mt-1 text-xl font-semibold">{unit.title}</h3>
                    <p className="mt-1 text-sm text-muted-foreground">{unit.summary}</p>
                  </div>
                  {progress.complete ? (
                    <span className="flex shrink-0 items-center gap-1 text-sm font-semibold text-success">
                      <CheckCircle2 className="size-4" aria-hidden="true" />
                      Complete
                    </span>
                  ) : unit.id === nextId ? (
                    <span className="shrink-0 rounded-full bg-sun px-2.5 py-0.5 text-sm font-semibold text-sun-foreground">
                      Up next
                    </span>
                  ) : null}
                </div>

                <Progress className="mt-4 h-2" value={progress.percent} aria-label={`${unit.title} progress`} />

                <ul className="mt-4 grid gap-2 md:grid-cols-3">
                  <li>
                    <Link to="/words" search={{ unit: unit.id }} className={stepClass}>
                      <StepRow
                        done={progress.wordsDone === progress.wordsTotal}
                        icon={<Layers className="size-4" aria-hidden="true" />}
                        label="Words"
                        detail={`${progress.wordsDone} of ${progress.wordsTotal} practised`}
                      />
                    </Link>
                  </li>
                  {topic ? (
                    <li>
                      <Link to="/grammar/$topicId" params={{ topicId: topic.id }} className={stepClass}>
                        <StepRow
                          done={progress.grammarPassed}
                          icon={<PenLine className="size-4" aria-hidden="true" />}
                          label="Grammar"
                          detail={topic.title}
                        />
                      </Link>
                    </li>
                  ) : null}
                  {text ? (
                    <li>
                      <Link to="/reading/$textId" params={{ textId: text.id }} className={stepClass}>
                        <StepRow
                          done={progress.readingDone}
                          icon={<BookOpen className="size-4" aria-hidden="true" />}
                          label="Reading"
                          detail={text.title}
                        />
                      </Link>
                    </li>
                  ) : null}
                </ul>
              </Panel>
            </li>
          );
        })}
      </ol>
    </>
  );
}
