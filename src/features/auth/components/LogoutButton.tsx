"use client";

import { useState } from "react";

export function LogoutButton() {
  const [isLoading, setIsLoading] = useState(false);
  const [failed, setFailed] = useState(false);

  async function logout() {
    setIsLoading(true);
    setFailed(false);

    const response = await fetch("/api/auth/logout", { method: "POST" }).catch(
      () => null
    );

    if (response?.ok) {
      // Navegación completa a propósito: descarta la caché del cliente al cambiar de sesión.
      // eslint-disable-next-line @next/next/no-location-assign-relative-destination
      window.location.assign("/login");
      return;
    }

    setFailed(true);
    setIsLoading(false);
  }

  return (
    <button
      onClick={logout}
      disabled={isLoading}
      className="rounded-lg bg-slate-800 px-3 py-2 transition hover:bg-slate-700 disabled:opacity-50"
    >
      {failed ? "Reintentar salida" : "Cerrar sesión"}
    </button>
  );
}
