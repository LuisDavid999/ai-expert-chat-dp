"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";

export type UserRow = {
  id: string;
  name: string;
  email: string;
  role: "USER" | "ADMIN";
  createdAt: string;
  conversations: number;
};

type Props = { users: UserRow[]; currentUserId: string };

export function UsersTable({ users, currentUserId }: Props) {
  const router = useRouter();
  const [rows, setRows] = useState(users);
  const [savingId, setSavingId] = useState<string | null>(null);
  const [error, setError] = useState("");

  async function changeRole(user: UserRow, role: UserRow["role"]) {
    if (!window.confirm(`¿Cambiar el rol de ${user.email} a ${role}?`)) return;

    setSavingId(user.id);
    setError("");

    try {
      const response = await fetch(`/api/admin/users/${user.id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ role }),
      });
      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "No se pudo cambiar el rol.");
      }

      setRows((previous) =>
        previous.map((row) => (row.id === user.id ? { ...row, role } : row))
      );
      // Actualiza las estadísticas calculadas en el servidor.
      router.refresh();
    } catch (error) {
      setError(
        error instanceof Error ? error.message : "No se pudo cambiar el rol."
      );
    } finally {
      setSavingId(null);
    }
  }

  return (
    <section aria-labelledby="users-title">
      <h2 id="users-title" className="mb-3 text-lg font-semibold">
        Usuarios y roles
      </h2>

      {error && (
        <p role="alert" className="mb-3 text-sm text-red-300">
          {error}
        </p>
      )}

      <div className="overflow-x-auto rounded-2xl border border-slate-800">
        <table className="w-full min-w-[34rem] text-left text-sm">
          <thead className="text-slate-400">
            <tr>
              <th className="px-4 py-3 font-medium">Usuario</th>
              <th className="px-4 py-3 font-medium">Registro</th>
              <th className="px-4 py-3 font-medium">Conversaciones</th>
              <th className="px-4 py-3 font-medium">Rol</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-800">
            {rows.map((user) => (
              <tr key={user.id}>
                <td className="px-4 py-3">
                  <div>{user.name}</div>
                  <div className="text-slate-500">{user.email}</div>
                </td>
                <td className="px-4 py-3 text-slate-400">{user.createdAt}</td>
                <td className="px-4 py-3">{user.conversations}</td>
                <td className="px-4 py-3">
                  <select
                    aria-label={`Rol de ${user.email}`}
                    value={user.role}
                    disabled={user.id === currentUserId || savingId !== null}
                    onChange={(e) =>
                      changeRole(user, e.target.value as UserRow["role"])
                    }
                    className="rounded-lg border border-slate-700 bg-slate-800 px-2 py-1 disabled:opacity-50"
                  >
                    <option value="USER">USER</option>
                    <option value="ADMIN">ADMIN</option>
                  </select>
                  {user.id === currentUserId && (
                    <span className="ml-2 text-xs text-slate-500">(tú)</span>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}
