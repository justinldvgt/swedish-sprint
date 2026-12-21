import { Link, createFileRoute } from "@tanstack/react-router";
import { useState } from "react";

import { PageHeader, Panel } from "@/components/app-shell";
import { ChoiceQuestion, SpeakButton } from "@/components/quiz";
import { Button } from "@/components/ui/button";
import { readingById } from "@/data/readings";
import { useProgress } from "@/hooks/use-progress";
import { addXp } from "@/lib/progress";

export const Route = createFileRoute("/_authenticated/reading/$textId")({
  head: () => ({
    meta: [
      { title: "Reading text — Lagom" },
      { name: "description", content: "A short Swedish text with a glossary and comprehension questions." },
      { property: "og:title", content: "Reading text — Lagom" },
      { property: "og:description", content: "A short Swedish text with a glossary and comprehension questions." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: ReadingPage,
});

const XP_PER_ANSWER = 10;

function ReadingPage() {
  const { textId } = Route.useParams();
  const text = readingById.get(textId);
  const { today, update } = useProgress();
  const [results, setResults] = useState<Record<number, boolean>>({});

  if (!text) {
    return (
      <Panel className="text-center">
        <h1 className="text-2xl font-semibold">That text doesn't exist</h1>
        <Button asChild className="mt-4">
          <Link to="/reading">All texts</Link>
        </Button>
      </Panel>
    );
  }

  const total = text.questions.length;
  const answeredCount = Object.keys(results).length;
  const right = Object.values(results).filter(Boolean).length;

  function onAnswer(index: number, correct: boolean) {
    const next = { ...results, [index]: correct };
    setResults(next);
    const finished = Object.keys(next).length === total;
    const finalRight = Object.values(next).filter(Boolean).length;
    update((s) => {
      const withXp = addXp(s, correct ? XP_PER_ANSWER : 0, today);
      if (!finished || (withXp.readings[textId] ?? -1) >= finalRight) return withXp;
      return { ...withXp, readings: { ...withXp.readings, [textId]: finalRight } };
    });
  }

  return (
    <>
      <PageHeader eyebrow={`Läsning · ${text.level}`} title={text.title} />

      <div className="grid gap-4 lg:grid-cols-[1.4fr_1fr]">
        <Panel>
          <div className="grid gap-5 text-lg leading-relaxed" lang="sv">
            {text.paragraphs.map((paragraph) => (
              <div key={paragraph}>
                <p>{paragraph}</p>
                <div className="mt-2">
                  <SpeakButton text={paragraph} label="Hear this paragraph" />
                </div>
              </div>
            ))}
          </div>
        </Panel>

        <Panel>
          <h2 className="text-lg font-semibold">Glossary</h2>
          <dl className="mt-3 grid gap-2 text-sm">
            {text.glossary.map(([sv, en]) => (
              <div key={sv} className="flex justify-between gap-4 border-b pb-2 last:border-b-0">
                <dt className="font-medium" lang="sv">
                  {sv}
                </dt>
                <dd className="text-right text-muted-foreground">{en}</dd>
              </div>
            ))}
          </dl>
        </Panel>
      </div>

      <h2 className="mt-10 text-2xl font-semibold">Did you understand it?</h2>
      <div className="mt-4 grid gap-4">
        {text.questions.map((question, index) => (
          <Panel key={question.prompt}>
            <ChoiceQuestion
              prompt={question.prompt}
              options={question.options}
              why={question.why}
              onAnswer={(correct) => onAnswer(index, correct)}
            />
          </Panel>
        ))}
      </div>

      {answeredCount === total ? (
        <Panel className="mt-4 text-center">
          <p className="text-xl font-semibold" role="status">
            {right} of {total} correct · +{right * XP_PER_ANSWER} XP
          </p>
          <Button asChild className="mt-4 h-11 rounded-full px-6">
            <Link to="/reading">More texts</Link>
          </Button>
        </Panel>
      ) : null}
    </>
  );
}
