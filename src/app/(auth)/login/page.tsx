import type { Metadata } from "next";
import { AuthForm } from "@/features/auth/components/AuthForm";

export const metadata: Metadata = { title: "Iniciar sesión · AI Expert Chat" };

export default function LoginPage() {
  return <AuthForm mode="login" />;
}
