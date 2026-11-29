import { assistantConfigSchema } from "@/features/admin/schemas";
import {
  getAdminAssistantConfig,
  updateAssistantConfig,
} from "@/features/admin/service";
import { requireRole } from "@/features/auth/session";
import { errorResponse, parseBody } from "@/lib/http";

export async function GET() {
  try {
    await requireRole("ADMIN");
    const config = await getAdminAssistantConfig();

    return Response.json({ config });
  } catch (error) {
    return errorResponse(error, "No se pudo cargar la configuración.");
  }
}

export async function PUT(request: Request) {
  try {
    const admin = await requireRole("ADMIN");
    const data = await parseBody(request, assistantConfigSchema);
    const config = await updateAssistantConfig(admin.id, data);

    return Response.json({ config });
  } catch (error) {
    return errorResponse(error, "No se pudo guardar la configuración.");
  }
}
