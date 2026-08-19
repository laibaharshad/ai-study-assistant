"use client";

import { useState } from "react";
import { BookOpen, HelpCircle, Lightbulb, MessagesSquare, ClipboardCheck, Layers, AlertTriangle } from "lucide-react";
import { PageHeader } from "@/components/ui/PageHeader";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { Field, Select, TextField } from "@/components/ui/Field";
import { LoadingState } from "@/components/states/LoadingState";
import { ErrorState } from "@/components/states/ErrorState";
import { EmptyState } from "@/components/states/EmptyState";
import { CodeBlock } from "@/components/ui/CodeBlock";
import { postJSON } from "@/lib/client";
import { useQueryParam } from "@/lib/useQueryParams";

export default function LearnPage() {
  const queryTopic = useQueryParam("topic");
  const [topic, setTopic] = useState(queryTopic);
  const [difficulty, setDifficulty] = useState("Beginner");
  const [state, setState] = useState("idle");
  const [error, setError] = useState("");
  const [result, setResult] = useState(null);

  async function handleSubmit(e) {
    e.preventDefault();
    if (!topic.trim()) return;
    setState("loading");
    setError("");
    try {
      const data = await postJSON("/api/learn", { topic, difficulty });
      setResult(data);
      setState("success");
    } catch (err) {
      setError(err.message);
      setState("error");
    }
  }

  const topicForLinks = encodeURIComponent(topic.trim());

  return (
    <>
      <PageHeader
        eyebrow="Learn"
        title="Understand a topic"
        description="Get a clear, structured explanation — overview, key concepts, a practical example, common mistakes, and a quick check."
      />

      <form
        onSubmit={handleSubmit}
        className="rounded-lg border border-line bg-paper p-5 sm:p-6"
      >
        <div className="grid gap-4 sm:grid-cols-[1fr_200px]">
          <Field
            label="Topic"
            htmlFor="learn-topic"
            hint="What do you want to understand?"
          >
            <TextField
              id="learn-topic"
              value={topic}
              onChange={(e) => setTopic(e.target.value)}
              placeholder="JavaScript closures"
              autoComplete="off"
            />
          </Field>
          <Field label="Difficulty" htmlFor="learn-difficulty">
            <Select
              id="learn-difficulty"
              value={difficulty}
              onChange={(e) => setDifficulty(e.target.value)}
            >
              <option>Beginner</option>
              <option>Intermediate</option>
              <option>Advanced</option>
            </Select>
          </Field>
        </div>
        <div className="mt-5">
          <Button type="submit" disabled={!topic.trim() || state === "loading"}>
            Explain topic
          </Button>
        </div>
      </form>

      <div className="mt-8 space-y-4">
        {state === "idle" && (
          <EmptyState
            icon={<BookOpen className="h-6 w-6" aria-hidden="true" />}
            title="Nothing to explain yet"
            description="Enter a topic above and choose a difficulty. Your explanation will appear here."
          />
        )}

        {state === "loading" && <LoadingState label="Creating your explanation..." />}

        {state === "error" && (
          <ErrorState
            title="Something went wrong while creating your explanation."
            message={error}
            onRetry={handleSubmit}
          />
        )}

        {state === "success" && result && (
          <LearnResult result={result} topic={topic} topicForLinks={topicForLinks} />
        )}
      </div>
    </>
  );
}

function SectionHeading({ icon: Icon, children }) {
  return (
    <h2 className="flex items-center gap-2 font-serif text-xl font-medium tracking-tight text-ink">
      <Icon className="h-5 w-5 text-forest" aria-hidden="true" />
      {children}
    </h2>
  );
}

function LearnResult({ result, topic, topicForLinks }) {
  return (
    <div className="space-y-6">
      <Card className="p-6">
        <SectionHeading icon={BookOpen}>Overview</SectionHeading>
        <p className="mt-3 text-sm leading-relaxed text-ink sm:text-base">
          {result.overview}
        </p>
      </Card>

      <Card className="p-6">
        <SectionHeading icon={Lightbulb}>Key concepts</SectionHeading>
        <ul className="mt-4 space-y-4">
          {result.keyConcepts.map((concept, i) => (
            <li key={i}>
              <h3 className="font-semibold text-ink">{concept.title}</h3>
              <p className="mt-1 text-sm leading-relaxed text-ink-muted">
                {concept.description}
              </p>
            </li>
          ))}
        </ul>
      </Card>

      <Card className="p-6">
        <SectionHeading icon={Layers}>Example</SectionHeading>
        <p className="mt-3 text-sm leading-relaxed text-ink sm:text-base">
          {result.example.explanation}
        </p>
        {result.example.code && (
          <div className="mt-4">
            <CodeBlock code={result.example.code} label="Code" />
          </div>
        )}
        {result.example.output && (
          <div className="mt-3">
            <CodeBlock code={result.example.output} label="Output" />
          </div>
        )}
      </Card>

      <Card className="p-6">
        <SectionHeading icon={AlertTriangle}>Common mistakes</SectionHeading>
        <ul className="mt-4 space-y-4">
          {result.commonMistakes.map((item, i) => (
            <li key={i}>
              <h3 className="font-semibold text-ink">{item.mistake}</h3>
              <p className="mt-1 text-sm leading-relaxed text-ink-muted">
                {item.why}
              </p>
            </li>
          ))}
        </ul>
      </Card>

      <Card className="p-6">
        <SectionHeading icon={HelpCircle}>Quick check</SectionHeading>
        <ul className="mt-4 space-y-4">
          {result.quickCheck.map((item, i) => (
            <li key={i} className="rounded-md border border-line bg-cream/60 p-4">
              <p className="text-sm font-medium text-ink">{item.question}</p>
              <p className="mt-1.5 text-sm text-forest">Answer: {item.answer}</p>
            </li>
          ))}
        </ul>
      </Card>

      <div className="flex flex-wrap gap-3">
        <Button
          href={`/tutor?topic=${topicForLinks}`}
          variant="secondary"
        >
          <MessagesSquare className="h-4 w-4" aria-hidden="true" />
          Ask the tutor about this
        </Button>
        <Button href={`/quiz?topic=${topicForLinks}`} variant="secondary">
          <ClipboardCheck className="h-4 w-4" aria-hidden="true" />
          Generate a quiz
        </Button>
        <Button href={`/flashcards?topic=${topicForLinks}`} variant="secondary">
          <Layers className="h-4 w-4" aria-hidden="true" />
          Make flashcards
        </Button>
      </div>
    </div>
  );
}