import { cn } from "@/lib/cn";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";

export function QuizQuestion({ question, index, total, selected, onSelect, onNext }) {
  const letters = ["A", "B", "C", "D"];
  const progress = total > 0 ? ((index + 1) / total) * 100 : 0;

  return (
    <div className="space-y-5">
      <Card className="p-6">
        <div className="mb-4">
          <p className="text-xs font-semibold uppercase tracking-wider text-forest">
            Question {index + 1} of {total}
          </p>
          <div
            className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-cream"
            role="progressbar"
            aria-valuenow={progress}
            aria-valuemin={0}
            aria-valuemax={100}
            aria-label="Quiz progress"
          >
            <div
              className="h-full rounded-full bg-forest transition-all duration-300"
              style={{ width: `${progress}%` }}
            />
          </div>
        </div>

        <h2 className="font-serif text-xl font-medium leading-snug tracking-tight text-ink sm:text-2xl">
          {question.question}
        </h2>

        <fieldset className="mt-6">
          <legend className="sr-only">Answer choices</legend>
          <div className="grid gap-2.5 sm:grid-cols-2">
            {question.options.map((option, i) => {
              const isSelected = selected === i;
              return (
                <label
                  key={i}
                  className={cn(
                    "flex cursor-pointer items-start gap-3 rounded-md border px-4 py-3 text-sm leading-relaxed text-ink transition-colors focus-within:ring-2 focus-within:ring-forest focus-within:ring-offset-2 focus-within:ring-offset-paper",
                    isSelected
                      ? "border-forest bg-forest-light font-medium text-forest"
                      : "border-line bg-white hover:border-line-strong"
                  )}
                >
                  <input
                    type="radio"
                    name="quiz-answer"
                    value={i}
                    checked={isSelected}
                    onChange={() => onSelect(i)}
                    className="sr-only"
                  />
                  <span
                    className={cn(
                      "flex h-6 w-6 shrink-0 items-center justify-center rounded-full border text-xs font-semibold",
                      isSelected
                        ? "border-forest bg-forest text-white"
                        : "border-line-strong text-ink-soft"
                    )}
                    aria-hidden="true"
                  >
                    {letters[i]}
                  </span>
                  <span>{option}</span>
                </label>
              );
            })}
          </div>
        </fieldset>
      </Card>

      <div className="flex justify-end">
        <Button onClick={onNext} disabled={selected === null || selected === undefined}>
          Next
        </Button>
      </div>
    </div>
  );
}