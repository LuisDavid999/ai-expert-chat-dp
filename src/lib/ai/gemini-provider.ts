import { ApiError, GoogleGenAI } from "@google/genai";
import {
  AIProviderError,
  type AIErrorKind,
  type AIMessage,
  type AIProvider,
  type AssistantSettings,
} from "./AIProvider";

// Por intento. Con un reintento queda por debajo de maxDuration en /api/chat.
const TIMEOUT_MS = 25_000;

function errorKind(error: unknown): AIErrorKind {
  if (error instanceof ApiError) {
    if (error.status === 429) return "rate_limit";
    if (error.status === 408 || error.status === 504) return "timeout";
    return "unavailable";
  }

  const name = error instanceof Error ? error.name : "";
  return name === "AbortError" || name === "TimeoutError"
    ? "timeout"
    : "unavailable";
}

export class GeminiProvider implements AIProvider {
  async generateResponse(
    message: string,
    history: AIMessage[],
    settings: AssistantSettings
  ): Promise<string> {
    const apiKey = process.env.GEMINI_API_KEY;

    if (!apiKey) {
      throw new AIProviderError(
        "unavailable",
        new Error("No está configurada GEMINI_API_KEY.")
      );
    }

    const ai = new GoogleGenAI({ apiKey });

    const contents = [
      ...history.map((item) => ({
        role: item.role === "assistant" ? "model" : "user",
        parts: [{ text: item.content }],
      })),
      {
        role: "user",
        parts: [{ text: message }],
      },
    ];

    try {
      const response = await ai.models.generateContent({
        model: settings.model,
        contents,
        config: {
          systemInstruction: settings.systemPrompt,
          temperature: settings.temperature,
          httpOptions: {
            timeout: TIMEOUT_MS,
            // Un reintento ante fallos temporales del servidor.
            retryOptions: {
              attempts: 2,
              httpStatusCodes: [500, 502, 503, 504],
            },
          },
        },
      });

      const reply = response.text?.trim();

      if (!reply) {
        throw new Error("Gemini no generó una respuesta.");
      }

      return reply;
    } catch (error) {
      throw new AIProviderError(errorKind(error), error);
    }
  }
}
