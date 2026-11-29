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

export const changePasswordSchema = z
  .object({
    currentPassword: z
      .string({ error: "Escribe tu contraseña actual." })
      .min(1, "Escribe tu contraseña actual.")
      .max(72, "La contraseña actual es demasiado larga."),
    newPassword: z
      .string({ error: "Escribe la nueva contraseña." })
      .min(8, "La nueva contraseña debe tener al menos 8 caracteres.")
      .max(72, "La nueva contraseña es demasiado larga."),
    confirmPassword: z.string({ error: "Confirma la nueva contraseña." }),
  })
  .refine((data) => data.newPassword === data.confirmPassword, {
    error: "La confirmación no coincide con la nueva contraseña.",
    path: ["confirmPassword"],
  })
  .refine((data) => data.newPassword !== data.currentPassword, {
    error: "La nueva contraseña debe ser distinta de la actual.",
    path: ["newPassword"],
  });

export const forgotPasswordSchema = z.object({ email });

export const resetPasswordSchema = z
  .object({
    newPassword: z
      .string({ error: "Escribe la nueva contraseña." })
      .min(8, "La nueva contraseña debe tener al menos 8 caracteres.")
      .max(72, "La nueva contraseña es demasiado larga."),
    confirmPassword: z.string({ error: "Confirma la nueva contraseña." }),
  })
  .refine((data) => data.newPassword === data.confirmPassword, {
    error: "La confirmación no coincide con la nueva contraseña.",
    path: ["confirmPassword"],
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
