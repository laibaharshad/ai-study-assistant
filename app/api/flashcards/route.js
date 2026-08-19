import { NextResponse } from "next/server";
import { generateFlashcards } from "@/lib/ai/flashcards";

export async function POST(request) {
  try {
    const body = await request.json().catch(() => ({}));
    const topic = typeof body.topic === "string" ? body.topic.trim() : "";

    if (!topic) {
      return NextResponse.json(
        { error: "Please enter a topic for the flashcards." },
        { status: 400 }
      );
    }

    const result = await generateFlashcards({ topic });
    return NextResponse.json(result);
  } catch (error) {
    console.error("Flashcard generation failed:", error);
    return NextResponse.json(
      { error: "Something went wrong while building your flashcards." },
      { status: 500 }
    );
  }
}