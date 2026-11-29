import { requireUser } from "@/features/auth/session";
import { createConversationSchema } from "@/features/conversations/schemas";
import {
  createConversation,
  listConversations,
} from "@/features/conversations/service";
import { errorResponse, parseBody } from "@/lib/http";

// Conversaciones propias, sin mensajes
export async function GET() {
  try {
    const user = await requireUser();
    const conversations = await listConversations(user.id);

    return Response.json({ conversations });
  } catch (error) {
    return errorResponse(error, "No se pudieron cargar las conversaciones.");
  }
}

// Crea una conversación vacía; los mensajes se envían por /api/chat
export async function POST(request: Request) {
  try {
    const user = await requireUser();
    const { title } = await parseBody(request, createConversationSchema);
    const conversation = await createConversation(user.id, title);

    return Response.json({ conversation }, { status: 201 });
  } catch (error) {
    return errorResponse(error, "No se pudo crear la conversación.");
  }
}
