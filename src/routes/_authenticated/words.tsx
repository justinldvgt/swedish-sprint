import { Link, createFileRoute } from "@tanstack/react-router";
import { useMemo, useState, type FormEvent } from "react";

import { PageHeader, Panel } from "@/components/app-shell";
import { ChoiceQuestion, SpeakButton } from "@/components/quiz";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Progress } from "@/components/ui/progress";
import { pathUnitById, type PathUnit } from "@/data/path";
import { wordById, wordIds, wordIdsByTheme, words, type Word } from "@/data/words";
import { useProgress } from "@/hooks/use-progress";
import { LEARNED_BOX, addXp, buildSession, gradeCard } from "@/lib/progress";
import { answerMatches, seededShuffle } from "@/lib/text";

export const Route = createFileRoute("/_authenticated/words")({
  validateSearch: (search: Record<string, unknown>): { unit?: string } => {
    const unit = search["unit"];
    return typeof unit === "string" && unit ? { unit } : {};
  },
  head: () => ({
    meta: [
      { title: "Words — Lagom" },
      { name: "description", content: "Practise B1 and B2 Swedish words on a memory schedule that brings each one back just in time." },
      { property: "og:title", content: "Words — Lagom" },
      { property: "og:description", content: "Practise B1 and B2 Swedish words on a memory schedule that brings each one back just in time." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: WordsPage,
});

const XP_PER_WORD = 5;

function WordsPage() {
  const { unit: unitId } = Route.useSearch();
  const unit = unitId ? pathUnitById.get(unitId) : undefined;
  const ids = unit ? (wordIdsByTheme.get(unit.theme) ?? []) : wordIds;
  return <WordsSession key={unit?.id ?? "all"} ids={ids} unit={unit} />;
}

function WordsSession({ ids, unit }: { ids: string[]; unit: PathUnit | undefined }) {
  const { state, today } = useProgress();
  // A path step introduces all of its words in one round.
  const session = () => buildSession(ids, state.cards, today, unit ? ids.length : undefined);
  const [round, setRound] = useState(0);
  const [queue, setQueue] = useState<string[]>(session);
  const [total, setTotal] = useState(queue.length);
  const [earned, setEarned] = useState(0);
  const learned = ids.filter((id) => (state.cards[id]?.box ?? 0) >= LEARNED_BOX).length;

  function restart() {
    const next = session();
    setQueue(next);
    setTotal(next.length);
    setEarned(0);
    setRound((r) => r + 1);
  }

  const currentId = queue[0];
  const word = currentId ? wordById.get(currentId) : undefined;

  return (
    <>
      <PageHeader eyebrow="Ordförråd" title={unit ? `Words: ${unit.title}` : "Words"}>
        {learned} of {ids.length} words learned. New words start as a choice; once you know them, you type
        the Swedish yourself.
      </PageHeader>

      {word ? (
        <>
          <Progress
            className="mb-4 h-2"
            value={total === 0 ? 0 : ((total - queue.length) / total) * 100}
            aria-label="Round progress"
          />
          <WordCard
            key={`${round}-${word.id}-${queue.length}`}
            word={word}
            onDone={(correct) => {
              if (correct) setEarned((e) => e + XP_PER_WORD);
              setQueue((q) => (correct ? q.slice(1) : [...q.slice(1), word.id]));
            }}
          />
        </>
      ) : (
        <Panel className="text-center">
          <h2 className="text-2xl font-semibold">
            {total > 0 ? "Round finished. Bra jobbat!" : "Nothing waiting right now"}
          </h2>
          <p className="mt-2 text-muted-foreground">
            {total > 0
              ? `You earned ${earned} XP. The words come back when it's time to refresh them.`
              : unit
                ? "You have seen every word in this step and none is due yet."
                : "You have seen every word and none is due yet. Come back tomorrow."}
          </p>
          <div className="mt-5 flex flex-wrap justify-center gap-3">
            {session().length > 0 ? (
              <Button className="h-11 rounded-full px-6" onClick={restart}>
                Practise more words
              </Button>
            ) : null}
            {unit ? (
              <Button asChild variant="outline" className="h-11 rounded-full px-6">
                <Link to="/path">Back to the path</Link>
              </Button>
            ) : null}
          </div>
        </Panel>
      )}
    </>
  );
}

function WordCard({ word, onDone }: { word: Word; onDone: (correct: boolean) => void }) {
  const { state, today, update } = useProgress();
  // Decide the exercise once, from how well the word was known when the card appeared.
  const [startBox] = useState(() => state.cards[word.id]?.box);
  const [step, setStep] = useState<"intro" | "question" | "result">(
    startBox === undefined ? "intro" : "question",
  );
  const [correct, setCorrect] = useState(false);
  const [typed, setTyped] = useState("");

  const options = useMemo(() => {
    const others = seededShuffle(
      words.filter((w) => w.id !== word.id && w.en !== word.en),
      word.id,
    )
      .slice(0, 3)
      .map((w) => w.en);
    return [word.en, ...others];
  }, [word]);

  function answer(isCorrect: boolean) {
    setCorrect(isCorrect);
    setStep("result");
    update((s) =>
      addXp(
        { ...s, cards: { ...s.cards, [word.id]: gradeCard(s.cards[word.id], isCorrect ? "good" : "again", today) } },
        isCorrect ? XP_PER_WORD : 0,
        today,
      ),
    );
  }

  function submitTyped(event: FormEvent) {
    event.preventDefault();
    answer(answerMatches(word.sv, typed));
  }

  const typing = (startBox ?? 0) >= 2;

  return (
    <Panel>
      <p className="text-xs font-semibold uppercase tracking-widest text-muted-foreground">{word.theme}</p>

      {step === "intro" ? (
        <>
          <p className="mt-1 text-sm font-semibold text-primary">New word</p>
          <WordDetails word={word} />
          <Button className="mt-6 h-11 rounded-full px-6" onClick={() => setStep("question")}>
            Got it, test me
          </Button>
        </>
      ) : null}

      {step !== "intro" && !typing ? (
        <div className="mt-3">
          <ChoiceQuestion prompt={`What does "${word.sv}" mean?`} options={options} onAnswer={answer} />
        </div>
      ) : null}

      {step !== "intro" && typing ? (
        <form onSubmit={submitTyped} className="mt-3">
          <label htmlFor="answer" className="text-lg font-medium sm:text-xl">
            How do you say "{word.en}" in Swedish?
          </label>
          <div className="mt-4 flex gap-2">
            <Input
              id="answer"
              autoFocus
              autoComplete="off"
              autoCapitalize="off"
              spellCheck={false}
              lang="sv"
              className="h-11 text-base"
              value={typed}
              disabled={step === "result"}
              onChange={(e) => setTyped(e.target.value)}
            />
            {step === "question" ? (
              <Button type="submit" className="h-11">
                Check
              </Button>
            ) : null}
          </div>
        </form>
      ) : null}

      {step === "result" ? (
        <div className="mt-5 border-t pt-5" role="status">
          <p className={correct ? "font-semibold text-success" : "font-semibold text-destructive"}>
            {correct ? `Rätt! +${XP_PER_WORD} XP` : "Not yet. You'll see this one again in a moment."}
          </p>
          <WordDetails word={word} />
          <Button className="mt-6 h-11 rounded-full px-6" autoFocus onClick={() => onDone(correct)}>
            Next
          </Button>
        </div>
      ) : null}
    </Panel>
  );
}

function WordDetails({ word }: { word: Word }) {
  return (
    <div className="mt-3">
      <div className="flex flex-wrap items-center gap-3">
        <p className="font-display text-3xl font-semibold text-primary sm:text-4xl" lang="sv">
          {word.sv}
        </p>
        <SpeakButton text={word.sv} />
      </div>
      <p className="mt-1 text-muted-foreground">{word.en}</p>
      <div className="mt-4 border-l-4 border-sun pl-4">
        <p className="text-lg" lang="sv">
          {word.exampleSv}
        </p>
        <p className="text-sm text-muted-foreground">{word.exampleEn}</p>
        <div className="mt-2">
          <SpeakButton text={word.exampleSv} label="Hear the sentence" />
        </div>
      </div>
    </div>
  );
}
