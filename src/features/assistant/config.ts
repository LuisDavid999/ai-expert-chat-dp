// Punto de contacto del PRD: getAssistantConfig(). Solo servidor.
import type { AssistantSettings } from "@/lib/ai/AIProvider";
import { HttpError } from "@/lib/http";
import { prisma } from "@/lib/prisma";

// Se lee en cada mensaje para que un cambio del administrador aplique de inmediato.
export async function getAssistantConfig(): Promise<AssistantSettings> {
  const config = await prisma.assistantConfig.findUnique({
    where: { id: 1 },
    select: { systemPrompt: true, model: true, temperature: true },
  });

  if (!config) {
    throw new HttpError(503, "El asistente aún no está configurado.");
  }

  return config;
}
