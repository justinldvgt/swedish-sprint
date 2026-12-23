import { Link, createFileRoute } from "@tanstack/react-router";
import { CheckCircle2 } from "lucide-react";

import { PageHeader } from "@/components/app-shell";
import { b1Readings, b2Readings, type Reading } from "@/data/readings";
import { useProgress } from "@/hooks/use-progress";

export const Route = createFileRoute("/_authenticated/reading/")({
  head: () => ({
    meta: [
      { title: "Reading — Lagom" },
      { name: "description", content: "Short Swedish texts about life in Sweden, with a glossary and questions." },
      { property: "og:title", content: "Reading — Lagom" },
      { property: "og:description", content: "Short Swedish texts about life in Sweden, with a glossary and questions." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: ReadingList,
});

function ReadingList() {
  const { state } = useProgress();
  return (
    <>
      <PageHeader eyebrow="Läsning" title="Reading">
        Short texts that get a little harder each time. Read, then answer three questions.
      </PageHeader>
      <TextList title="A2 → B1" texts={b1Readings} scores={state.readings} />
      <TextList title="B1 → B2" texts={b2Readings} scores={state.readings} />
    </>
  );
}

function TextList({ title, texts, scores }: { title: string; texts: Reading[]; scores: Record<string, number> }) {
  return (
    <section className="mt-8 first-of-type:mt-0">
      <h2 className="mb-3 text-sm font-semibold uppercase tracking-widest text-muted-foreground">{title}</h2>
      <ul className="grid gap-3 sm:grid-cols-2">
        {texts.map((text) => {
          const score = scores[text.id];
          return (
            <li key={text.id}>
              <Link
                to="/reading/$textId"
                params={{ textId: text.id }}
                className="block h-full rounded-2xl border bg-card p-5 shadow-card transition-colors hover:border-primary"
              >
                <div className="flex items-center justify-between gap-3 text-sm">
                  <span className="rounded-full bg-sun px-2.5 py-0.5 font-semibold text-sun-foreground">
                    {text.level}
                  </span>
                  {score !== undefined ? (
                    <span className="flex items-center gap-1 font-semibold text-success">
                      <CheckCircle2 className="size-4" aria-hidden="true" />
                      {score} of {text.questions.length}
                    </span>
                  ) : (
                    <span className="text-muted-foreground">{text.minutes} min</span>
                  )}
                </div>
                <h3 className="mt-3 text-xl font-semibold" lang="sv">
                  {text.title}
                </h3>
              </Link>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
