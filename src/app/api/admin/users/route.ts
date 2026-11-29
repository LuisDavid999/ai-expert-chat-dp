import { listUsers } from "@/features/admin/service";
import { requireRole } from "@/features/auth/session";
import { errorResponse } from "@/lib/http";

export async function GET() {
  try {
    await requireRole("ADMIN");
    const users = await listUsers();

    return Response.json({ users });
  } catch (error) {
    return errorResponse(error, "No se pudieron cargar los usuarios.");
  }
}
