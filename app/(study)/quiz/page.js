"use client";

import { useState } from "react";
import { PageHeader } from "@/components/ui/PageHeader";
import { Button } from "@/components/ui/Button";
import { Field, Select, TextField } from "@/components/ui/Field";
import { LoadingState } from "@/components/states/LoadingState";
import { ErrorState } from "@/components/states/ErrorState";
import { QuizQuestion } from "@/components/study/QuizQuestion";
import { QuizResults } from "@/components/study/QuizResults";
import { postJSON } from "@/lib/client";
import { useQueryParam } from "@/lib/useQueryParams";

export default function QuizPage() {
  const queryTopic = useQueryParam("topic");
  const [topic, setTopic] = useState(queryTopic);
  const [difficulty, setDifficulty] = useState("Medium");
  const [count, setCount] = useState(5);
  const [phase, setPhase] = useState("setup");
  const [error, setError] = useState("");
  const [quiz, setQuiz] = useState([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selected, setSelected] = useState(null);
  const [answers, setAnswers] = useState([]);

  async function generateQuiz(e) {
    e.preventDefault();
    if (!topic.trim()) return;
    setPhase("loading");
    setError("");
    try {
      const data = await postJSON("/api/quiz", { topic, difficulty, count });
      if (!data.questions || data.questions.length === 0) {
        throw new Error("The quiz came back empty. Please try again.");
      }
      setQuiz(data.questions);
      setCurrentIndex(0);
      setSelected(null);
      setAnswers([]);
      setPhase("quiz");
    } catch (err) {
      setError(err.message);
      setPhase("error");
    }
  }

  function handleNext() {
    if (selected === null || selected === undefined) return;
    const nextAnswers = [...answers, selected];
    setAnswers(nextAnswers);
    setSelected(null);
    if (currentIndex + 1 >= quiz.length) {
      setPhase("results");
    } else {
      setCurrentIndex(currentIndex + 1);
    }
  }

  function handleRestart() {
    setQuiz([]);
    setAnswers([]);
    setCurrentIndex(0);
    setSelected(null);
    setPhase("setup");
  }

  return (
    <>
      <PageHeader
        eyebrow="Quiz"
        title="Test your understanding"
        description="Answer the questions one at a time, then review the mistakes you made — and practice them again."
      />

      {phase === "setup" && (
        <form
          onSubmit={generateQuiz}
          className="rounded-lg border border-line bg-paper p-5 sm:p-6"
        >
          <div className="grid gap-4 sm:grid-cols-[1fr_160px_160px]">
            <Field label="Topic" htmlFor="quiz-topic">
              <TextField
                id="quiz-topic"
                value={topic}
                onChange={(e) => setTopic(e.target.value)}
                placeholder="JavaScript closures"
                autoComplete="off"
              />
            </Field>
            <Field label="Difficulty" htmlFor="quiz-difficulty">
              <Select
                id="quiz-difficulty"
                value={difficulty}
                onChange={(e) => setDifficulty(e.target.value)}
              >
                <option>Easy</option>
                <option>Medium</option>
                <option>Hard</option>
              </Select>
            </Field>
            <Field label="Questions" htmlFor="quiz-count">
              <Select
                id="quiz-count"
                value={count}
                onChange={(e) => setCount(Number(e.target.value))}
              >
                <option value={5}>5</option>
                <option value={10}>10</option>
              </Select>
            </Field>
          </div>
          <div className="mt-5">
            <Button type="submit" disabled={!topic.trim()}>
              Generate quiz
            </Button>
          </div>
        </form>
      )}

      {phase === "loading" && (
        <div className="mt-8">
          <LoadingState label="Generating your quiz..." />
        </div>
      )}

      {phase === "error" && (
        <div className="mt-8">
          <ErrorState
            title="Something went wrong while creating your quiz."
            message={error}
            onRetry={generateQuiz}
          />
        </div>
      )}

      {phase === "quiz" && quiz.length > 0 && (
        <div className="mt-2">
          <QuizQuestion
            question={quiz[currentIndex]}
            index={currentIndex}
            total={quiz.length}
            selected={selected}
            onSelect={setSelected}
            onNext={handleNext}
          />
        </div>
      )}

      {phase === "results" && (
        <QuizResults
          questions={quiz}
          answers={answers}
          topic={topic}
          onRestart={handleRestart}
        />
      )}
    </>
  );
}