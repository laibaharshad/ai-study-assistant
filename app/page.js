import Link from "next/link";
import {
  ArrowRight,
  BookOpen,
  CalendarDays,
  ClipboardCheck,
  FileText,
  Layers,
  MessagesSquare,
} from "lucide-react";
import { SiteHeader } from "@/components/marketing/SiteHeader";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";

const features = [
  {
    icon: BookOpen,
    title: "Learn",
    description:
      "Get a clear, structured explanation of any topic — overview, key concepts, example, and common mistakes.",
    href: "/learn",
  },
  {
    icon: MessagesSquare,
    title: "AI Tutor",
    description:
      "Ask questions and get answers that stay within the topic you're currently studying.",
    href: "/tutor",
  },
  {
    icon: ClipboardCheck,
    title: "Quizzes",
    description:
      "Test yourself with generated questions, then review the mistakes you made.",
    href: "/quiz",
  },
  {
    icon: Layers,
    title: "Flashcards",
    description:
      "Turn a topic into quick revision cards you can flip through before an exam.",
    href: "/flashcards",
  },
  {
    icon: FileText,
    title: "Summaries",
    description:
      "Turn your notes into concise revision material with key points and terms.",
    href: "/summarize",
  },
  {
    icon: CalendarDays,
    title: "Study Plans",
    description:
      "Build a realistic, day-by-day schedule that fits the time you actually have.",
    href: "/plan",
  },
];

const steps = [
  {
    number: "1",
    title: "Choose what you want to learn",
    description: "Pick a topic and set your level. No account, no setup.",
  },
  {
    number: "2",
    title: "Study with your AI tutor",
    description:
      "Read a clear explanation, then ask follow-up questions when something isn't clear.",
  },
  {
    number: "3",
    title: "Practice and review",
    description:
      "Take a quiz, flip through flashcards, and revisit the mistakes you made.",
  },
];

export default function LandingPage() {
  return (
    <>
      <SiteHeader />

      <main>
        <section className="border-b border-line">
          <div className="mx-auto max-w-6xl px-4 py-20 sm:px-6 sm:py-28">
            <div className="mx-auto max-w-2xl text-center">
              <p className="mb-4 text-xs font-semibold uppercase tracking-wider text-forest">
                AI Study Assistant
              </p>
              <h1 className="font-serif text-4xl font-medium leading-tight tracking-tight text-ink sm:text-6xl">
                Learn clearly. Practice deliberately.
              </h1>
              <p className="mx-auto mt-5 max-w-xl text-base leading-relaxed text-ink-muted sm:text-lg">
                Understand difficult topics with a patient AI tutor, then test
                yourself with quizzes, flashcards, and a study plan that fits
                the time you have.
              </p>
              <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
                <Button href="/dashboard" size="lg">
                  Start studying
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Button>
                <Button
                  href="#features"
                  variant="secondary"
                  size="lg"
                >
                  Explore features
                </Button>
              </div>
            </div>
          </div>
        </section>

        <section id="how-it-works" className="border-b border-line">
          <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20">
            <div className="mb-10 max-w-xl">
              <h2 className="font-serif text-2xl font-medium tracking-tight text-ink sm:text-3xl">
                How it works
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-ink-muted sm:text-base">
                A simple study routine that fits around how you already learn.
              </p>
            </div>
            <ol className="grid gap-6 md:grid-cols-3">
              {steps.map((step) => (
                <li key={step.number}>
                  <Card className="h-full p-6">
                    <span className="flex h-8 w-8 items-center justify-center rounded-md bg-forest-light text-sm font-semibold text-forest">
                      {step.number}
                    </span>
                    <h3 className="mt-4 font-semibold text-ink">
                      {step.title}
                    </h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-ink-muted">
                      {step.description}
                    </p>
                  </Card>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section id="features" className="border-b border-line">
          <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20">
            <div className="mb-10 max-w-xl">
              <h2 className="font-serif text-2xl font-medium tracking-tight text-ink sm:text-3xl">
                Everything you need to study
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-ink-muted sm:text-base">
                Six focused tools that work together — not another chat box.
              </p>
            </div>
            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {features.map((feature) => {
                const Icon = feature.icon;
                return (
                  <Link
                    key={feature.title}
                    href={feature.href}
                    className="group rounded-lg border border-line bg-paper p-6 transition-colors hover:border-line-strong focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-forest focus-visible:ring-offset-2 focus-visible:ring-offset-cream"
                  >
                    <span className="inline-flex h-10 w-10 items-center justify-center rounded-md bg-forest-light text-forest">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <h3 className="mt-4 flex items-center gap-1.5 font-semibold text-ink">
                      {feature.title}
                      <ArrowRight
                        className="h-4 w-4 text-ink-soft transition-transform group-hover:translate-x-0.5"
                        aria-hidden="true"
                      />
                    </h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-ink-muted">
                      {feature.description}
                    </p>
                  </Link>
                );
              })}
            </div>
          </div>
        </section>

        <section className="border-b border-line">
          <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20">
            <div className="grid items-start gap-10 md:grid-cols-2">
              <div>
                <h2 className="font-serif text-2xl font-medium tracking-tight text-ink sm:text-3xl">
                  Why it helps
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-ink-muted sm:text-base">
                  You remember more when you explain a topic to yourself, then
                  practice it — and especially when you go back over what you
                  got wrong. AI Study Assistant is built around that loop.
                </p>
              </div>
              <ul className="space-y-4">
                {[
                  "Learn a topic properly before touching the practice tools.",
                  "Test yourself with quizzes that are built to your topic and level.",
                  "Review every mistake, with an explanation you can dig into.",
                  "Revise quickly with flashcards and compact summaries.",
                  "Plan your week so studying actually fits into your day.",
                ].map((item) => (
                  <li key={item} className="flex gap-3 text-sm leading-relaxed text-ink">
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" aria-hidden="true" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        <section>
          <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-24">
            <div className="rounded-lg border border-line bg-paper px-6 py-12 text-center sm:px-12">
              <h2 className="font-serif text-3xl font-medium tracking-tight text-ink">
                Ready to study?
              </h2>
              <p className="mx-auto mt-2 max-w-md text-sm leading-relaxed text-ink-muted sm:text-base">
                Pick something you&apos;ve been meaning to understand, and get
                started.
              </p>
              <Button href="/dashboard" size="lg" className="mt-6">
                Start studying
              </Button>
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-line">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-3 px-4 py-8 text-center sm:flex-row sm:px-6 sm:text-left">
          <p className="text-sm text-ink-muted">
            AI Study Assistant — a study companion for the curious.
          </p>
          <p className="text-xs text-ink-soft">
            Built with Next.js · AI responses are generated and may vary.
          </p>
        </div>
      </footer>
    </>
  );
}