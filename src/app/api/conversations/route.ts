
import { conversations } from "@/lib/conversations/store";

export async function GET() {
  return Response.json({ conversations });
}

export async function POST(request: Request) {
  try {
    const body = await request.json();

    const message =
      typeof body.message === "string" ? body.message.trim() : "";

    if (!message) {
      return Response.json(
        { error: "El mensaje no puede estar vacío." },
        { status: 400 }
      );
    }

    const conversation = {
      id: crypto.randomUUID(),
      title: message.slice(0, 40),
      messages: [
        {
          id: Date.now(),
          role: "user" as const,
          content: message,
        },
      ],
      createdAt: new Date().toISOString(),
    };

    conversations.push(conversation);

    return Response.json(
      { conversation },
      { status: 201 }
    );
  } catch (error) {
    console.error("Error creando conversación:", error);

    return Response.json(
      { error: "No se pudo crear la conversación." },
      { status: 500 }
    );
  }
}
