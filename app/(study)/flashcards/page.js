"use client";

import { useState } from "react";
import { ArrowLeft, ArrowRight, Eye, EyeOff, Layers } from "lucide-react";
import { PageHeader } from "@/components/ui/PageHeader";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { Field, TextField } from "@/components/ui/Field";
import { LoadingState } from "@/components/states/LoadingState";
import { ErrorState } from "@/components/states/ErrorState";
import { EmptyState } from "@/components/states/EmptyState";
import { postJSON } from "@/lib/client";
import { useQueryParam } from "@/lib/useQueryParams";
import { cn } from "@/lib/cn";

export default function FlashcardsPage() {
  const queryTopic = useQueryParam("topic");
  const [topic, setTopic] = useState(queryTopic);
  const [cards, setCards] = useState([]);
  const [index, setIndex] = useState(0);
  const [revealed, setRevealed] = useState(false);
  const [phase, setPhase] = useState("setup");
  const [error, setError] = useState("");

  async function generateCards(e) {
    e.preventDefault();
    if (!topic.trim()) return;
    setPhase("loading");
    setError("");
    try {
      const data = await postJSON("/api/flashcards", { topic });
      if (!data.cards || data.cards.length === 0) {
        throw new Error("The flashcards came back empty. Please try again.");
      }
      setCards(data.cards);
      setIndex(0);
      setRevealed(false);
      setPhase("ready");
    } catch (err) {
      setError(err.message);
      setPhase("error");
    }
  }

  const current = cards[index];
  const progress = cards.length > 0 ? ((index + 1) / cards.length) * 100 : 0;

  return (
    <>
      <PageHeader
        eyebrow="Flashcards"
        title="Quick revision cards"
        description="Turn a topic into a short deck of cards. Front is the question, back is the answer."
      />

      <form
        onSubmit={generateCards}
        className="rounded-lg border border-line bg-paper p-5 sm:p-6"
      >
        <Field
          label="Topic"
          htmlFor="flashcards-topic"
          hint="What do you want to revise?"
        >
          <div className="flex flex-col gap-3 sm:flex-row">
            <TextField
              id="flashcards-topic"
              value={topic}
              onChange={(e) => setTopic(e.target.value)}
              placeholder="JavaScript closures"
              className="sm:flex-1"
              autoComplete="off"
            />
            <Button
              type="submit"
              disabled={!topic.trim() || phase === "loading"}
            >
              Generate flashcards
            </Button>
          </div>
        </Field>
      </form>

      <div className="mt-8 space-y-4">
        {phase === "setup" && (
          <EmptyState
            icon={<Layers className="h-6 w-6" aria-hidden="true" />}
            title="No cards yet"
            description="Enter a topic and I'll build you a deck of 5–10 revision cards."
          />
        )}

        {phase === "loading" && <LoadingState label="Building your flashcards..." />}

        {phase === "error" && (
          <ErrorState
            title="Something went wrong while building your flashcards."
            message={error}
            onRetry={generateCards}
          />
        )}

        {phase === "ready" && current && (
          <div className="mx-auto max-w-xl">
            <p className="mb-3 text-center text-xs font-semibold uppercase tracking-wider text-forest">
              Card {index + 1} of {cards.length}
            </p>
            <div
              className="mb-4 h-1.5 w-full overflow-hidden rounded-full bg-cream"
              role="progressbar"
              aria-valuenow={progress}
              aria-valuemin={0}
              aria-valuemax={100}
              aria-label="Deck progress"
            >
              <div
                className="h-full rounded-full bg-forest transition-all duration-300"
                style={{ width: `${progress}%` }}
              />
            </div>

            <Card className="flex min-h-64 flex-col p-6 sm:p-8">
              <p
                className={cn(
                  "text-xs font-semibold uppercase tracking-wider",
                  revealed ? "text-accent" : "text-forest"
                )}
              >
                {revealed ? "Answer" : "Question"}
              </p>
              <div className="flex flex-1 items-center justify-center py-6">
                <p className="text-center font-serif text-xl font-medium leading-relaxed text-ink sm:text-2xl">
                  {revealed ? current.back : current.front}
                </p>
              </div>
              <div className="flex justify-center">
                <Button
                  variant="secondary"
                  size="sm"
                  onClick={() => setRevealed((r) => !r)}
                >
                  {revealed ? (
                    <>
                      <EyeOff className="h-4 w-4" aria-hidden="true" />
                      Hide answer
                    </>
                  ) : (
                    <>
                      <Eye className="h-4 w-4" aria-hidden="true" />
                      Show answer
                    </>
                  )}
                </Button>
              </div>
            </Card>

            <div className="mt-5 flex items-center justify-between">
              <Button
                variant="secondary"
                onClick={() => {
                  setIndex((i) => Math.max(0, i - 1));
                  setRevealed(false);
                }}
                disabled={index === 0}
              >
                <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                Previous
              </Button>
              <Button
                onClick={() => {
                  if (index + 1 >= cards.length) {
                    setIndex(0);
                  } else {
                    setIndex(index + 1);
                  }
                  setRevealed(false);
                }}
              >
                {index + 1 >= cards.length ? "Start over" : "Next"}
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Button>
            </div>
          </div>
        )}
      </div>
    </>
  );
}