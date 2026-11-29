import { getStats } from "@/features/admin/service";
import { requireRole } from "@/features/auth/session";
import { errorResponse } from "@/lib/http";

export async function GET() {
  try {
    await requireRole("ADMIN");

    return Response.json(await getStats());
  } catch (error) {
    return errorResponse(error, "No se pudieron cargar las estadísticas.");
  }
}
