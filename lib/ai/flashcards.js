import "server-only";
import { generateStructured } from "./structured";
import { flashcardsSchema } from "./schemas";

export async function generateFlashcards({ topic }) {
  return generateStructured({
    system:
      "You create accurate, concise revision flashcards for studying. Front is a short question or concept; back is a clear answer or explanation.",
    prompt: `Create a set of flashcards for learning "${topic}".

Return a JSON object with exactly this shape:
{
  "cards": [
    { "front": "short question or concept", "back": "clear, concise answer or explanation (1-3 sentences)" }
  ]
}

Rules:
- cards: between 5 and 10 items.
- Cover the most important ideas of the topic.
- Avoid trivia.`,
    schema: flashcardsSchema,
  });
}