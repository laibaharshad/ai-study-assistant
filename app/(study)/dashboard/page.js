"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import {
  BookOpen,
  CalendarDays,
  ClipboardCheck,
  FileText,
  Layers,
  MessagesSquare,
} from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Field, TextField } from "@/components/ui/Field";
import { FeatureCard } from "@/components/study/FeatureCard";

const tools = [
  {
    icon: BookOpen,
    title: "Learn",
    description:
      "Understand a topic with a clear, structured explanation.",
    href: "/learn",
  },
  {
    icon: MessagesSquare,
    title: "AI Tutor",
    description:
      "Ask questions and get answers that stay on your topic.",
    href: "/tutor",
  },
  {
    icon: ClipboardCheck,
    title: "Quiz",
    description:
      "Test your understanding with generated questions.",
    href: "/quiz",
  },
  {
    icon: Layers,
    title: "Flashcards",
    description: "Create quick revision cards for a topic.",
    href: "/flashcards",
  },
  {
    icon: FileText,
    title: "Summarizer",
    description: "Turn your notes into revision material.",
    href: "/summarize",
  },
  {
    icon: CalendarDays,
    title: "Study Plan",
    description: "Build a realistic learning schedule.",
    href: "/plan",
  },
];

export default function DashboardPage() {
  const router = useRouter();
  const [topic, setTopic] = useState("");

  const startLearning = (e) => {
    e.preventDefault();
    const value = topic.trim();
    if (!value) return;
    router.push(`/learn?topic=${encodeURIComponent(value)}`);
  };

  return (
    <>
      <header className="mb-8">
        <p className="mb-1 text-sm font-medium text-forest">Good to see you.</p>
        <h1 className="font-serif text-3xl font-medium tracking-tight text-ink sm:text-4xl">
          What are you studying today?
        </h1>
      </header>

      <form
        onSubmit={startLearning}
        className="rounded-lg border border-line bg-paper p-5 sm:p-6"
      >
        <Field
          label="What do you want to learn?"
          htmlFor="dashboard-topic"
          hint="For example: JavaScript closures, the French Revolution, or photosynthesis."
        >
          <div className="flex flex-col gap-3 sm:flex-row">
            <TextField
              id="dashboard-topic"
              name="topic"
              value={topic}
              onChange={(e) => setTopic(e.target.value)}
              placeholder="JavaScript closures"
              className="sm:flex-1"
              autoComplete="off"
            />
            <Button type="submit" disabled={!topic.trim()} className="sm:w-auto">
              Start learning
            </Button>
          </div>
        </Field>
      </form>

      <div className="mt-10">
        <h2 className="mb-4 font-semibold text-ink">Study tools</h2>
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {tools.map((tool) => (
            <FeatureCard key={tool.title} {...tool} />
          ))}
        </div>
      </div>
    </>
  );
}