// Cliente de Prisma. Solo para código de servidor.
import { PrismaClient } from "@prisma/client";

// Reutiliza la instancia entre recargas en desarrollo para no agotar conexiones.
const globalForPrisma = globalThis as typeof globalThis & {
  prisma?: PrismaClient;
};

export const prisma = globalForPrisma.prisma ?? new PrismaClient();

if (process.env.NODE_ENV !== "production") {
  globalForPrisma.prisma = prisma;
}
