import { getAssistantConfig } from "@/features/assistant/config";
import { getConversation } from "@/features/conversations/service";
import { getAIProvider } from "@/lib/ai";
import { AIProviderError, type AIMessage } from "@/lib/ai/AIProvider";
import { HttpError } from "@/lib/http";
import { prisma } from "@/lib/prisma";

function contextSize() {
  const value = Number(process.env.AI_CONTEXT_MESSAGES);
  return Number.isInteger(value) && value > 0 ? value : 10;
}

// Mensajes que ve el usuario según el tipo de fallo.
function providerError(error: unknown) {
  const kind = error instanceof AIProviderError ? error.kind : "unavailable";

  if (kind === "timeout") {
    return new HttpError(
      504,
      "El asistente tardó demasiado en responder. Intenta de nuevo."
    );
  }
  if (kind === "rate_limit") {
    return new HttpError(
      429,
      "Se alcanzó el límite de consultas del asistente. Espera un momento."
    );
  }

  return new HttpError(
    502,
    "El asistente no está disponible en este momento. Intenta de nuevo."
  );
}

export async function sendMessage(
  userId: string,
  conversationId: string,
  message: string
) {
  // Lanza 404 si la conversación no es del usuario.
  const { messages } = await getConversation(userId, conversationId);

  const previous: AIMessage[] = messages.map((item) => ({
    role: item.role === "assistant" ? "assistant" : "user",
    content: item.content,
  }));

  // Reintento: el mensaje ya se guardó, pero quedó sin respuesta.
  const last = previous.at(-1);
  const isRetry = last?.role === "user" && last.content === message;

  if (isRetry) {
    previous.pop();
  } else {
    await prisma.message.create({
      data: { conversationId, role: "user", content: message },
    });
  }

  const settings = await getAssistantConfig();
  let reply: string;

  try {
    // El historial no incluye el mensaje actual; el proveedor lo añade.
    reply = await getAIProvider().generateResponse(
      message,
      previous.slice(-contextSize()),
      settings
    );
  } catch (error) {
    console.error("Error del proveedor de IA:", error);
    throw providerError(error);
  }

  await prisma.$transaction([
    prisma.message.create({
      data: { conversationId, role: "assistant", content: reply },
    }),
    prisma.conversation.update({
      where: { id: conversationId },
      data: { updatedAt: new Date() },
    }),
  ]);

  return reply;
}
