
import { GoogleGenAI } from "@google/genai";
import type { AIProvider, AIMessage } from "./AIProvider";

const SYSTEM_INSTRUCTION = `
Eres AI Expert Chat, un asistente experto en programación
y desarrollo de software.

Tus funciones son:
- Explicar conceptos de programación.
- Generar y revisar código.
- Detectar y corregir errores.
- Ayudar con frontend, backend, bases de datos y APIs.
- Enseñar buenas prácticas de desarrollo.

Responde en español, con explicaciones claras,
ejemplos prácticos y código organizado.
Adapta tus respuestas al nivel del usuario.
`;

export class GeminiProvider implements AIProvider {
  async generateResponse(
    message: string,
    history: AIMessage[] = []
  ): Promise<string> {
    const apiKey = process.env.GEMINI_API_KEY;

    if (!apiKey) {
      throw new Error("No está configurada GEMINI_API_KEY.");
    }

    const ai = new GoogleGenAI({ apiKey });

    const contents = [
      ...history.slice(-10).map((item) => ({
        role: item.role === "assistant" ? "model" : "user",
        parts: [{ text: item.content }],
      })),
      {
        role: "user",
        parts: [{ text: message }],
      },
    ];

    const response = await ai.models.generateContent({
      model: process.env.GEMINI_MODEL || "gemini-2.5-flash",
      contents,
      config: {
        systemInstruction: SYSTEM_INSTRUCTION,
      },
    });

    const reply = response.text?.trim();

    if (!reply) {
      throw new Error("Gemini no generó una respuesta.");
    }

    return reply;
  }
}
