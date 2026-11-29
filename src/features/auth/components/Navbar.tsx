import Link from "next/link";
import type { SessionUser } from "../session";
import { LogoutButton } from "./LogoutButton";

export function Navbar({ user }: { user: SessionUser }) {
  return (
    <nav className="flex items-center gap-4 border-b border-slate-800 bg-slate-950 px-5 py-3 text-sm text-white">
      <Link href="/chat" className="font-bold">
        AI Expert Chat
      </Link>
      <Link href="/chat" className="text-slate-300 hover:text-white">
        Chat
      </Link>
      {user.role === "ADMIN" && (
        <Link href="/admin" className="text-slate-300 hover:text-white">
          Administración
        </Link>
      )}
      <span className="ml-auto hidden truncate text-slate-400 sm:block">
        {user.name}
      </span>
      <div className="ml-auto sm:ml-0">
        <LogoutButton />
      </div>
    </nav>
  );
}
