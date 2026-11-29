import { Navbar } from "@/features/auth/components/Navbar";
import { requirePageUser } from "@/features/auth/session";

export default async function AppLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const user = await requirePageUser();

  return (
    <div className="flex h-dvh flex-col bg-slate-950">
      <Navbar user={user} />
      {children}
    </div>
  );
}
