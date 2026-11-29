import { requireUser } from "@/features/auth/session";
import {
  deleteConversation,
  getConversation,
} from "@/features/conversations/service";
import { errorResponse } from "@/lib/http";

type Context = {
  params: Promise<{ id: string }>;
};

// Consultar una conversación propia con sus mensajes
export async function GET(request: Request, { params }: Context) {
  try {
    const user = await requireUser();
    const { id } = await params;
    const conversation = await getConversation(user.id, id);

    return Response.json({ conversation });
  } catch (error) {
    return errorResponse(error, "No se pudo cargar la conversación.");
  }
}

// Eliminar una conversación propia
export async function DELETE(request: Request, { params }: Context) {
  try {
    const user = await requireUser();
    const { id } = await params;
    await deleteConversation(user.id, id);

    return new Response(null, { status: 204 });
  } catch (error) {
    return errorResponse(error, "No se pudo eliminar la conversación.");
  }
}
