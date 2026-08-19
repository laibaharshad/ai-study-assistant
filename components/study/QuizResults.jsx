"use client";

import { useState } from "react";
import {
  CheckCircle2,
  ClipboardCheck,
  Loader2,
  MessageSquareText,
  RefreshCw,
  XCircle,
} from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { ErrorState } from "@/components/states/ErrorState";
import { postJSON } from "@/lib/client";
import { cn } from "@/lib/cn";

const LETTERS = ["A", "B", "C", "D"];

export function QuizResults({ questions, answers, topic, onRestart }) {
  const [showReview, setShowReview] = useState(false);
  const [practice, setPractice] = useState({});

  const total = questions.length;
  const correctCount = questions.reduce(
    (acc, q, i) => (answers[i] === q.correctIndex ? acc + 1 : acc),
    0
  );
  const incorrectCount = total - correctCount;
  const percentage = total === 0 ? 0 : Math.round((correctCount / total) * 100);

  const mistakes = questions
    .map((q, i) => ({ question: q, answerIndex: answers[i], index: i }))
    .filter((m) => m.answerIndex !== m.question.correctIndex);

  const startPractice = async (mistake) => {
    setPractice((prev) => ({
      ...prev,
      [mistake.question.question]: { loading: true },
    }));
    try {
      const question = await postJSON("/api/practice", {
        topic,
        concept: mistake.question.question,
      });
      setPractice((prev) => ({
        ...prev,
        [mistake.question.question]: {
          loading: false,
          question,
          selected: null,
          revealed: false,
        },
      }));
    } catch (err) {
      setPractice((prev) => ({
        ...prev,
        [mistake.question.question]: {
          loading: false,
          error: err.message,
        },
      }));
    }
  };

  const selectPracticeAnswer = (concept, i) => {
    setPractice((prev) => {
      const item = prev[concept];
      if (!item || !item.question || item.selected !== null) return prev;
      return { ...prev, [concept]: { ...item, selected: i, revealed: true } };
    });
  };

  const explainLink = (mistake) =>
    `/tutor?topic=${encodeURIComponent(
      topic
    )}&ask=${encodeURIComponent(
      `I got this question wrong: "${mistake.question.question}". Please explain the concept differently and help me understand it.`
    )}`;

  return (
    <div className="space-y-6">
      <Card className="p-6 text-center sm:p-8">
        <h2 className="font-serif text-2xl font-medium tracking-tight text-ink">
          Quiz complete
        </h2>
        <p className="mt-1 text-sm text-ink-muted">
          You scored {correctCount} out of {total}.
        </p>

        <div className="mt-6 flex items-center justify-center gap-3">
          <div className="rounded-md bg-forest-light px-6 py-4 text-center">
            <p className="font-serif text-3xl font-medium text-forest">
              {percentage}%
            </p>
            <p className="text-xs font-medium text-forest">Percentage</p>
          </div>
          <div className="flex flex-col gap-2 text-left">
            <p className="flex items-center gap-2 text-sm text-success">
              <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
              {correctCount} correct
            </p>
            <p className="flex items-center gap-2 text-sm text-danger">
              <XCircle className="h-4 w-4" aria-hidden="true" />
              {incorrectCount} incorrect
            </p>
          </div>
        </div>

        <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
          {mistakes.length > 0 && (
            <Button onClick={() => setShowReview(true)}>
              <ClipboardCheck className="h-4 w-4" aria-hidden="true" />
              Review mistakes
            </Button>
          )}
          <Button variant="secondary" onClick={onRestart}>
            <RefreshCw className="h-4 w-4" aria-hidden="true" />
            New quiz
          </Button>
        </div>
      </Card>

      {showReview && mistakes.length > 0 && (
        <section aria-label="Mistake review" className="space-y-5">
          <h2 className="font-serif text-xl font-medium tracking-tight text-ink">
            Review your mistakes
          </h2>
          {mistakes.map((mistake) => {
            const practiceItem = practice[mistake.question.question];
            return (
              <div key={mistake.index}>
                <Card className="p-6">
                  <h3 className="font-semibold leading-snug text-ink">
                    {mistake.question.question}
                  </h3>
                  <div className="mt-4 space-y-2">
                    {mistake.question.options.map((option, i) => {
                      const isCorrect = i === mistake.question.correctIndex;
                      const wasChosen = i === mistake.answerIndex;
                      return (
                        <p
                          key={i}
                          className={cn(
                            "rounded-md border px-3 py-2 text-sm leading-relaxed",
                            isCorrect
                              ? "border-success/40 bg-success-soft text-ink"
                              : wasChosen
                              ? "border-danger/40 bg-danger-soft text-ink"
                              : "border-line bg-white text-ink-muted"
                          )}
                        >
                          <span className="font-medium">
                            {LETTERS[i]}.{" "}
                          </span>
                          {option}
                          {isCorrect && (
                            <span className="ml-2 text-xs font-medium text-success">
                              — Correct answer
                            </span>
                          )}
                          {wasChosen && !isCorrect && (
                            <span className="ml-2 text-xs font-medium text-danger">
                              — Your answer
                            </span>
                          )}
                        </p>
                      );
                    })}
                  </div>
                  <p className="mt-4 rounded-md bg-cream px-3 py-2.5 text-sm leading-relaxed text-ink">
                    <span className="font-medium text-forest">
                      Why it&apos;s this:{" "}
                    </span>
                    {mistake.question.explanation}
                  </p>
                  <div className="mt-4 flex flex-wrap gap-3">
                    <Button href={explainLink(mistake)} variant="secondary" size="sm">
                      <MessageSquareText className="h-4 w-4" aria-hidden="true" />
                      Explain this differently
                    </Button>
                    <Button
                      variant="secondary"
                      size="sm"
                      onClick={() => startPractice(mistake)}
                      disabled={practiceItem?.loading}
                    >
                      {practiceItem?.loading ? (
                        <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                      ) : (
                        <RefreshCw className="h-4 w-4" aria-hidden="true" />
                      )}
                      Give me another question
                    </Button>
                  </div>
                </Card>

                {practiceItem?.loading && (
                  <p className="mt-3 text-sm text-ink-muted">
                    Building a new practice question…
                  </p>
                )}
                {practiceItem?.error && (
                  <div className="mt-3">
                    <ErrorState
                      title="Something went wrong while creating a practice question."
                      message={practiceItem.error}
                      onRetry={() => startPractice(mistake)}
                    />
                  </div>
                )}
                {practiceItem?.question && (
                  <PracticeQuestion
                    key={practiceItem.question.question}
                    question={practiceItem.question}
                    selected={practiceItem.selected}
                    onSelect={(i) =>
                      selectPracticeAnswer(mistake.question.question, i)
                    }
                  />
                )}
              </div>
            );
          })}
        </section>
      )}
    </div>
  );
}

function PracticeQuestion({ question, selected, onSelect }) {
  const revealed = selected !== null;
  return (
    <Card className="mt-3 border-forest/30 bg-forest-light/40 p-5">
      <p className="mb-3 text-xs font-semibold uppercase tracking-wider text-forest">
        Practice question
      </p>
      <h4 className="font-medium leading-snug text-ink">{question.question}</h4>
      <div className="mt-3 grid gap-2">
        {question.options.map((option, i) => {
          const isCorrect = i === question.correctIndex;
          const isChosen = selected === i;
          return (
            <button
              key={i}
              type="button"
              onClick={() => onSelect(i)}
              disabled={revealed}
              className={cn(
                "rounded-md border px-3 py-2 text-left text-sm leading-relaxed transition-colors",
                !revealed &&
                  "border-line bg-white text-ink hover:border-line-strong",
                revealed && isCorrect &&
                  "border-success/40 bg-success-soft text-ink",
                revealed && isChosen && !isCorrect &&
                  "border-danger/40 bg-danger-soft text-ink",
                revealed && !isChosen && !isCorrect &&
                  "border-line bg-white text-ink-muted opacity-70"
              )}
            >
              {LETTERS[i]}. {option}
              {revealed && isCorrect && (
                <span className="ml-2 text-xs font-medium text-success">
                  — Correct
                </span>
              )}
              {revealed && isChosen && !isCorrect && (
                <span className="ml-2 text-xs font-medium text-danger">
                  — Your answer
                </span>
              )}
            </button>
          );
        })}
      </div>
      {revealed && (
        <p className="mt-3 rounded-md bg-cream px-3 py-2.5 text-sm leading-relaxed text-ink">
          <span className="font-medium text-forest">Explanation: </span>
          {question.explanation}
        </p>
      )}
    </Card>
  );
}