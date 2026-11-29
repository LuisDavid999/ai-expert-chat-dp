import type { Metadata } from "next";
import { ChangePasswordForm } from "@/features/auth/components/ChangePasswordForm";
import { requirePageUser } from "@/features/auth/session";

export const metadata: Metadata = { title: "Mi cuenta · AI Expert Chat" };

export default async function AccountPage() {
  const user = await requirePageUser();

  return (
    <main className="flex-1 overflow-y-auto text-white">
      <div className="mx-auto flex max-w-md flex-col gap-6 p-5 md:p-8">
        <div>
          <h1 className="text-2xl font-bold">Mi cuenta</h1>
          <p className="mt-1 break-words text-sm text-slate-400">
            {user.name} · {user.email}
          </p>
        </div>

        <section aria-labelledby="password-title">
          <h2 id="password-title" className="mb-3 text-lg font-semibold">
            Cambiar contraseña
          </h2>
          <ChangePasswordForm />
        </section>
      </div>
    </main>
  );
}
