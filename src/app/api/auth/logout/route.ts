import { cookies } from "next/headers";
import { RECOVERY_COOKIE } from "@/features/auth/recovery";
import { errorResponse } from "@/lib/http";
import { createClient } from "@/lib/supabase/server";

export async function POST() {
  try {
    const supabase = await createClient();
    const { error } = await supabase.auth.signOut({ scope: "local" });

    if (error) throw error;

    (await cookies()).delete(RECOVERY_COOKIE);

    return Response.json({ ok: true });
  } catch (error) {
    return errorResponse(error, "No se pudo cerrar la sesión.");
  }
}
