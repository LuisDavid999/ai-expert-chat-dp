// Fija la contraseña nueva después de abrir un enlace de recuperación.
import { cookies } from "next/headers";
import { isValidRecoveryToken, RECOVERY_COOKIE } from "@/features/auth/recovery";
import { resetPasswordSchema } from "@/features/auth/schemas";
import { requireUser } from "@/features/auth/session";
import { errorResponse, HttpError, parseBody } from "@/lib/http";
import { createClient } from "@/lib/supabase/server";

const updateMessages: Record<string, string> = {
  same_password: "La nueva contraseña debe ser distinta de la anterior.",
  weak_password: "La nueva contraseña es demasiado débil.",
};

export async function POST(request: Request) {
  try {
    const user = await requireUser();
    const cookieStore = await cookies();

    // Una sesión normal no basta: para eso está el cambio desde "Cuenta".
    if (
      !isValidRecoveryToken(cookieStore.get(RECOVERY_COOKIE)?.value, user.id)
    ) {
      throw new HttpError(
        403,
        "El enlace de recuperación no es válido o expiró. Solicita uno nuevo."
      );
    }

    const { newPassword } = await parseBody(request, resetPasswordSchema);
    const supabase = await createClient();
    const { error } = await supabase.auth.updateUser({ password: newPassword });

    if (error) {
      console.error("Restablecimiento rechazado:", error.code);

      if (error.status === 429) {
        throw new HttpError(429, "Demasiados intentos. Espera un momento.");
      }

      const message = updateMessages[error.code ?? ""];
      if (message) throw new HttpError(400, message);

      throw new HttpError(502, "No se pudo cambiar la contraseña.");
    }

    // El permiso es de un solo uso y se cierran todas las sesiones.
    cookieStore.delete(RECOVERY_COOKIE);
    const { error: signOutError } = await supabase.auth.signOut({
      scope: "global",
    });

    if (signOutError) {
      console.error("No se cerraron las sesiones:", signOutError.code);
    }

    return Response.json({ ok: true });
  } catch (error) {
    return errorResponse(error, "No se pudo cambiar la contraseña.");
  }
}
