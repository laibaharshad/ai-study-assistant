import "server-only";
import { generateStructured } from "./structured";
import { summarizeSchema } from "./schemas";

export async function summarizeNotes({ notes }) {
  return generateStructured({
    system:
      "You turn raw notes into clear, well-organized revision material. Keep the meaning of the original notes; do not invent facts that are not in them.",
    prompt: `Summarize the following study notes into revision material.

Notes:
"""
${notes}
"""

Return a JSON object with exactly this shape:
{
  "summary": "short overview, 2-4 sentences",
  "keyPoints": ["most important point 1", "most important point 2", "..."],
  "importantTerms": [ { "term": "key term", "definition": "short definition" } ],
  "quickRevision": "very short revision version, a few sentences or a compact list, skimmable before an exam"
}

Keep it faithful to the notes and concise.`,
    schema: summarizeSchema,
  });
}