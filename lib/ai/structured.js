import "server-only";
import { generateText } from "ai";
import { getModel } from "./provider";

function stripCodeFences(text) {
  const trimmed = text.trim();
  const fenced = trimmed.match(/^```(?:json)?\s*([\s\S]*?)\s*```$/);
  return fenced ? fenced[1].trim() : trimmed;
}

const jsonInstruction =
  "Your entire reply must be a single valid JSON value with no surrounding text, no markdown, and no code fences.";

export async function generateStructured({
  system = "",
  prompt,
  schema,
  maxOutputTokens = 4096,
  maxRetries = 2,
}) {
  const model = getModel();
  const fullSystem = system ? `${system}\n\n${jsonInstruction}` : jsonInstruction;
  let currentPrompt = prompt;

  for (let attempt = 0; attempt <= maxRetries; attempt += 1) {
    const { text } = await generateText({
      model,
      system: fullSystem,
      prompt: currentPrompt,
      maxOutputTokens,
      providerOptions: {
        openrouter: { response_format: { type: "json_object" } },
      },
    });

    const raw = stripCodeFences(text);
    try {
      const value = JSON.parse(raw);
      return schema.parse(value);
    } catch (err) {
      if (attempt >= maxRetries) {
        throw new Error(
          "The AI did not return a valid response. Please try again."
        );
      }
      currentPrompt = `${prompt}\n\nYour previous reply could not be read as JSON (${err.message}). Reply again with only the valid JSON the requested structure requires.`;
    }
  }

  throw new Error("The AI did not return a valid response. Please try again.");
}