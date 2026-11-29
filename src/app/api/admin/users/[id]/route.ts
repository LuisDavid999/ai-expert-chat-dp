import { roleSchema } from "@/features/admin/schemas";
import { updateUserRole } from "@/features/admin/service";
import { requireRole } from "@/features/auth/session";
import { errorResponse, parseBody } from "@/lib/http";

type Context = {
  params: Promise<{ id: string }>;
};

export async function PATCH(request: Request, { params }: Context) {
  try {
    const admin = await requireRole("ADMIN");
    const { id } = await params;
    const { role } = await parseBody(request, roleSchema);
    const user = await updateUserRole(admin.id, id, role);

    return Response.json({ user });
  } catch (error) {
    return errorResponse(error, "No se pudo cambiar el rol.");
  }
}
