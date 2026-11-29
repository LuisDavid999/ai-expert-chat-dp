// Envía el enlace para recuperar la contraseña.
import { forgotPasswordSchema } from "@/features/auth/schemas";
import { errorResponse, parseBody } from "@/lib/http";
import { createClient } from "@/lib/supabase/server";

export async function POST(request: Request) {
  try {
    const { email } = await parseBody(request, forgotPasswordSchema);
    const supabase = await createClient();

    const { error } = await supabase.auth.resetPasswordForEmail(email, {
      redirectTo: new URL("/api/auth/callback", request.url).toString(),
    });

    // Se responde igual exista o no la cuenta, para no revelar qué correos
    // están registrados. El motivo del fallo queda en los registros.
    if (error) {
      console.error("No se envió el correo de recuperación:", error.code);
    }

    return Response.json({ ok: true });
  } catch (error) {
    return errorResponse(error, "No se pudo procesar la solicitud.");
  }
}
