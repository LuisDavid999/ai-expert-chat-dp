// Operaciones de administración. Quien las llama ya exigió el rol ADMIN.
import type { Role } from "@prisma/client";
import { z } from "zod";
import { HttpError } from "@/lib/http";
import { prisma } from "@/lib/prisma";

const RECENT_LIMIT = 8;
const WEEK_MS = 7 * 24 * 60 * 60 * 1000;

const userFields = {
  id: true,
  name: true,
  email: true,
  role: true,
  createdAt: true,
  _count: { select: { conversations: true } },
} as const;

export function listUsers() {
  return prisma.profile.findMany({
    orderBy: { createdAt: "asc" },
    select: userFields,
  });
}

export async function updateUserRole(
  actorId: string,
  userId: string,
  role: Role
) {
  // Impide quedarse sin administradores por error.
  if (actorId === userId) {
    throw new HttpError(400, "No puedes cambiar tu propio rol.");
  }

  if (!z.uuid().safeParse(userId).success) {
    throw new HttpError(404, "Usuario no encontrado.");
  }

  const { count } = await prisma.profile.updateMany({
    where: { id: userId },
    data: { role },
  });

  if (count === 0) throw new HttpError(404, "Usuario no encontrado.");

  return prisma.profile.findUniqueOrThrow({
    where: { id: userId },
    select: userFields,
  });
}

const configFields = {
  systemPrompt: true,
  model: true,
  temperature: true,
  updatedAt: true,
  updatedBy: { select: { name: true } },
} as const;

export function getAdminAssistantConfig() {
  return prisma.assistantConfig.findUnique({
    where: { id: 1 },
    select: configFields,
  });
}

export function updateAssistantConfig(
  actorId: string,
  data: { systemPrompt: string; model: string; temperature: number }
) {
  return prisma.assistantConfig.upsert({
    where: { id: 1 },
    update: { ...data, updatedById: actorId },
    create: { id: 1, ...data, updatedById: actorId },
    select: configFields,
  });
}

export async function getStats() {
  const since = new Date(Date.now() - WEEK_MS);

  const [users, admins, conversations, messages, recentMessages, recent] =
    await Promise.all([
      prisma.profile.count(),
      prisma.profile.count({ where: { role: "ADMIN" } }),
      prisma.conversation.count(),
      prisma.message.count(),
      prisma.message.count({ where: { createdAt: { gte: since } } }),
      // Sin títulos ni contenido: la actividad no expone lo que escribió cada persona.
      prisma.conversation.findMany({
        orderBy: { updatedAt: "desc" },
        take: RECENT_LIMIT,
        select: {
          id: true,
          updatedAt: true,
          user: { select: { name: true, email: true } },
          _count: { select: { messages: true } },
        },
      }),
    ]);

  return {
    totals: { users, admins, conversations, messages },
    messagesLast7Days: recentMessages,
    recentActivity: recent.map((item) => ({
      conversationId: item.id,
      userName: item.user.name,
      userEmail: item.user.email,
      messages: item._count.messages,
      updatedAt: item.updatedAt,
    })),
  };
}
