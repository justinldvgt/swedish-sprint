import { createFileRoute } from "@tanstack/react-router";
import { Volume2 } from "lucide-react";
import { useState, type FormEvent } from "react";

import { PageHeader, Panel } from "@/components/app-shell";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { words } from "@/data/words";
import { useProgress } from "@/hooks/use-progress";
import { addXp } from "@/lib/progress";
import { speakSwedish } from "@/lib/speech";
import { similarity } from "@/lib/text";

export const Route = createFileRoute("/_authenticated/listen")({
  head: () => ({
    meta: [
      { title: "Listening — Lagom" },
      { name: "description", content: "Swedish dictation: hear a sentence and type what you heard." },
      { property: "og:title", content: "Listening — Lagom" },
      { property: "og:description", content: "Swedish dictation: hear a sentence and type what you heard." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: ListenPage,
});

function ListenPage() {
  const { today, update } = useProgress();
  const [index, setIndex] = useState(() => Math.floor(Math.random() * words.length));
  const [typed, setTyped] = useState("");
  const [score, setScore] = useState<number | null>(null);
  const word = words[index % words.length];
  if (!word) return null;
  const sentence = word.exampleSv;
  const xp = score === null ? 0 : score >= 0.9 ? 8 : score >= 0.6 ? 3 : 0;

  function check(event: FormEvent) {
    event.preventDefault();
    const result = similarity(sentence, typed);
    setScore(result);
    const gained = result >= 0.9 ? 8 : result >= 0.6 ? 3 : 0;
    update((s) => addXp({ ...s, listened: s.listened + 1 }, gained, today));
  }

  return (
    <>
      <PageHeader eyebrow="Hörförståelse" title="Listening">
        Play the sentence, then type exactly what you hear. Capital letters and punctuation don't count.
      </PageHeader>

      <Panel>
        <div className="flex flex-wrap gap-2">
          <Button className="h-11 rounded-full px-6" onClick={() => speakSwedish(sentence)}>
            <Volume2 aria-hidden="true" />
            Play sentence
          </Button>
          <Button variant="outline" className="h-11 rounded-full px-6" onClick={() => speakSwedish(sentence, 0.65)}>
            Play slowly
          </Button>
        </div>

        <form onSubmit={check} className="mt-6">
          <label htmlFor="heard" className="font-medium">
            What did you hear?
          </label>
          <div className="mt-2 flex gap-2">
            <Input
              id="heard"
              lang="sv"
              autoComplete="off"
              autoCapitalize="off"
              spellCheck={false}
              className="h-11 text-base"
              value={typed}
              disabled={score !== null}
              onChange={(e) => setTyped(e.target.value)}
            />
            {score === null ? (
              <Button type="submit" className="h-11" disabled={typed.trim() === ""}>
                Check
              </Button>
            ) : null}
          </div>
        </form>

        {score !== null ? (
          <div className="mt-6 border-t pt-5" role="status">
            <p className={score >= 0.9 ? "font-semibold text-success" : "font-semibold text-destructive"}>
              {Math.round(score * 100)}% of the words right{xp > 0 ? ` · +${xp} XP` : ""}
            </p>
            <p className="mt-3 text-xl font-medium" lang="sv">
              {sentence}
            </p>
            <p className="text-muted-foreground">{word.exampleEn}</p>
            <Button
              className="mt-5 h-11 rounded-full px-6"
              autoFocus
              onClick={() => {
                setIndex((i) => i + 1 + Math.floor(Math.random() * 7));
                setTyped("");
                setScore(null);
              }}
            >
              Next sentence
            </Button>
          </div>
        ) : null}
      </Panel>

      <p className="mt-4 text-sm text-muted-foreground">
        The voice comes from your device. If you hear nothing or the accent sounds wrong, add a Swedish voice
        in your device's speech settings.
      </p>
    </>
  );
}
