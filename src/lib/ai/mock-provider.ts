
import type { AIProvider, AIMessage } from "./AIProvider";

export class MockProvider implements AIProvider {
  async generateResponse(
    message: string,
    history: AIMessage[] = []
  ): Promise<string> {
    await new Promise((resolve) => setTimeout(resolve, 1500));

    return `Soy AI Expert Chat, tu asistente especializado en programación.

He recibido tu consulta: "${message}"

Actualmente tengo acceso a ${history.length} mensajes anteriores de esta conversación.

Esta es una respuesta simulada.`;
  }
}

