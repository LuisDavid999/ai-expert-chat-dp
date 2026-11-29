// Acceso a conversaciones. Toda consulta se filtra por el dueño.
import { z } from "zod";
import { HttpError } from "@/lib/http";
import { prisma } from "@/lib/prisma";

// Se responde 404 tanto si no existe como si es de otra persona.
const notFound = () => new HttpError(404, "Conversación no encontrada.");

const summary = {
  id: true,
  title: true,
  createdAt: true,
  updatedAt: true,
} as const;

function assertId(id: string) {
  if (!z.uuid().safeParse(id).success) throw notFound();
}

export function listConversations(userId: string) {
  return prisma.conversation.findMany({
    where: { userId },
    orderBy: { updatedAt: "desc" },
    select: summary,
  });
}

export function createConversation(userId: string, title: string) {
  return prisma.conversation.create({
    data: { userId, title },
    select: summary,
  });
}

export async function getConversation(userId: string, id: string) {
  assertId(id);

  const conversation = await prisma.conversation.findFirst({
    where: { id, userId },
    select: {
      ...summary,
      messages: {
        where: { role: { in: ["user", "assistant"] } },
        orderBy: { createdAt: "asc" },
        select: { id: true, role: true, content: true, createdAt: true },
      },
    },
  });

  if (!conversation) throw notFound();

  return conversation;
}

export async function deleteConversation(userId: string, id: string) {
  assertId(id);

  // Los mensajes se borran en cascada.
  const { count } = await prisma.conversation.deleteMany({
    where: { id, userId },
  });

  if (count === 0) throw notFound();
}
