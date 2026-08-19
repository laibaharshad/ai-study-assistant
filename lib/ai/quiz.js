import "server-only";
import { generateStructured } from "./structured";
import { quizSchema, quizQuestionSchema } from "./schemas";

const difficultyGuides = {
  Easy: "Questions should test basic recall and simple understanding.",
  Medium: "Questions should test real understanding and require some reasoning.",
  Hard: "Questions should be challenging and require deeper reasoning or applying multiple ideas.",
};

const questionShape = `{
  "question": "clear, self-contained question",
  "options": ["exactly 4 plausible options"],
  "correctIndex": "0-3, the index of the correct option",
  "explanation": "short, helpful explanation of the correct answer"
}`;

export async function generateQuiz({ topic, difficulty, count }) {
  const guide = difficultyGuides[difficulty] || difficultyGuides.Medium;

  return generateStructured({
    system:
      "You write accurate, fair multiple-choice questions. Each question has exactly four options and exactly one correct answer. The correct answer must match the index you report.",
    prompt: `Create a ${count}-question quiz about "${topic}" at ${difficulty} difficulty.

Difficulty guidance: ${guide}

Return a JSON object with exactly this shape:
{
  "questions": [ ${questionShape} ]
}

Rules:
- questions: exactly ${count} items.
- Each question has exactly 4 options and exactly one correct answer; correctIndex must point to the correct option.
- Make the four options plausible so the question is not trivial.
- Keep explanations concise and instructive.`,
    schema: quizSchema,
  });
}

export async function generatePracticeQuestion({ topic, concept }) {
  return generateStructured({
    system:
      "You write accurate, fair multiple-choice questions. Each question has exactly four options and exactly one correct answer. The correct answer must match the index you report.",
    prompt: `Create ONE practice multiple-choice question to help a learner who got a question wrong about "${concept}" while studying "${topic}".

The question should test the same idea from a slightly different angle so the learner can practice it again.

Return a JSON object with exactly this shape:
${questionShape}

Rules:
- exactly 4 options and one correct answer; correctIndex must point to the correct option.
- Keep the explanation short and helpful.`,
    schema: quizQuestionSchema,
  });
}