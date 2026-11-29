"use client";

import { useState } from "react";

const inputClass =
  "w-full rounded-lg border border-slate-700 bg-slate-800 px-4 py-3 text-white outline-none focus:border-blue-500";

const fields = [
  {
    name: "currentPassword",
    label: "Contraseña actual",
    autoComplete: "current-password",
    minLength: 1,
  },
  {
    name: "newPassword",
    label: "Nueva contraseña (mínimo 8 caracteres)",
    autoComplete: "new-password",
    minLength: 8,
  },
  {
    name: "confirmPassword",
    label: "Confirma la nueva contraseña",
    autoComplete: "new-password",
    minLength: 8,
  },
];

export function ChangePasswordForm() {
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");
  const [isSaving, setIsSaving] = useState(false);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (isSaving) return;

    const form = e.currentTarget;
    const values = Object.fromEntries(new FormData(form));

    setError("");
    setNotice("");

    if (values.newPassword !== values.confirmPassword) {
      setError("La confirmación no coincide con la nueva contraseña.");
      return;
    }

    setIsSaving(true);

    try {
      const response = await fetch("/api/auth/password", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(values),
      });
      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "No se pudo cambiar la contraseña.");
      }

      form.reset();
      setNotice(
        data.otherSessionsClosed
          ? "Contraseña actualizada. Se cerraron las demás sesiones."
          : "Contraseña actualizada. No se pudieron cerrar las demás sesiones."
      );
    } catch (error) {
      setError(
        error instanceof Error
          ? error.message
          : "No se pudo cambiar la contraseña."
      );
    } finally {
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
            autoComplete={field.autoComplete}
            required
            minLength={field.minLength}
            maxLength={72}
            className={inputClass}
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
      {notice && (
        <p
          role="status"
          className="rounded-lg border border-emerald-800 bg-emerald-950 p-3 text-sm text-emerald-300"
        >
          {notice}
        </p>
      )}

      <button
        type="submit"
        disabled={isSaving}
        className="self-start rounded-lg bg-blue-600 px-4 py-3 font-medium transition hover:bg-blue-500 disabled:opacity-50"
      >
        {isSaving ? "Guardando..." : "Cambiar contraseña"}
      </button>
    </form>
  );
}
