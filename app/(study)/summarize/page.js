"use client";

import { useState } from "react";
import {
  Check,
  Copy,
  Eraser,
  FileText,
  ListChecks,
  Sparkles,
  Tags,
} from "lucide-react";
import { PageHeader } from "@/components/ui/PageHeader";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { LoadingState } from "@/components/states/LoadingState";
import { ErrorState } from "@/components/states/ErrorState";
import { EmptyState } from "@/components/states/EmptyState";
import { postJSON } from "@/lib/client";

export default function SummarizePage() {
  const [notes, setNotes] = useState("");
  const [phase, setPhase] = useState("idle");
  const [error, setError] = useState("");
  const [result, setResult] = useState(null);
  const [copied, setCopied] = useState(false);

  const wordCount = notes.trim() ? notes.trim().split(/\s+/).length : 0;
  const tooShort = notes.trim().length < 40;

  async function summarize() {
    if (!notes.trim() || tooShort) return;
    setPhase("loading");
    setError("");
    try {
      const data = await postJSON("/api/summarize", { notes });
      setResult(data);
      setPhase("success");
    } catch (err) {
      setError(err.message);
      setPhase("error");
    }
  }

  function clearAll() {
    setNotes("");
    setResult(null);
    setPhase("idle");
    setError("");
    setCopied(false);
  }

  async function copySummary() {
    if (!result) return;
    const text = [
      "Summary",
      result.summary,
      "",
      "Key points",
      ...result.keyPoints.map((p) => `- ${p}`),
      "",
      "Important terms",
      ...result.importantTerms.map((t) => `- ${t.term}: ${t.definition}`),
      "",
      "Quick revision",
      result.quickRevision,
    ].join("\n");
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  }

  return (
    <>
      <PageHeader
        eyebrow="Summarizer"
        title="Turn notes into revision material"
        description="Paste your notes on the left. Get a summary, key points, important terms, and a quick revision on the right."
      />

      <div className="grid gap-6 lg:grid-cols-2">
        <Card className="flex flex-col p-5 sm:p-6">
          <div className="mb-3 flex items-center justify-between">
            <h2 className="font-semibold text-ink">Your notes</h2>
            {notes.trim() && (
              <p className="text-xs text-ink-soft">{wordCount} words</p>
            )}
          </div>
          <label htmlFor="notes" className="sr-only">
            Your notes
          </label>
          <textarea
            id="notes"
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
            placeholder="Paste your class notes, lecture notes, or anything you want to revise…"
            rows={14}
            className="min-h-64 flex-1 resize-y rounded-md border border-line bg-white px-3 py-2 text-sm leading-relaxed text-ink placeholder:text-ink-soft focus:border-forest focus:outline-none focus:ring-2 focus:ring-forest/20"
          />
          {tooShort && notes.trim() && (
            <p className="mt-2 text-xs text-danger">
              Add a bit more text so there&apos;s something to summarize.
            </p>
          )}
          <div className="mt-4 flex flex-wrap gap-3">
            <Button
              onClick={summarize}
              disabled={!notes.trim() || tooShort || phase === "loading"}
            >
              <Sparkles className="h-4 w-4" aria-hidden="true" />
              Summarize
            </Button>
            <Button variant="secondary" onClick={clearAll}>
              <Eraser className="h-4 w-4" aria-hidden="true" />
              Clear
            </Button>
          </div>
        </Card>

        <Card className="flex flex-col p-5 sm:p-6">
          <div className="mb-3 flex items-center justify-between">
            <h2 className="font-semibold text-ink">Your summary</h2>
            {result && (
              <Button variant="secondary" size="sm" onClick={copySummary}>
                {copied ? (
                  <>
                    <Check className="h-4 w-4 text-success" aria-hidden="true" />
                    Copied
                  </>
                ) : (
                  <>
                    <Copy className="h-4 w-4" aria-hidden="true" />
                    Copy
                  </>
                )}
              </Button>
            )}
          </div>

          <div className="flex-1">
            {phase === "idle" && (
              <EmptyState
                icon={<FileText className="h-6 w-6" aria-hidden="true" />}
                title="Nothing summarized yet"
                description="Add your notes on the left, then press Summarize."
              />
            )}

            {phase === "loading" && (
              <LoadingState label="Summarizing your notes..." />
            )}

            {phase === "error" && (
              <ErrorState
                title="Something went wrong while summarizing your notes."
                message={error}
                onRetry={summarize}
              />
            )}

            {phase === "success" && result && (
              <div className="space-y-5">
                <section>
                  <h3 className="flex items-center gap-2 font-semibold text-ink">
                    <Sparkles className="h-4 w-4 text-forest" aria-hidden="true" />
                    Summary
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-ink">
                    {result.summary}
                  </p>
                </section>

                <section>
                  <h3 className="flex items-center gap-2 font-semibold text-ink">
                    <ListChecks className="h-4 w-4 text-forest" aria-hidden="true" />
                    Key points
                  </h3>
                  <ul className="mt-2 space-y-1.5">
                    {result.keyPoints.map((point, i) => (
                      <li
                        key={i}
                        className="flex gap-2 text-sm leading-relaxed text-ink"
                      >
                        <span
                          className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent"
                          aria-hidden="true"
                        />
                        {point}
                      </li>
                    ))}
                  </ul>
                </section>

                <section>
                  <h3 className="flex items-center gap-2 font-semibold text-ink">
                    <Tags className="h-4 w-4 text-forest" aria-hidden="true" />
                    Important terms
                  </h3>
                  <dl className="mt-2 space-y-2">
                    {result.importantTerms.map((term, i) => (
                      <div
                        key={i}
                        className="rounded-md border border-line bg-cream/60 px-3 py-2"
                      >
                        <dt className="text-sm font-semibold text-forest">
                          {term.term}
                        </dt>
                        <dd className="text-sm leading-relaxed text-ink">
                          {term.definition}
                        </dd>
                      </div>
                    ))}
                  </dl>
                </section>

                <section>
                  <h3 className="flex items-center gap-2 font-semibold text-ink">
                    <ListChecks className="h-4 w-4 text-forest" aria-hidden="true" />
                    Quick revision
                  </h3>
                  <p className="mt-2 rounded-md bg-forest-light px-3 py-2.5 text-sm leading-relaxed text-ink">
                    {result.quickRevision}
                  </p>
                </section>
              </div>
            )}
          </div>
        </Card>
      </div>
    </>
  );
}