import { AssistantForm } from "@/features/admin/components/AssistantForm";
import { Stats } from "@/features/admin/components/Stats";
import { UsersTable } from "@/features/admin/components/UsersTable";
import { formatDate } from "@/features/admin/format";
import {
  getAdminAssistantConfig,
  getStats,
  listUsers,
} from "@/features/admin/service";
import { requirePageUser } from "@/features/auth/session";

export default async function AdminPage() {
  const admin = await requirePageUser("ADMIN");

  const [stats, users, config] = await Promise.all([
    getStats(),
    listUsers(),
    getAdminAssistantConfig(),
  ]);

  return (
    <main className="flex-1 overflow-y-auto text-white">
      <div className="mx-auto flex max-w-4xl flex-col gap-10 p-5 md:p-8">
        <h1 className="text-2xl font-bold">Administración</h1>

        <Stats stats={stats} />

        <UsersTable
          currentUserId={admin.id}
          users={users.map((user) => ({
            id: user.id,
            name: user.name,
            email: user.email,
            role: user.role,
            createdAt: formatDate(user.createdAt),
            conversations: user._count.conversations,
          }))}
        />

        <AssistantForm
          initial={{
            systemPrompt: config?.systemPrompt ?? "",
            model: config?.model ?? "gemini-3.5-flash-lite",
            temperature: config?.temperature ?? 0.7,
          }}
          lastUpdate={
            config
              ? `Última actualización: ${formatDate(config.updatedAt)}${config.updatedBy ? ` por ${config.updatedBy.name}` : ""}`
              : "Aún no hay configuración guardada."
          }
        />
      </div>
    </main>
  );
}
