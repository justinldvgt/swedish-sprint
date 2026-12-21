import { Check, Volume2, X } from "lucide-react";
import { useMemo, useState } from "react";

import { Button } from "@/components/ui/button";
import { speakSwedish } from "@/lib/speech";
import { seededShuffle } from "@/lib/text";
import { cn } from "@/lib/utils";

/** One multiple-choice question. The first option passed in is the correct one. */
export function ChoiceQuestion({
  prompt,
  options,
  why,
  onAnswer,
}: {
  prompt: string;
  options: string[];
  why?: string;
  onAnswer: (correct: boolean) => void;
}) {
  const [picked, setPicked] = useState<string | null>(null);
  const shuffled = useMemo(() => seededShuffle(options, prompt), [options, prompt]);
  const correct = options[0];

  return (
    <div>
      <p className="text-lg font-medium sm:text-xl">{prompt}</p>
      <div className="mt-4 grid gap-2">
        {shuffled.map((option) => {
          const isCorrect = option === correct;
          const isPicked = option === picked;
          return (
            <button
              key={option}
              type="button"
              disabled={picked !== null}
              onClick={() => {
                setPicked(option);
                onAnswer(isCorrect);
              }}
              className={cn(
                "flex items-center justify-between gap-3 rounded-xl border-2 bg-background px-4 py-3 text-left font-medium transition-colors",
                picked === null && "cursor-pointer hover:border-primary hover:bg-secondary",
                picked !== null && isCorrect && "border-success bg-success/10",
                picked !== null && isPicked && !isCorrect && "border-destructive bg-destructive/10",
                picked !== null && !isPicked && !isCorrect && "opacity-60",
              )}
            >
              <span>{option}</span>
              {picked !== null && isCorrect ? (
                <Check className="size-5 shrink-0 text-success" aria-label="Correct answer" />
              ) : null}
              {isPicked && !isCorrect ? (
                <X className="size-5 shrink-0 text-destructive" aria-label="Your answer, not correct" />
              ) : null}
            </button>
          );
        })}
      </div>
      {picked !== null && why ? (
        <p className="mt-3 rounded-xl bg-muted px-4 py-3 text-sm text-muted-foreground" role="status">
          {picked === correct ? "Rätt! " : "Not quite. "}
          {why}
        </p>
      ) : null}
    </div>
  );
}

export function SpeakButton({ text, label = "Listen", rate }: { text: string; label?: string; rate?: number }) {
  return (
    <Button type="button" variant="outline" size="sm" onClick={() => speakSwedish(text, rate)}>
      <Volume2 aria-hidden="true" />
      {label}
    </Button>
  );
}
