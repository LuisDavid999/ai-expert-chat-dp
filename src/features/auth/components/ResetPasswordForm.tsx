"use client";

import { useState } from "react";

const fields = [
  { name: "newPassword", label: "Nueva contraseña (mínimo 8 caracteres)" },
  { name: "confirmPassword", label: "Confirma la nueva contraseña" },
];

export function ResetPasswordForm() {
  const [error, setError] = useState("");
  const [isSaving, setIsSaving] = useState(false);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (isSaving) return;

    const values = Object.fromEntries(new FormData(e.currentTarget));

    setError("");

    if (values.newPassword !== values.confirmPassword) {
      setError("La confirmación no coincide con la nueva contraseña.");
      return;
    }

    setIsSaving(true);

    try {
      const response = await fetch("/api/auth/reset-password", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(values),
      });
      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "No se pudo cambiar la contraseña.");
      }

      // Navegación completa a propósito: la sesión se cerró en el servidor.
      // eslint-disable-next-line @next/next/no-location-assign-relative-destination
      window.location.assign("/login?aviso=contrasena");
    } catch (error) {
      setError(
        error instanceof Error
          ? error.message
          : "No se pudo cambiar la contraseña."
      );
      setIsSaving(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-4">
      {fields.map((field) => (
        <label key={field.name} className="flex flex-col gap-1 text-sm">
          {field.label}
          <input
            name={field.name}
            type="password"
            autoComplete="new-password"
            required
            minLength={8}
            maxLength={72}
            className="w-full rounded-lg border border-slate-700 bg-slate-800 px-4 py-3 text-white outline-none focus:border-blue-500"
          />
        </label>
      ))}

      {error && (
        <p
          role="alert"
          className="rounded-lg border border-red-800 bg-red-950 p-3 text-sm text-red-300"
        >
          {error}
        </p>
      )}

      <button
        type="submit"
        disabled={isSaving}
        className="rounded-lg bg-blue-600 px-4 py-3 font-medium transition hover:bg-blue-500 disabled:opacity-50"
      >
        {isSaving ? "Guardando..." : "Guardar contraseña"}
      </button>
    </form>
  );
}
