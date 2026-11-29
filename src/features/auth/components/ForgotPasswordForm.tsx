"use client";

import Link from "next/link";
import { useState } from "react";

export function ForgotPasswordForm() {
  const [error, setError] = useState("");
  const [sent, setSent] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (isLoading) return;

    const values = Object.fromEntries(new FormData(e.currentTarget));

    setError("");
    setSent(false);
    setIsLoading(true);

    try {
      const response = await fetch("/api/auth/forgot-password", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(values),
      });
      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "No se pudo procesar la solicitud.");
      }

      setSent(true);
    } catch (error) {
      setError(
        error instanceof Error
          ? error.message
          : "No se pudo procesar la solicitud."
      );
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <main className="flex min-h-dvh items-center justify-center bg-slate-950 p-6 text-white">
      <div className="w-full max-w-sm">
        <Link href="/login" className="text-sm text-slate-400 hover:text-white">
          ← Iniciar sesión
        </Link>
        <h1 className="mb-2 mt-3 text-2xl font-bold">
          Recuperar contraseña
        </h1>
        <p className="mb-6 text-sm text-slate-400">
          Escribe el correo de tu cuenta y te enviaremos un enlace.
        </p>

        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          <label className="flex flex-col gap-1 text-sm">
            Correo
            <input
              name="email"
              type="email"
              autoComplete="email"
              required
              className="w-full rounded-lg border border-slate-700 bg-slate-800 px-4 py-3 text-white outline-none focus:border-blue-500"
            />
          </label>

          {error && (
            <p
              role="alert"
              className="rounded-lg border border-red-800 bg-red-950 p-3 text-sm text-red-300"
            >
              {error}
            </p>
          )}
          {sent && (
            <p
              role="status"
              className="rounded-lg border border-emerald-800 bg-emerald-950 p-3 text-sm text-emerald-300"
            >
              Si existe una cuenta con ese correo, enviamos un enlace. Ábrelo en
              este mismo navegador. Puede tardar unos minutos.
            </p>
          )}

          <button
            type="submit"
            disabled={isLoading}
            className="rounded-lg bg-blue-600 px-4 py-3 font-medium transition hover:bg-blue-500 disabled:opacity-50"
          >
            {isLoading ? "Enviando..." : "Enviar enlace"}
          </button>
        </form>
      </div>
    </main>
  );
}
