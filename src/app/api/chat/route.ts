import { requireUser } from "@/features/auth/session";
import { sendMessage } from "@/features/chat/service";
import { chatSchema } from "@/features/conversations/schemas";
import { errorResponse, parseBody } from "@/lib/http";

// Tiempo suficiente para un intento y un reintento del proveedor.
export const maxDuration = 60;

export async function POST(request: Request) {
  try {
    const user = await requireUser();
    const { conversationId, message } = await parseBody(request, chatSchema);
    const reply = await sendMessage(user.id, conversationId, message);

    return Response.json({ reply, conversationId });
  } catch (error) {
    return errorResponse(error, "No se pudo procesar la solicitud.");
  }
}
