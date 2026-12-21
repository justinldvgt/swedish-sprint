import { Link, createFileRoute } from "@tanstack/react-router";
import { useState } from "react";

import { PageHeader, Panel } from "@/components/app-shell";
import { ChoiceQuestion } from "@/components/quiz";
import { Button } from "@/components/ui/button";
import { grammarById } from "@/data/grammar";
import { useProgress } from "@/hooks/use-progress";
import { addXp } from "@/lib/progress";

export const Route = createFileRoute("/_authenticated/grammar/$topicId")({
  head: () => ({
    meta: [
      { title: "Grammar lesson — Lagom" },
      { name: "description", content: "A short Swedish grammar lesson with examples and a quiz." },
      { property: "og:title", content: "Grammar lesson — Lagom" },
      { property: "og:description", content: "A short Swedish grammar lesson with examples and a quiz." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: GrammarTopicPage,
});

const XP_PER_ANSWER = 5;

function GrammarTopicPage() {
  const { topicId } = Route.useParams();
  const topic = grammarById.get(topicId);
  const { today, update } = useProgress();
  const [attempt, setAttempt] = useState(0);
  const [index, setIndex] = useState(0);
  const [answered, setAnswered] = useState(false);
  const [right, setRight] = useState(0);

  if (!topic) {
    return (
      <Panel className="text-center">
        <h1 className="text-2xl font-semibold">That lesson doesn't exist</h1>
        <Button asChild className="mt-4">
          <Link to="/grammar">All grammar topics</Link>
        </Button>
      </Panel>
    );
  }

  const question = topic.questions[index];
  const total = topic.questions.length;
  const score = Math.round((right / total) * 100);

  function onAnswer(correct: boolean) {
    const nowRight = right + (correct ? 1 : 0);
    setRight(nowRight);
    setAnswered(true);
    const finished = index === total - 1;
    const finalScore = Math.round((nowRight / total) * 100);
    update((s) => {
      const withXp = addXp(s, correct ? XP_PER_ANSWER : 0, today);
      if (!finished || (withXp.grammar[topicId] ?? -1) >= finalScore) return withXp;
      return { ...withXp, grammar: { ...withXp.grammar, [topicId]: finalScore } };
    });
  }

  return (
    <>
      <PageHeader eyebrow="Grammatik" title={topic.title}>
        {topic.summary}
      </PageHeader>

      <div className="grid gap-4 lg:grid-cols-2">
        <Panel>
          <h2 className="text-lg font-semibold">The rule</h2>
          <ul className="mt-3 grid gap-2">
            {topic.rules.map((rule) => (
              <li key={rule} className="border-l-4 border-sun pl-3">
                {rule}
              </li>
            ))}
          </ul>
          <h3 className="mt-6 text-lg font-semibold">Examples</h3>
          <ul className="mt-3 grid gap-3">
            {topic.examples.map((example) => (
              <li key={example.sv}>
                <p className="font-medium" lang="sv">
                  {example.sv}
                </p>
                <p className="text-sm text-muted-foreground">{example.en}</p>
              </li>
            ))}
          </ul>
        </Panel>

        <Panel>
          {question ? (
            <>
              <p className="text-sm font-semibold text-muted-foreground">
                Question {index + 1} of {total}
              </p>
              <div className="mt-2">
                <ChoiceQuestion
                  key={`${attempt}-${index}`}
                  prompt={question.prompt}
                  options={question.options}
                  why={question.why}
                  onAnswer={onAnswer}
                />
              </div>
              {answered ? (
                <Button
                  className="mt-5 h-11 rounded-full px-6"
                  autoFocus
                  onClick={() => {
                    setIndex((i) => i + 1);
                    setAnswered(false);
                  }}
                >
                  {index === total - 1 ? "See result" : "Next"}
                </Button>
              ) : null}
            </>
          ) : (
            <div className="text-center" role="status">
              <p className="font-display text-6xl font-semibold text-primary">{score}%</p>
              <h2 className="mt-2 text-xl font-semibold">
                {score >= 80 ? "Topic passed. Bra jobbat!" : "Almost there"}
              </h2>
              <p className="mt-1 text-muted-foreground">
                {right} of {total} correct · +{right * XP_PER_ANSWER} XP
              </p>
              <div className="mt-5 flex flex-wrap justify-center gap-2">
                <Button
                  variant="outline"
                  onClick={() => {
                    setAttempt((a) => a + 1);
                    setIndex(0);
                    setRight(0);
                    setAnswered(false);
                  }}
                >
                  Try again
                </Button>
                <Button asChild>
                  <Link to="/grammar">All topics</Link>
                </Button>
              </div>
            </div>
          )}
        </Panel>
      </div>
    </>
  );
}
