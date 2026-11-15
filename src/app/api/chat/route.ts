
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

    // Simular el tiempo de respuesta del asistente (2 segundos)
    await new Promise((resolve) => setTimeout(resolve, 2000));

    return Response.json({
      reply: `Esta es una respuesta simulada del asistente. Recibí tu mensaje: "${message}".`,
    });
  } catch (error) {
    console.error("Error en el endpoint de chat:", error);

    return Response.json(
      { error: "No se pudo procesar la solicitud." },
      { status: 400 }
    );
  }
}

