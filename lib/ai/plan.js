import "server-only";
import { generateStructured } from "./structured";
import { studyPlanSchema } from "./schemas";

const levelGuides = {
  Beginner: "The learner is new to this subject, so start with fundamentals and build up gradually.",
  Intermediate: "The learner knows the basics and can move through them quickly before going deeper.",
  Advanced: "The learner is experienced, so keep foundational review brief and focus on advanced topics.",
};

export async function generateStudyPlan({ subject, goal, days, hoursPerDay, level }) {
  const guide = levelGuides[level] || levelGuides.Beginner;

  return generateStructured({
    system:
      "You build realistic, achievable study plans. Each day must fit into the learner's available time. Do not create unrealistic schedules.",
    prompt: `Create a ${days}-day study plan for learning "${subject}" with the goal "${goal}".

The learner can study about ${hoursPerDay} hours per day.
Level guidance: ${guide}

Return a JSON object with exactly this shape:
{
  "overview": "1-2 sentence overview of the plan",
  "days": [
    { "day": 1, "topic": "specific topic for the day", "time": "approximate time, e.g. \"1.5h\"", "activity": "specific suggested activity" }
  ]
}

Rules:
- days: exactly ${days} items, day numbering starting at 1.
- time values must be consistent with ${hoursPerDay} hours available per day.
- Topics should follow a sensible learning order.
- Keep each day focused; do not try to cover more than is realistic.`,
    schema: studyPlanSchema,
  });
}