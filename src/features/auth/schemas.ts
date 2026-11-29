import { z } from "zod";

const email = z
  .string({ error: "El correo es obligatorio." })
  .trim()
  .toLowerCase()
  .pipe(z.email("Escribe un correo válido."));

export const loginSchema = z.object({
  email,
  password: z
    .string({ error: "La contraseña es obligatoria." })
    .min(1, "La contraseña es obligatoria.")
    .max(72, "La contraseña es demasiado larga."),
});

export const registerSchema = z.object({
  name: z
    .string({ error: "El nombre es obligatorio." })
    .trim()
    .min(2, "El nombre debe tener al menos 2 caracteres.")
    .max(60, "El nombre admite máximo 60 caracteres."),
  email,
  password: z
    .string({ error: "La contraseña es obligatoria." })
    .min(8, "La contraseña debe tener al menos 8 caracteres.")
    .max(72, "La contraseña es demasiado larga."),
});
