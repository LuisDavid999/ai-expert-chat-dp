import Link from "next/link";

const features = [
  {
    title: "Explica conceptos",
    text: "Resuelve dudas de programación con ejemplos prácticos.",
  },
  {
    title: "Revisa tu código",
    text: "Encuentra errores y propone mejoras.",
  },
  {
    title: "Guarda tus consultas",
    text: "Vuelve a tus conversaciones desde el historial.",
  },
];

export default function LandingPage() {
  return (
    <main className="flex min-h-dvh flex-col items-center justify-center bg-slate-950 px-6 py-16 text-white">
      <div className="max-w-2xl text-center">
        <h1 className="mb-4 text-4xl font-bold sm:text-5xl">AI Expert Chat</h1>
        <p className="mb-8 text-lg text-slate-300">
          Tu asistente de inteligencia artificial especializado en programación y
          desarrollo de software.
        </p>
        <div className="flex flex-col justify-center gap-3 sm:flex-row">
          <Link
            href="/register"
            className="rounded-lg bg-blue-600 px-6 py-3 font-medium transition hover:bg-blue-500"
          >
            Crear cuenta
          </Link>
          <Link
            href="/login"
            className="rounded-lg border border-slate-700 px-6 py-3 font-medium transition hover:bg-slate-800"
          >
            Iniciar sesión
          </Link>
        </div>
      </div>

      <ul className="mt-14 grid w-full max-w-4xl gap-4 md:grid-cols-3">
        {features.map((feature) => (
          <li
            key={feature.title}
            className="rounded-2xl border border-slate-800 p-5"
          >
            <h2 className="mb-2 font-semibold">{feature.title}</h2>
            <p className="text-sm text-slate-400">{feature.text}</p>
          </li>
        ))}
      </ul>
    </main>
  );
}
