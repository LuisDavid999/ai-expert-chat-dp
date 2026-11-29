import { cookies } from "next/headers";
import { RECOVERY_COOKIE } from "@/features/auth/recovery";
import { loginSchema } from "@/features/auth/schemas";
import { errorResponse, HttpError, parseBody } from "@/lib/http";
import { createClient } from "@/lib/supabase/server";

export async function POST(request: Request) {
  try {
    const credentials = await parseBody(request, loginSchema);
    const supabase = await createClient();
    const { error } = await supabase.auth.signInWithPassword(credentials);

    if (error) {
      console.error("Inicio de sesión rechazado:", error.code);

      if (error.status === 429) {
        throw new HttpError(429, "Demasiados intentos. Espera un momento.");
      }
      if (error.code === "email_not_confirmed") {
        throw new HttpError(401, "Confirma tu correo antes de ingresar.");
      }
      if (error.code === "invalid_credentials") {
        throw new HttpError(401, "Correo o contraseña incorrectos.");
      }

      throw new HttpError(502, "No se pudo iniciar sesión. Intenta de nuevo.");
    }

    // Un ingreso normal anula cualquier permiso de recuperación pendiente.
    (await cookies()).delete(RECOVERY_COOKIE);

    return Response.json({ ok: true });
  } catch (error) {
    return errorResponse(error, "No se pudo iniciar sesión.");
  }
}
