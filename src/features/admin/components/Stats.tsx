import { formatDate } from "../format";
import type { getStats } from "../service";

type Props = { stats: Awaited<ReturnType<typeof getStats>> };

export function Stats({ stats }: Props) {
  const cards = [
    {
      label: "Usuarios",
      value: stats.totals.users,
      detail: `${stats.totals.admins} con rol ADMIN`,
    },
    { label: "Conversaciones", value: stats.totals.conversations },
    {
      label: "Mensajes",
      value: stats.totals.messages,
      detail: `${stats.messagesLast7Days} en los últimos 7 días`,
    },
  ];

  return (
    <section aria-labelledby="stats-title">
      <h2 id="stats-title" className="mb-3 text-lg font-semibold">
        Estadísticas generales
      </h2>

      <dl className="grid gap-3 sm:grid-cols-3">
        {cards.map((card) => (
          <div
            key={card.label}
            className="rounded-2xl border border-slate-800 p-4"
          >
            <dt className="text-sm text-slate-400">{card.label}</dt>
            <dd className="text-3xl font-bold">{card.value}</dd>
            {card.detail && (
              <dd className="mt-1 text-xs text-slate-500">{card.detail}</dd>
            )}
          </div>
        ))}
      </dl>

      <h3 className="mb-2 mt-6 font-medium">Actividad reciente</h3>
      {stats.recentActivity.length === 0 ? (
        <p className="text-sm text-slate-400">Todavía no hay conversaciones.</p>
      ) : (
        <ul className="divide-y divide-slate-800 rounded-2xl border border-slate-800">
          {stats.recentActivity.map((item) => (
            <li
              key={item.conversationId}
              className="flex flex-col gap-1 px-4 py-3 text-sm sm:flex-row sm:justify-between"
            >
              <span className="min-w-0 truncate">
                {item.userName}{" "}
                <span className="text-slate-500">({item.userEmail})</span>
              </span>
              <span className="text-slate-400">
                {item.messages} mensajes · {formatDate(item.updatedAt)}
              </span>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
