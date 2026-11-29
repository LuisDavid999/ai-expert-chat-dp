"use client";

import { useState } from "react";

type Props = {
  initial: { systemPrompt: string; model: string; temperature: number };
  lastUpdate: string;
};

const inputClass =
  "w-full rounded-lg border border-slate-700 bg-slate-800 px-3 py-2 text-white outline-none focus:border-blue-500";

const suggestedModels = [
  "gemini-3.5-flash-lite",
  "gemini-3.5-flash",
  "gemini-3.1-flash-lite",
];

export function AssistantForm({ initial, lastUpdate }: Props) {
  const [systemPrompt, setSystemPrompt] = useState(initial.systemPrompt);
  const [model, setModel] = useState(initial.model);
  const [temperature, setTemperature] = useState(initial.temperature);
  const [isSaving, setIsSaving] = useState(false);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (isSaving) return;

    setIsSaving(true);
    setError("");
    setNotice("");

    try {
      const response = await fetch("/api/admin/assistant", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ systemPrompt, model, temperature }),
      });
      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "No se pudo guardar la configuración.");
      }

      setNotice("Guardado. Se aplica desde el próximo mensaje.");
    } catch (error) {
      setError(
        error instanceof Error
          ? error.message
          : "No se pudo guardar la configuración."
      );
    } finally {
      setIsSaving(false);
    }
  }

  return (
    <section aria-labelledby="assistant-title">
      <h2 id="assistant-title" className="text-lg font-semibold">
        Configuración del asistente
      </h2>
      <p className="mb-3 text-xs text-slate-500">{lastUpdate}</p>

      <form onSubmit={handleSubmit} className="flex flex-col gap-4">
        <label className="flex flex-col gap-1 text-sm">
          System Prompt
          <textarea
            value={systemPrompt}
            onChange={(e) => setSystemPrompt(e.target.value)}
            rows={10}
            required
            minLength={20}
            maxLength={8000}
            className={inputClass}
          />
        </label>

        <div className="grid gap-4 sm:grid-cols-2">
          <label className="flex flex-col gap-1 text-sm">
            Modelo
            <input
              value={model}
              onChange={(e) => setModel(e.target.value)}
              list="models"
              required
              className={inputClass}
            />
            <datalist id="models">
              {suggestedModels.map((name) => (
                <option key={name} value={name} />
              ))}
            </datalist>
            <span className="text-xs text-slate-500">
              Prueba el chat después de cambiarlo.
            </span>
          </label>

          <label className="flex flex-col gap-1 text-sm">
            Temperatura: {temperature.toFixed(1)}
            <input
              type="range"
              min={0}
              max={2}
              step={0.1}
              value={temperature}
              onChange={(e) => setTemperature(Number(e.target.value))}
              className="mt-2 w-full"
            />
            <span className="text-xs text-slate-500">
              Más baja, respuestas más predecibles.
            </span>
          </label>
        </div>

        {error && (
          <p role="alert" className="text-sm text-red-300">
            {error}
          </p>
        )}
        {notice && (
          <p role="status" className="text-sm text-emerald-300">
            {notice}
          </p>
        )}

        <button
          type="submit"
          disabled={isSaving}
          className="self-start rounded-lg bg-blue-600 px-4 py-2 font-medium transition hover:bg-blue-500 disabled:opacity-50"
        >
          {isSaving ? "Guardando..." : "Guardar cambios"}
        </button>
      </form>
    </section>
  );
}
