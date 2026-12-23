import { Link, createFileRoute, useNavigate } from "@tanstack/react-router";
import { BookOpen, Headphones, Layers, Mic, Milestone, PenLine } from "lucide-react";
import { useEffect } from "react";

import { Wordmark } from "@/components/app-shell";
import { Button } from "@/components/ui/button";
import { useAuth } from "@/hooks/use-auth";

const title = "Lagom — Swedish from A2 to B1, a little every day";
const description =
  "Fifteen focused minutes a day: B1 words on a memory schedule, the grammar that trips up A2 learners, short texts, dictation and speaking practice.";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

const parts = [
  { icon: Layers, name: "Words", text: "167 B1 and B2 words that return just before you'd forget them." },
  { icon: PenLine, name: "Grammar", text: "Word order, sin/sitt, the s-passive: the eight things that hold A2 back." },
  { icon: Milestone, name: "B1 → B2 path", text: "Six themed steps, each with new words, a grammar topic and a text." },
  { icon: BookOpen, name: "Reading", text: "Short texts about life in Sweden, with questions and a glossary." },
  { icon: Headphones, name: "Listening", text: "Hear a sentence, type what you heard." },
  { icon: Mic, name: "Speaking", text: "Say it out loud and see how much was understood." },
];

function Index() {
  const { user } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    if (user) void navigate({ to: "/today", replace: true });
  }, [user, navigate]);

  return (
    <div className="min-h-screen bg-background">
      <header className="mx-auto flex h-16 max-w-5xl items-center justify-between px-4">
        <Wordmark />
        <Button asChild variant="ghost">
          <Link to="/auth">Sign in</Link>
        </Button>
      </header>

      <main className="mx-auto max-w-5xl px-4 pb-20">
        <section className="grid items-center gap-10 py-12 md:grid-cols-[1.1fr_0.9fr] md:py-20">
          <div>
            <p className="text-sm font-semibold uppercase tracking-widest text-primary">
              Svenska · A2 → B1 → B2
            </p>
            <h1 className="mt-3 text-5xl font-semibold leading-[1.05] sm:text-6xl">
              Swedish that sticks, in fifteen minutes a day.
            </h1>
            <p className="mt-5 max-w-xl text-lg text-muted-foreground">{description}</p>
            <Button asChild size="lg" className="mt-8 h-12 rounded-full px-8 text-base">
              <Link to="/auth">Start learning</Link>
            </Button>
          </div>

          <div className="relative mx-auto w-full max-w-sm" aria-hidden="true">
            <div className="absolute inset-0 translate-x-3 translate-y-3 rounded-3xl bg-sun" />
            <div className="relative rounded-3xl border-2 border-foreground bg-card p-7">
              <p className="text-xs font-semibold uppercase tracking-widest text-muted-foreground">
                Today's word
              </p>
              <p className="mt-3 font-display text-4xl font-semibold text-primary">att orka</p>
              <p className="mt-1 text-muted-foreground">to have the energy to</p>
              <p className="mt-6 border-l-4 border-sun pl-4 text-lg">
                Jag orkar inte gå ut i kväll.
              </p>
            </div>
          </div>
        </section>

        <section aria-labelledby="parts-heading">
          <h2 id="parts-heading" className="text-2xl font-semibold">
            Five kinds of practice, one path to B2
          </h2>
          <ul className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {parts.map(({ icon: Icon, name, text }) => (
              <li key={name} className="rounded-2xl border bg-card p-5 shadow-card">
                <Icon className="size-6 text-primary" aria-hidden="true" />
                <h3 className="mt-3 text-lg font-semibold">{name}</h3>
                <p className="mt-1 text-sm text-muted-foreground">{text}</p>
              </li>
            ))}
          </ul>
        </section>
      </main>
    </div>
  );
}
