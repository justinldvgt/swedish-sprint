import { Link, createFileRoute } from "@tanstack/react-router";
import { CheckCircle2 } from "lucide-react";

import { PageHeader } from "@/components/app-shell";
import { b1GrammarTopics, b2GrammarTopics, type GrammarTopic } from "@/data/grammar";
import { GRAMMAR_PASS } from "@/lib/progress";
import { useProgress } from "@/hooks/use-progress";

export const Route = createFileRoute("/_authenticated/grammar/")({
  head: () => ({
    meta: [
      { title: "Grammar — Lagom" },
      { name: "description", content: "Swedish grammar topics that take you from A2 to B1 and on to B2, each with a short quiz." },
      { property: "og:title", content: "Grammar — Lagom" },
      { property: "og:description", content: "Swedish grammar topics that take you from A2 to B1 and on to B2, each with a short quiz." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: GrammarList,
});

function GrammarList() {
  const { state } = useProgress();
  return (
    <>
      <PageHeader eyebrow="Grammatik" title="Grammar">
        Eight topics that separate A2 from B1, then six that take you towards B2. Score 80% or more to pass a
        topic.
      </PageHeader>
      <TopicList title="A2 → B1" topics={b1GrammarTopics} offset={0} best={state.grammar} />
      <TopicList title="B1 → B2" topics={b2GrammarTopics} offset={b1GrammarTopics.length} best={state.grammar} />
    </>
  );
}

function TopicList({
  title,
  topics,
  offset,
  best: scores,
}: {
  title: string;
  topics: GrammarTopic[];
  offset: number;
  best: Record<string, number>;
}) {
  return (
    <section className="mt-8 first-of-type:mt-0">
      <h2 className="mb-3 text-sm font-semibold uppercase tracking-widest text-muted-foreground">{title}</h2>
      <ul className="grid gap-3 sm:grid-cols-2">
        {topics.map((topic, index) => {
          const best = scores[topic.id];
          return (
            <li key={topic.id}>
              <Link
                to="/grammar/$topicId"
                params={{ topicId: topic.id }}
                className="block h-full rounded-2xl border bg-card p-5 shadow-card transition-colors hover:border-primary"
              >
                <div className="flex items-start justify-between gap-3">
                  <span className="font-display text-sm font-semibold text-muted-foreground">
                    {String(offset + index + 1).padStart(2, "0")}
                  </span>
                  {best !== undefined ? (
                    <span className="flex items-center gap-1 text-sm font-semibold text-success">
                      {best >= GRAMMAR_PASS ? <CheckCircle2 className="size-4" aria-hidden="true" /> : null}
                      Best: {best}%
                    </span>
                  ) : null}
                </div>
                <h3 className="mt-1 text-xl font-semibold">{topic.title}</h3>
                <p className="mt-1 text-sm text-muted-foreground">{topic.summary}</p>
              </Link>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
