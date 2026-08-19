import { z } from "zod";

export const quizQuestionSchema = z.object({
  question: z.string(),
  options: z.array(z.string()).length(4),
  correctIndex: z.number().int().min(0).max(3),
  explanation: z.string(),
});

export const quizSchema = z.object({
  questions: z.array(quizQuestionSchema),
});

export const learnSchema = z.object({
  overview: z.string(),
  keyConcepts: z.array(
    z.object({
      title: z.string(),
      description: z.string(),
    })
  ),
  example: z.object({
    explanation: z.string(),
    code: z.string().optional(),
    output: z.string().optional(),
  }),
  commonMistakes: z.array(
    z.object({
      mistake: z.string(),
      why: z.string(),
    })
  ),
  quickCheck: z.array(
    z.object({
      question: z.string(),
      answer: z.string(),
    })
  ),
});

export const flashcardsSchema = z.object({
  cards: z.array(
    z.object({
      front: z.string(),
      back: z.string(),
    })
  ),
});

export const summarizeSchema = z.object({
  summary: z.string(),
  keyPoints: z.array(z.string()),
  importantTerms: z.array(
    z.object({
      term: z.string(),
      definition: z.string(),
    })
  ),
  quickRevision: z.string(),
});

export const studyPlanSchema = z.object({
  overview: z.string().optional(),
  days: z.array(
    z.object({
      day: z.number().int().positive(),
      topic: z.string(),
      time: z.string(),
      activity: z.string(),
    })
  ),
});