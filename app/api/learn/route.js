import { NextResponse } from "next/server";
import { generateLearn } from "@/lib/ai/learn";

export async function POST(request) {
  try {
    const body = await request.json().catch(() => ({}));
    const topic = typeof body.topic === "string" ? body.topic.trim() : "";
    const difficulty = body.difficulty || "Beginner";

    if (!topic) {
      return NextResponse.json(
        { error: "Please enter a topic to study." },
        { status: 400 }
      );
    }

    const result = await generateLearn({ topic, difficulty });
    return NextResponse.json(result);
  } catch (error) {
    console.error("Learn generation failed:", error);
    return NextResponse.json(
      { error: "Something went wrong while creating your explanation." },
      { status: 500 }
    );
  }
}