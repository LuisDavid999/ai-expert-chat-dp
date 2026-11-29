import { z } from "zod";

export class HttpError extends Error {
  status: number;

  constructor(status: number, message: string) {
    super(message);
    this.status = status;
  }
}

// Lee el cuerpo JSON y lo valida contra un esquema.
export async function parseBody<T extends z.ZodType>(
  request: Request,
  schema: T
): Promise<z.infer<T>> {
  const body = await request.json().catch(() => {
    throw new HttpError(400, "El cuerpo de la solicitud no es válido.");
  });

  const result = schema.safeParse(body);

  if (!result.success) {
    throw new HttpError(400, result.error.issues[0].message);
  }

  return result.data;
}

// Convierte cualquier error en una respuesta { error } sin filtrar detalles internos.
export function errorResponse(error: unknown, fallback: string) {
  if (error instanceof HttpError) {
    return Response.json({ error: error.message }, { status: error.status });
  }

  console.error(fallback, error);

  return Response.json({ error: fallback }, { status: 500 });
}
