
import { getAIProvider } from "@/lib/ai";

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

    const provider = getAIProvider();
    const reply = await provider.generateResponse(message);

    return Response.json({ reply });
  } catch (error) {
    console.error("Error en el endpoint de chat:", error);

    return Response.json(
      { error: "No se pudo procesar la solicitud." },
      { status: 500 }
    );
  }
}
