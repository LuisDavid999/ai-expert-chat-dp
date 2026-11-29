import type { AIProvider } from "./AIProvider";
import { MockProvider } from "./mock-provider";
import { GeminiProvider } from "./gemini-provider";

export function getAIProvider(): AIProvider {
  const provider = process.env.AI_PROVIDER || "mock";

  if (provider === "gemini") {
    return new GeminiProvider();
  }

  return new MockProvider();
}