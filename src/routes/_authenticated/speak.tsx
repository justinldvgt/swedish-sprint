import { createFileRoute } from "@tanstack/react-router";
import { Mic, Square } from "lucide-react";
import { useEffect, useRef, useState } from "react";

import { PageHeader, Panel } from "@/components/app-shell";
import { SpeakButton } from "@/components/quiz";
import { Button } from "@/components/ui/button";
import { words } from "@/data/words";
import { useProgress } from "@/hooks/use-progress";
import { addXp } from "@/lib/progress";
import { createRecognition, type Recognition } from "@/lib/speech";
import { similarity } from "@/lib/text";

export const Route = createFileRoute("/_authenticated/speak")({
  head: () => ({
    meta: [
      { title: "Speaking — Lagom" },
      { name: "description", content: "Say Swedish sentences out loud and see how much was understood." },
      { property: "og:title", content: "Speaking — Lagom" },
      { property: "og:description", content: "Say Swedish sentences out loud and see how much was understood." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: SpeakPage,
});

function SpeakPage() {
  const { today, update } = useProgress();
  const [index, setIndex] = useState(() => Math.floor(Math.random() * words.length));
  const [supported, setSupported] = useState(true);
  const [recording, setRecording] = useState(false);
  const [heard, setHeard] = useState<string | null>(null);
  const [problem, setProblem] = useState<string | null>(null);
  const recognition = useRef<Recognition | null>(null);

  useEffect(() => {
    const instance = createRecognition();
    recognition.current = instance;
    setSupported(instance !== null);
    return () => instance?.stop();
  }, []);

  const word = words[index % words.length];
  if (!word) return null;
  const sentence = word.exampleSv;
  const score = heard === null ? null : similarity(sentence, heard);

  function finish(transcript: string) {
    setHeard(transcript);
    const gained = similarity(sentence, transcript) >= 0.8 ? 8 : 0;
    update((s) => addXp({ ...s, spoken: s.spoken + 1 }, gained, today));
  }

  function record() {
    const r = recognition.current;
    if (!r) return;
    setProblem(null);
    r.onresult = (event) => finish(event.results[0]?.[0]?.transcript ?? "");
    r.onerror = (event) =>
      setProblem(
        event.error === "not-allowed"
          ? "The microphone is blocked. Allow it in your browser to practise speaking."
          : "Nothing was heard. Try again, a little closer to the microphone.",
      );
    r.onend = () => setRecording(false);
    setRecording(true);
    try {
      r.start();
    } catch {
      setRecording(false);
    }
  }

  function next() {
    setIndex((i) => i + 1 + Math.floor(Math.random() * 7));
    setHeard(null);
    setProblem(null);
  }

  return (
    <>
      <PageHeader eyebrow="Tala" title="Speaking">
        Listen to the sentence, then say it out loud. You pass when at least 80% of the words are understood.
      </PageHeader>

      <Panel>
        <p className="font-display text-2xl font-semibold text-primary sm:text-3xl" lang="sv">
          {sentence}
        </p>
        <p className="mt-1 text-muted-foreground">{word.exampleEn}</p>
        <div className="mt-4">
          <SpeakButton text={sentence} label="Hear it first" />
        </div>

        <div className="mt-6 border-t pt-6">
          {supported ? (
            heard === null ? (
              recording ? (
                <Button variant="destructive" className="h-12 rounded-full px-6" onClick={() => recognition.current?.stop()}>
                  <Square aria-hidden="true" />
                  Listening… tap to stop
                </Button>
              ) : (
                <Button className="h-12 rounded-full px-6" onClick={record}>
                  <Mic aria-hidden="true" />
                  Say it
                </Button>
              )
            ) : null
          ) : (
            <div>
              <p className="text-sm text-muted-foreground">
                This browser can't listen to you, so your pronunciation isn't checked here. Chrome, Edge and
                Safari can. You can still practise by repeating after the voice.
              </p>
              <Button variant="outline" className="mt-3" onClick={next}>
                Next sentence
              </Button>
            </div>
          )}

          {problem ? (
            <p className="mt-3 text-sm text-destructive" role="alert">
              {problem}
            </p>
          ) : null}

          {heard !== null && score !== null ? (
            <div role="status">
              <p className={score >= 0.8 ? "font-semibold text-success" : "font-semibold text-destructive"}>
                {Math.round(score * 100)}% understood{score >= 0.8 ? " · +8 XP" : ""}
              </p>
              <p className="mt-2 text-sm text-muted-foreground">What was heard:</p>
              <p className="text-lg" lang="sv">
                {heard === "" ? "(nothing)" : heard}
              </p>
              <div className="mt-5 flex flex-wrap gap-2">
                <Button variant="outline" className="h-11 rounded-full px-6" onClick={() => setHeard(null)}>
                  Try again
                </Button>
                <Button className="h-11 rounded-full px-6" onClick={next}>
                  Next sentence
                </Button>
              </div>
            </div>
          ) : null}
        </div>
      </Panel>
    </>
  );
}
