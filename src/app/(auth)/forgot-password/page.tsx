import type { Metadata } from "next";
import { ForgotPasswordForm } from "@/features/auth/components/ForgotPasswordForm";

export const metadata: Metadata = {
  title: "Recuperar contraseña · AI Expert Chat",
};

export default function ForgotPasswordPage() {
  return <ForgotPasswordForm />;
}
