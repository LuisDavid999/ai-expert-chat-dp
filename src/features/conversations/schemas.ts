import { z } from "zod";

export const MAX_MESSAGE_LENGTH = 4000;
const MAX_TITLE_LENGTH = 40;

export const createConversationSchema = z.object({
  title: z
    .string({ error: "El título es obligatorio." })
    .trim()
    .min(1, "El título es obligatorio.")
    .transform((value) => value.slice(0, MAX_TITLE_LENGTH)),
});

export const chatSchema = z.object({
  conversationId: z.uuid("El identificador de la conversación no es válido."),
  message: z
    .string({ error: "El mensaje es obligatorio." })
    .trim()
    .min(1, "El mensaje no puede estar vacío.")
    .max(
      MAX_MESSAGE_LENGTH,
      `El mensaje admite máximo ${MAX_MESSAGE_LENGTH} caracteres.`
    ),
});
