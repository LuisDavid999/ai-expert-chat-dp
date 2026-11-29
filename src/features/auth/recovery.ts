// Permiso temporal para fijar una contraseña nueva sin conocer la anterior.
// Solo lo entrega /api/auth/callback al abrir un enlace de recuperación. Va
// firmado para que no se pueda fabricar teniendo únicamente una sesión.
import { createHmac, timingSafeEqual } from "node:crypto";

export const RECOVERY_COOKIE = "pw_recovery";
export const RECOVERY_MINUTES = 15;

export const recoveryCookieOptions = {
  httpOnly: true,
  secure: process.env.NODE_ENV === "production",
  sameSite: "lax",
  path: "/",
  maxAge: RECOVERY_MINUTES * 60,
} as const;

function sign(userId: string, expiresAt: number) {
  // Se usa un secreto que ya existe solo en el servidor, con un prefijo propio.
  const secret = process.env.DATABASE_URL;

  if (!secret) throw new Error("Falta DATABASE_URL.");

  return createHmac("sha256", secret)
    .update(`password-recovery:${userId}:${expiresAt}`)
    .digest("base64url");
}

export function createRecoveryToken(userId: string, now = Date.now()) {
  const expiresAt = now + RECOVERY_MINUTES * 60_000;
  return `${expiresAt}.${sign(userId, expiresAt)}`;
}

export function isValidRecoveryToken(
  token: string | undefined,
  userId: string,
  now = Date.now()
) {
  const [expires, signature, extra] = token?.split(".") ?? [];
  const expiresAt = Number(expires);

  if (!signature || extra !== undefined || !(expiresAt > now)) return false;

  const expected = Buffer.from(sign(userId, expiresAt));
  const received = Buffer.from(signature);

  return (
    expected.length === received.length && timingSafeEqual(expected, received)
  );
}
