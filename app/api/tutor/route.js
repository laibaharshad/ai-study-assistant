import { streamText } from "ai";
import { getModel } from "@/lib/ai/provider";

const MAX_MESSAGES = 12;

export async function POST(request) {
  try {
    const body = await request.json().catch(() => ({}));
    const rawMessages = Array.isArray(body.messages) ? body.messages : [];
    const topic = typeof body.topic === "string" ? body.topic.trim() : "";

    const messages = rawMessages
      .filter(
        (m) =>
          m &&
          (m.role === "user" || m.role === "assistant") &&
          typeof m.content === "string" &&
          m.content.trim()
      )
      .map((m) => ({ role: m.role, content: m.content }))
      .slice(-MAX_MESSAGES);

    if (messages.length === 0) {
      return Response.json(
        { error: "Please ask a question first." },
        { status: 400, headers: { "Content-Type": "application/json" } }
      );
    }

    const system = topic
      ? `You are a patient study tutor for a learner who is currently studying "${topic}". Stay on topic when possible, use plain language, and give focused, useful answers. Ask a clarifying question only when truly needed.`
      : `You are a patient study tutor. Use plain language, keep answers focused, and be encouraging without being gimmicky. If asked for an example, provide one that is concrete and practical.`;

    const result = streamText({
      model: getModel(),
      system,
      messages,
      maxOutputTokens: 2048,
    });

    return result.toTextStreamResponse();
  } catch (error) {
    console.error("Tutor request failed:", error);
    return Response.json(
      { error: "Something went wrong while talking to your tutor." },
      { status: 500, headers: { "Content-Type": "application/json" } }
    );
  }
}