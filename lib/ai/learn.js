import "server-only";
import { generateStructured } from "./structured";
import { learnSchema } from "./schemas";

const difficultyGuides = {
  Beginner: "Start from the very basics. Avoid jargon and define every term you use.",
  Intermediate: "Assume the learner already knows the fundamentals. Go deeper into how it works.",
  Advanced: "Assume solid prior knowledge. Focus on depth, nuance, trade-offs, and edge cases.",
};

export async function generateLearn({ topic, difficulty }) {
  const guide = difficultyGuides[difficulty] || difficultyGuides.Beginner;

  return generateStructured({
    system:
      "You are a clear, patient study tutor who explains topics in plain, well-structured language. Never invent facts. If you are unsure about something, say so.",
    prompt: `Explain the topic "${topic}" at ${difficulty} level.

Difficulty guidance: ${guide}

Return a JSON object with exactly this shape:
{
  "overview": "concise plain-language overview, 2-3 sentences",
  "keyConcepts": [ { "title": "short title", "description": "clear description" } ],
  "example": { "explanation": "practical example", "code": "code only for programming topics, otherwise omit", "output": "what the code produces, only when relevant, otherwise omit" },
  "commonMistakes": [ { "mistake": "the misunderstanding", "why": "why people make it" } ],
  "quickCheck": [ { "question": "short question", "answer": "the answer" } ]
}

Rules:
- keyConcepts: 3 to 6 items.
- example.code and example.output: include only when the topic is a programming concept; omit both for non-programming topics.
- commonMistakes: 2 to 4 items.
- quickCheck: exactly 2 items.
Keep the whole explanation useful but not bloated.`,
    schema: learnSchema,
  });
}