import { NextResponse } from "next/server";
import { summarizeNotes } from "@/lib/ai/summarize";

export async function POST(request) {
  try {
    const body = await request.json().catch(() => ({}));
    const notes = typeof body.notes === "string" ? body.notes.trim() : "";

    if (!notes) {
      return NextResponse.json(
        { error: "Add some notes first, then I can summarize them." },
        { status: 400 }
      );
    }
    if (notes.length < 40) {
      return NextResponse.json(
        { error: "Add a bit more text so I have something to summarize." },
        { status: 400 }
      );
    }

    const result = await summarizeNotes({ notes });
    return NextResponse.json(result);
  } catch (error) {
    console.error("Summarization failed:", error);
    return NextResponse.json(
      { error: "Something went wrong while summarizing your notes." },
      { status: 500 }
    );
  }
}