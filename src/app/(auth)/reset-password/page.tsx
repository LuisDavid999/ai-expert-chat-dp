import type { Metadata } from "next";
import { cookies } from "next/headers";
import Link from "next/link";
import { ResetPasswordForm } from "@/features/auth/components/ResetPasswordForm";
import { isValidRecoveryToken, RECOVERY_COOKIE } from "@/features/auth/recovery";
import { getSession } from "@/features/auth/session";

export const metadata: Metadata = {
  title: "Nueva contraseña · AI Expert Chat",
};

export default async function ResetPasswordPage() {
  const [user, cookieStore] = await Promise.all([getSession(), cookies()]);
  const allowed =
    user !== null &&
    isValidRecoveryToken(cookieStore.get(RECOVERY_COOKIE)?.value, user.id);

  return (
    <main className="flex min-h-dvh items-center justify-center bg-slate-950 p-6 text-white">
      <div className="w-full max-w-sm">
        <h1 className="mb-2 text-2xl font-bold">Nueva contraseña</h1>

        {allowed ? (
          <>
            <p className="mb-6 break-words text-sm text-slate-400">
              Cuenta: {user.email}
            </p>
            <ResetPasswordForm />
          </>
        ) : (
          <>
            <p className="mb-6 text-sm text-slate-300">
              El enlace de recuperación no es válido o expiró.
            </p>
            <Link
              href="/forgot-password"
              className="text-blue-400 hover:underline"
            >
              Solicitar un enlace nuevo
            </Link>
          </>
        )}
      </div>
    </main>
  );
}
