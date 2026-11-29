// Punto de contacto del PRD: getSession() / requireRole(). Solo servidor.
import type { Role } from "@prisma/client";
import { redirect } from "next/navigation";
import { cache } from "react";
import { HttpError } from "@/lib/http";
import { prisma } from "@/lib/prisma";
import { createClient } from "@/lib/supabase/server";

export type SessionUser = {
  id: string;
  email: string;
  name: string;
  role: Role;
};

const sessionFields = { id: true, email: true, name: true, role: true } as const;

// Devuelve el usuario autenticado o null. El rol sale siempre de la base de datos.
export const getSession = cache(async (): Promise<SessionUser | null> => {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user?.email) return null;

  const profile = await prisma.profile.findUnique({
    where: { id: user.id },
    select: sessionFields,
  });

  if (profile) return profile;

  // Primer ingreso: se crea el perfil con rol USER.
  // user_metadata lo puede editar el usuario, así que solo se usa para el nombre.
  const metadataName = user.user_metadata?.name;
  const name =
    typeof metadataName === "string" && metadataName.trim()
      ? metadataName.trim().slice(0, 60)
      : user.email.split("@")[0];

  return prisma.profile.upsert({
    where: { id: user.id },
    update: {},
    create: { id: user.id, email: user.email, name },
    select: sessionFields,
  });
});

// Para API Routes: lanzan 401 o 403.
export async function requireUser() {
  const user = await getSession();

  if (!user) throw new HttpError(401, "Debes iniciar sesión.");

  return user;
}

export async function requireRole(role: Role) {
  const user = await requireUser();

  // ADMIN puede hacer todo lo de USER.
  if (role === "ADMIN" && user.role !== "ADMIN") {
    throw new HttpError(403, "No tienes permiso para esta acción.");
  }

  return user;
}

// Para páginas: redirigen en lugar de responder con error.
export async function requirePageUser(role: Role = "USER") {
  const user = await getSession();

  if (!user) redirect("/login");
  if (role === "ADMIN" && user.role !== "ADMIN") redirect("/chat");

  return user;
}
