import type { Metadata } from "next";
import { AuthForm } from "@/features/auth/components/AuthForm";

export const metadata: Metadata = { title: "Iniciar sesión · AI Expert Chat" };

// Solo se muestran estos avisos; nunca el texto que venga en la dirección.
const notices: Record<string, string> = {
  contrasena: "Contraseña actualizada. Ingresa con la nueva.",
  enlace:
    "El enlace no es válido, ya se usó o se abrió en otro navegador. Si confirmabas tu cuenta, intenta ingresar; si recuperabas la contraseña, pide un enlace nuevo.",
};

export default async function LoginPage({
  searchParams,
}: {
  searchParams: Promise<{ aviso?: string | string[] }>;
}) {
  const { aviso } = await searchParams;

  return (
    <AuthForm
      mode="login"
      initialNotice={
        typeof aviso === "string" && Object.hasOwn(notices, aviso)
          ? notices[aviso]
          : ""
      }
    />
  );
}
