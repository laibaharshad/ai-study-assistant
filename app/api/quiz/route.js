import { NextResponse } from "next/server";
import { generateQuiz } from "@/lib/ai/quiz";

export async function POST(request) {
  try {
    const body = await request.json().catch(() => ({}));
    const topic = typeof body.topic === "string" ? body.topic.trim() : "";
    const difficulty = body.difficulty || "Medium";
    const count = Number(body.count) === 10 ? 10 : 5;

    if (!topic) {
      return NextResponse.json(
        { error: "Please enter a topic for the quiz." },
        { status: 400 }
      );
    }

    const result = await generateQuiz({ topic, difficulty, count });
    return NextResponse.json(result);
  } catch (error) {
    console.error("Quiz generation failed:", error);
    return NextResponse.json(
      { error: "Something went wrong while creating your quiz." },
      { status: 500 }
    );
  }
}