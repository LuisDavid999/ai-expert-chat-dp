import { registerSchema } from "@/features/auth/schemas";
import { errorResponse, HttpError, parseBody } from "@/lib/http";
import { createClient } from "@/lib/supabase/server";

const messages: Record<string, string> = {
  user_already_exists: "Ya existe una cuenta con ese correo.",
  weak_password: "La contraseña es demasiado débil.",
  over_email_send_rate_limit:
    "Se alcanzó el límite de correos. Intenta más tarde.",
  signup_disabled: "El registro está deshabilitado.",
  email_address_invalid: "Ese correo no es válido.",
};

export async function POST(request: Request) {
  try {
    const { name, email, password } = await parseBody(request, registerSchema);
    const supabase = await createClient();

    const { data, error } = await supabase.auth.signUp({
      email,
      password,
      options: {
        data: { name },
        emailRedirectTo: new URL("/api/auth/callback", request.url).toString(),
      },
    });

    if (error) {
      console.error("Registro rechazado:", error.code);
      throw new HttpError(
        error.status === 429 ? 429 : 400,
        messages[error.code ?? ""] ?? "No se pudo crear la cuenta."
      );
    }

    // Sin sesión: el proyecto de Supabase exige confirmar el correo.
    return Response.json(
      { needsConfirmation: !data.session },
      { status: 201 }
    );
  } catch (error) {
    return errorResponse(error, "No se pudo crear la cuenta.");
  }
}
