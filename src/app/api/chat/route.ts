
import { getAIProvider } from "@/lib/ai";
import { conversations } from "@/lib/conversations/store";

export async function POST(request: Request) {
  try {
    const body = await request.json();

    const message =
      typeof body.message === "string" ? body.message.trim() : "";

    const conversationId =
      typeof body.conversationId === "string"
        ? body.conversationId
        : "";

    if (!message || !conversationId) {
      return Response.json(
        { error: "El mensaje y el identificador de conversación son obligatorios." },
        { status: 400 }
      );
    }

    const conversation = conversations.find(
      (item) => item.id === conversationId
    );

    if (!conversation) {
      return Response.json(
        { error: "Conversación no encontrada." },
        { status: 404 }
      );
    }

    const history = conversation.messages.map((item) => ({
      role: item.role,
      content: item.content,
    }));

    const provider = getAIProvider();

    const reply = await provider.generateResponse(
      message,
      history
    );

    conversation.messages.push({
      id: Date.now(),
      role: "assistant",
      content: reply,
    });

    return Response.json({
      reply,
      conversationId: conversation.id,
    });
  } catch (error) {
    console.error("Error en el endpoint de chat:", error);

    return Response.json(
      { error: "No se pudo procesar la solicitud." },
      { status: 500 }
    );
  }
}
