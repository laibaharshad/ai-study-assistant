"use client";

import { useState } from "react";
import { CalendarDays, Clock, ListTodo } from "lucide-react";
import { PageHeader } from "@/components/ui/PageHeader";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { Field, Select, TextField } from "@/components/ui/Field";
import { LoadingState } from "@/components/states/LoadingState";
import { ErrorState } from "@/components/states/ErrorState";
import { EmptyState } from "@/components/states/EmptyState";
import { postJSON } from "@/lib/client";

export default function PlanPage() {
  const [subject, setSubject] = useState("");
  const [goal, setGoal] = useState("");
  const [days, setDays] = useState(7);
  const [hoursPerDay, setHoursPerDay] = useState(2);
  const [level, setLevel] = useState("Beginner");
  const [phase, setPhase] = useState("setup");
  const [error, setError] = useState("");
  const [result, setResult] = useState(null);

  async function createPlan(e) {
    e.preventDefault();
    if (!subject.trim() || !goal.trim()) return;
    setPhase("loading");
    setError("");
    try {
      const data = await postJSON("/api/plan", {
        subject,
        goal,
        days,
        hoursPerDay,
        level,
      });
      if (!data.days || data.days.length === 0) {
        throw new Error("The plan came back empty. Please try again.");
      }
      setResult(data);
      setPhase("success");
    } catch (err) {
      setError(err.message);
      setPhase("error");
    }
  }

  return (
    <>
      <PageHeader
        eyebrow="Study plan"
        title="Build a realistic schedule"
        description="Tell me what you're studying and how much time you have. I'll lay out a sensible day-by-day plan."
      />

      {phase === "setup" && (
        <form
          onSubmit={createPlan}
          className="rounded-lg border border-line bg-paper p-5 sm:p-6"
        >
          <div className="grid gap-4 sm:grid-cols-2">
            <Field label="Subject" htmlFor="plan-subject">
              <TextField
                id="plan-subject"
                value={subject}
                onChange={(e) => setSubject(e.target.value)}
                placeholder="JavaScript"
                autoComplete="off"
              />
            </Field>
            <Field label="Goal" htmlFor="plan-goal">
              <TextField
                id="plan-goal"
                value={goal}
                onChange={(e) => setGoal(e.target.value)}
                placeholder="Prepare for a frontend interview"
                autoComplete="off"
              />
            </Field>
            <Field
              label="Number of days"
              htmlFor="plan-days"
              hint="Between 3 and 30."
            >
              <TextField
                id="plan-days"
                type="number"
                min={3}
                max={30}
                value={days}
                onChange={(e) => setDays(Number(e.target.value))}
              />
            </Field>
            <Field
              label="Hours per day"
              htmlFor="plan-hours"
              hint="Between 1 and 10."
            >
              <TextField
                id="plan-hours"
                type="number"
                min={1}
                max={10}
                value={hoursPerDay}
                onChange={(e) => setHoursPerDay(Number(e.target.value))}
              />
            </Field>
            <Field label="Current level" htmlFor="plan-level" className="sm:col-span-2">
              <Select
                id="plan-level"
                value={level}
                onChange={(e) => setLevel(e.target.value)}
              >
                <option>Beginner</option>
                <option>Intermediate</option>
                <option>Advanced</option>
              </Select>
            </Field>
          </div>
          <div className="mt-5">
            <Button
              type="submit"
              disabled={!subject.trim() || !goal.trim()}
            >
              Create study plan
            </Button>
          </div>
        </form>
      )}

      <div className="mt-8 space-y-4">
        {phase === "loading" && <LoadingState label="Creating your study plan..." />}

        {phase === "error" && (
          <ErrorState
            title="Something went wrong while creating your study plan."
            message={error}
            onRetry={createPlan}
          />
        )}

        {phase === "success" && result && (
          <div className="space-y-6">
            {result.overview && (
              <Card className="p-6">
                <p className="text-sm leading-relaxed text-ink">
                  {result.overview}
                </p>
              </Card>
            )}

            <ol className="space-y-3">
              {result.days.map((day) => (
                <li key={day.day}>
                  <Card className="p-5 sm:p-6">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <h2 className="flex items-center gap-2 font-serif text-lg font-medium tracking-tight text-ink">
                        <CalendarDays
                          className="h-5 w-5 text-forest"
                          aria-hidden="true"
                        />
                        Day {day.day}
                      </h2>
                      <span className="inline-flex items-center gap-1.5 rounded-full border border-line bg-cream px-3 py-1 text-xs font-medium text-ink-muted">
                        <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                        {day.time}
                      </span>
                    </div>
                    <h3 className="mt-2 font-semibold text-forest">
                      {day.topic}
                    </h3>
                    <p className="mt-1.5 flex items-start gap-2 text-sm leading-relaxed text-ink-muted">
                      <ListTodo
                        className="mt-0.5 h-4 w-4 shrink-0 text-accent"
                        aria-hidden="true"
                      />
                      {day.activity}
                    </p>
                  </Card>
                </li>
              ))}
            </ol>

            <div className="flex flex-wrap gap-3">
              <Button onClick={() => setPhase("setup")} variant="secondary">
                Create another plan
              </Button>
              <Button
                href={`/learn?topic=${encodeURIComponent(subject)}`}
                variant="secondary"
              >
                Start with your first topic
              </Button>
            </div>
          </div>
        )}
      </div>
    </>
  );
}