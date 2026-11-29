import { z } from "zod";

export const MAX_PROMPT_LENGTH = 8000;

export const roleSchema = z.object({
  role: z.enum(["USER", "ADMIN"], { error: "El rol debe ser USER o ADMIN." }),
});

export const assistantConfigSchema = z.object({
  systemPrompt: z
    .string({ error: "El System Prompt es obligatorio." })
    .trim()
    .min(20, "El System Prompt debe tener al menos 20 caracteres.")
    .max(
      MAX_PROMPT_LENGTH,
      `El System Prompt admite máximo ${MAX_PROMPT_LENGTH} caracteres.`
    ),
  model: z
    .string({ error: "El modelo es obligatorio." })
    .trim()
    .regex(
      /^gemini-[a-z0-9.-]{1,60}$/,
      "Escribe un modelo de Gemini, por ejemplo gemini-3.5-flash-lite."
    ),
  temperature: z
    .number({ error: "La temperatura debe ser un número." })
    .min(0, "La temperatura mínima es 0.")
    .max(2, "La temperatura máxima es 2."),
});
