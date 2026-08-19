import { NextResponse } from "next/server";
import { generateStudyPlan } from "@/lib/ai/plan";

export async function POST(request) {
  try {
    const body = await request.json().catch(() => ({}));
    const subject = typeof body.subject === "string" ? body.subject.trim() : "";
    const goal = typeof body.goal === "string" ? body.goal.trim() : "";
    const level = body.level || "Beginner";

    const days = Math.min(Math.max(Number(body.days) || 7, 3), 30);
    const hoursPerDay = Math.min(Math.max(Number(body.hoursPerDay) || 2, 1), 10);

    if (!subject) {
      return NextResponse.json(
        { error: "Please enter a subject for your study plan." },
        { status: 400 }
      );
    }
    if (!goal) {
      return NextResponse.json(
        { error: "Please describe your goal so I can build a fitting plan." },
        { status: 400 }
      );
    }

    const result = await generateStudyPlan({
      subject,
      goal,
      days,
      hoursPerDay,
      level,
    });
    return NextResponse.json(result);
  } catch (error) {
    console.error("Study plan generation failed:", error);
    return NextResponse.json(
      { error: "Something went wrong while creating your study plan." },
      { status: 500 }
    );
  }
}