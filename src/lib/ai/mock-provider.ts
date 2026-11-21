
import type { AIProvider } from "./AIProvider";

export class MockProvider implements AIProvider {
  async generateResponse(message: string): Promise<string> {
    await new Promise((resolve) => setTimeout(resolve, 1500));

    return `Soy AI Expert Chat, tu asistente especializado en programación.

He recibido tu consulta: "${message}"

Esta es una respuesta simulada. Próximamente podré ayudarte con explicaciones, generación de código y depuración utilizando inteligencia artificial real.`;
  }
}
