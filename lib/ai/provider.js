import "server-only";
import { createOpenAICompatible } from "@ai-sdk/openai-compatible";

const openrouter = createOpenAICompatible({
  name: "openrouter",
  baseURL: "https://openrouter.ai/api/v1",
  apiKey: process.env.OPENROUTER_API_KEY,
  supportsStructuredOutputs: false,
});

export function getModel() {
  const modelId = process.env.AI_MODEL || "openai/gpt-4o-mini";
  return openrouter.chatModel(modelId);
}