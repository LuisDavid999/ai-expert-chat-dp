// Cambia la contraseña de quien tiene la sesión iniciada.
import { changePasswordSchema } from "@/features/auth/schemas";
import { requireUser } from "@/features/auth/session";
import { errorResponse, HttpError, parseBody } from "@/lib/http";
import { createClient } from "@/lib/supabase/server";

const tooManyAttempts = () =>
  new HttpError(429, "Demasiados intentos. Espera un momento.");

const updateMessages: Record<string, string> = {
  same_password: "La nueva contraseña debe ser distinta de la actual.",
  weak_password: "La nueva contraseña es demasiado débil.",
};

export async function POST(request: Request) {
  try {
    // El correo sale de la sesión: nadie puede cambiar la contraseña de otra cuenta.
    const user = await requireUser();
    const { currentPassword, newPassword } = await parseBody(
      request,
      changePasswordSchema
    );
    const supabase = await createClient();

    // Verifica la contraseña actual. Además renueva la sesión, que Supabase
    // puede exigir reciente para permitir el cambio.
    const { error: signInError } = await supabase.auth.signInWithPassword({
      email: user.email,
      password: currentPassword,
    });

    if (signInError) {
      console.error("Verificación de contraseña rechazada:", signInError.code);

      if (signInError.status === 429) throw tooManyAttempts();
      if (signInError.code === "invalid_credentials") {
        // 400 y no 401: la sesión sigue siendo válida.
        throw new HttpError(400, "La contraseña actual no es correcta.");
      }

      throw new HttpError(502, "No se pudo verificar la contraseña actual.");
    }

    const { error: updateError } = await supabase.auth.updateUser({
      password: newPassword,
      current_password: currentPassword,
    });

    if (updateError) {
      console.error("Cambio de contraseña rechazado:", updateError.code);

      if (updateError.status === 429) throw tooManyAttempts();

      const message = updateMessages[updateError.code ?? ""];
      if (message) throw new HttpError(400, message);

      throw new HttpError(502, "No se pudo cambiar la contraseña.");
    }

    // La contraseña ya cambió: un fallo aquí se informa, pero no es un error.
    const { error: signOutError } = await supabase.auth.signOut({
      scope: "others",
    });

    if (signOutError) {
      console.error("No se cerraron otras sesiones:", signOutError.code);
    }

    return Response.json({ ok: true, otherSessionsClosed: !signOutError });
  } catch (error) {
    return errorResponse(error, "No se pudo cambiar la contraseña.");
  }
}
