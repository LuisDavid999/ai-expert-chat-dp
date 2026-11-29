import Link from "next/link";
import type { SessionUser } from "../session";
import { LogoutButton } from "./LogoutButton";

export function Navbar({ user }: { user: SessionUser }) {
  return (
    <nav className="flex items-center gap-4 whitespace-nowrap border-b border-slate-800 bg-slate-950 px-4 py-3 text-sm text-white sm:px-5">
      {/* En móvil se omite la marca: el enlace "Chat" lleva al mismo sitio. */}
      <Link href="/chat" className="hidden font-bold sm:block">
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
