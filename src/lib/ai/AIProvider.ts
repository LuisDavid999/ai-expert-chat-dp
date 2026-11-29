export type AIMessage = {
  role: "user" | "assistant";
  content: string;
};

// Configuración que el administrador guarda en la base de datos.
export type AssistantSettings = {
  systemPrompt: string;
  model: string;
  temperature: number;
};

export type AIErrorKind = "timeout" | "rate_limit" | "unavailable";

export class AIProviderError extends Error {
  kind: AIErrorKind;

  constructor(kind: AIErrorKind, cause: unknown) {
    super(`Error del proveedor de IA (${kind})`, { cause });
    this.kind = kind;
  }
}

export interface AIProvider {
  // history no incluye el mensaje actual.
  generateResponse(
    message: string,
    history: AIMessage[],
    settings: AssistantSettings
  ): Promise<string>;
}
