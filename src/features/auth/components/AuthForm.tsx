"use client";

import Link from "next/link";
import { useState } from "react";

type Props = { mode: "login" | "register"; initialNotice?: string };

const inputClass =
  "w-full rounded-lg border border-slate-700 bg-slate-800 px-4 py-3 text-white outline-none focus:border-blue-500";

export function AuthForm({ mode, initialNotice = "" }: Props) {
  const isRegister = mode === "register";
  const [error, setError] = useState("");
  const [notice, setNotice] = useState(initialNotice);
  const [isLoading, setIsLoading] = useState(false);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (isLoading) return;

    setError("");
    setNotice("");
    setIsLoading(true);

    try {
      const response = await fetch(`/api/auth/${mode}`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(Object.fromEntries(new FormData(e.currentTarget))),
      });
      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "No se pudo completar la solicitud.");
      }

      if (data.needsConfirmation) {
        setNotice("Revisa tu correo para confirmar la cuenta.");
        setIsLoading(false);
        return;
      }

      // Navegación completa a propósito: descarta la caché del cliente al cambiar de sesión.
      // eslint-disable-next-line @next/next/no-location-assign-relative-destination
      window.location.assign("/chat");
    } catch (error) {
      setError(
        error instanceof Error ? error.message : "Ocurrió un error inesperado."
      );
      setIsLoading(false);
    }
  }

  return (
    <main className="flex min-h-dvh items-center justify-center bg-slate-950 p-6 text-white">
      <div className="w-full max-w-sm">
        <Link href="/" className="text-sm text-slate-400 hover:text-white">
          ← AI Expert Chat
        </Link>
        <h1 className="mb-6 mt-3 text-2xl font-bold">
          {isRegister ? "Crear cuenta" : "Iniciar sesión"}
        </h1>

        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          {isRegister && (
            <label className="flex flex-col gap-1 text-sm">
              Nombre
              <input
                name="name"
                autoComplete="name"
                required
                minLength={2}
                maxLength={60}
                className={inputClass}
              />
            </label>
          )}

          <label className="flex flex-col gap-1 text-sm">
            Correo
            <input
              name="email"
              type="email"
              autoComplete="email"
              required
              className={inputClass}
            />
          </label>

          <label className="flex flex-col gap-1 text-sm">
            Contraseña
            <input
              name="password"
              type="password"
              autoComplete={isRegister ? "new-password" : "current-password"}
              required
              minLength={isRegister ? 8 : 1}
              maxLength={72}
              className={inputClass}
            />
          </label>

          {!isRegister && (
            <Link
              href="/forgot-password"
              className="self-end text-sm text-blue-400 hover:underline"
            >
              ¿Olvidaste tu contraseña?
            </Link>
          )}

          {error && (
            <p
              role="alert"
              className="rounded-lg border border-red-800 bg-red-950 p-3 text-sm text-red-300"
            >
              {error}
            </p>
          )}
          {notice && (
            <p
              role="status"
              className="rounded-lg border border-sky-800 bg-sky-950 p-3 text-sm text-sky-200"
            >
              {notice}
            </p>
          )}

          <button
            type="submit"
            disabled={isLoading}
            className="rounded-lg bg-blue-600 px-4 py-3 font-medium transition hover:bg-blue-500 disabled:opacity-50"
          >
            {isLoading
              ? "Procesando..."
              : isRegister
                ? "Registrarme"
                : "Ingresar"}
          </button>
        </form>

        <p className="mt-6 text-sm text-slate-400">
          {isRegister ? "¿Ya tienes cuenta? " : "¿No tienes cuenta? "}
          <Link
            href={isRegister ? "/login" : "/register"}
            className="text-blue-400 hover:underline"
          >
            {isRegister ? "Inicia sesión" : "Regístrate"}
          </Link>
        </p>
      </div>
    </main>
  );
}
