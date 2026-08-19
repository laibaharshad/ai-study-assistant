import { NextResponse } from "next/server";
import { generatePracticeQuestion } from "@/lib/ai/quiz";

export async function POST(request) {
  try {
    const body = await request.json().catch(() => ({}));
    const topic = typeof body.topic === "string" ? body.topic.trim() : "";
    const concept = typeof body.concept === "string" ? body.concept.trim() : "";

    if (!topic && !concept) {
      return NextResponse.json(
        { error: "I need a topic or concept to create a practice question." },
        { status: 400 }
      );
    }

    const question = await generatePracticeQuestion({
      topic: topic || concept,
      concept: concept || topic,
    });
    return NextResponse.json(question);
  } catch (error) {
    console.error("Practice question generation failed:", error);
    return NextResponse.json(
      { error: "Something went wrong while creating a practice question." },
      { status: 500 }
    );
  }
}