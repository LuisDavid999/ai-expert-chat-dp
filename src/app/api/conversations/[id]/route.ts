
import { conversations } from "@/lib/conversations/store";

type Context = {
  params: Promise<{ id: string }>;
};

// Consultar una conversación individual
export async function GET(
  request: Request,
  { params }: Context
) {
  const { id } = await params;

  const conversation = conversations.find(
    (item) => item.id === id
  );

  if (!conversation) {
    return Response.json(
      { error: "Conversación no encontrada." },
      { status: 404 }
    );
  }

  return Response.json({ conversation });
}

// Agregar un mensaje a una conversación existente
export async function POST(
  request: Request,
  { params }: Context
) {
  try {
    const { id } = await params;
    const body = await request.json();

    const content =
      typeof body.content === "string"
        ? body.content.trim()
        : "";

    const role = body.role;

    if (!content || !["user", "assistant"].includes(role)) {
      return Response.json(
        { error: "Mensaje o rol inválido." },
        { status: 400 }
      );
    }

    const conversation = conversations.find(
      (item) => item.id === id
    );

    if (!conversation) {
      return Response.json(
        { error: "Conversación no encontrada." },
        { status: 404 }
      );
    }

    conversation.messages.push({
      id: Date.now(),
      role,
      content,
    });

    return Response.json({ conversation });
  } catch (error) {
    console.error("Error agregando mensaje:", error);

    return Response.json(
      { error: "No se pudo agregar el mensaje." },
      { status: 500 }
    );
  }
}
