// Destino de los enlaces de correo: confirmación de cuenta y recuperación.
import { cookies } from "next/headers";
import { NextResponse } from "next/server";
import {
  createRecoveryToken,
  RECOVERY_COOKIE,
  recoveryCookieOptions,
} from "@/features/auth/recovery";
import { createClient } from "@/lib/supabase/server";

export async function GET(request: Request) {
  const code = new URL(request.url).searchParams.get("code");
  const redirectTo = (path: string) =>
    NextResponse.redirect(new URL(path, request.url));

  if (code) {
    const supabase = await createClient();
    const { data, error } = await supabase.auth.exchangeCodeForSession(code);

    if (!error) {
      // La librería marca así los códigos pedidos para recuperar la contraseña.
      const redirectType = (data as { redirectType?: string | null })
        .redirectType;

      if (redirectType !== "recovery") return redirectTo("/chat");

      const cookieStore = await cookies();
      cookieStore.set(
        RECOVERY_COOKIE,
        createRecoveryToken(data.user.id),
        recoveryCookieOptions
      );

      return redirectTo("/reset-password");
    }

    console.error("Enlace de correo rechazado:", error.code);
  }

  // Enlace vencido, ya usado o abierto en un navegador distinto.
  return redirectTo("/login?aviso=enlace");
}
