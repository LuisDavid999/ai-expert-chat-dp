import type { Metadata } from "next";
import { AuthForm } from "@/features/auth/components/AuthForm";

export const metadata: Metadata = { title: "Crear cuenta · AI Expert Chat" };

export default function RegisterPage() {
  return <AuthForm mode="register" />;
}
