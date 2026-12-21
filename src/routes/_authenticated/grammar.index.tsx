import { Link, createFileRoute } from "@tanstack/react-router";
import { CheckCircle2 } from "lucide-react";

import { PageHeader } from "@/components/app-shell";
import { grammarTopics } from "@/data/grammar";
import { useProgress } from "@/hooks/use-progress";

export const Route = createFileRoute("/_authenticated/grammar/")({
  head: () => ({
    meta: [
      { title: "Grammar — Lagom" },
      { name: "description", content: "Eight Swedish grammar topics that take you from A2 to B1, each with a short quiz." },
      { property: "og:title", content: "Grammar — Lagom" },
      { property: "og:description", content: "Eight Swedish grammar topics that take you from A2 to B1, each with a short quiz." },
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
        Eight topics that separate A2 from B1. Score 80% or more to pass a topic.
      </PageHeader>
      <ul className="grid gap-3 sm:grid-cols-2">
        {grammarTopics.map((topic, index) => {
          const best = state.grammar[topic.id];
          return (
            <li key={topic.id}>
              <Link
                to="/grammar/$topicId"
                params={{ topicId: topic.id }}
                className="block h-full rounded-2xl border bg-card p-5 shadow-card transition-colors hover:border-primary"
              >
                <div className="flex items-start justify-between gap-3">
                  <span className="font-display text-sm font-semibold text-muted-foreground">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  {best !== undefined ? (
                    <span className="flex items-center gap-1 text-sm font-semibold text-success">
                      {best >= 80 ? <CheckCircle2 className="size-4" aria-hidden="true" /> : null}
                      Best: {best}%
                    </span>
                  ) : null}
                </div>
                <h2 className="mt-1 text-xl font-semibold">{topic.title}</h2>
                <p className="mt-1 text-sm text-muted-foreground">{topic.summary}</p>
              </Link>
            </li>
          );
        })}
      </ul>
    </>
  );
}
