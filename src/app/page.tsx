
"use client";

import { useState } from "react";

type Message = {
  id: number;
  role: "user" | "assistant";
  content: string;
};

export default function ChatPage() {
  const [message, setMessage] = useState("");
  const [messages, setMessages] = useState<Message[]>([]);
  const [isLoading, setIsLoading] = useState(false);


  async function handleSend(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();

    if (!message.trim() || isLoading) return;

    const userMessage = message.trim();

    const newMessage: Message = {
      id: Date.now(),
      role: "user",
      content: userMessage,
    };

    setMessages((previous) => [...previous, newMessage]);
    setMessage("");
    setIsLoading(true);
    try {
      const response = await fetch("/api/chat", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ message: userMessage }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "Error al consultar el asistente");
      }

      const assistantMessage: Message = {
        id: Date.now() + 1,
        role: "assistant",
        content: data.reply,
      };

      setMessages((previous) => [...previous, assistantMessage]);
    } catch (error) {
      console.error(error);

      setMessages((previous) => [
        ...previous,
        {
          id: Date.now() + 2,
          role: "assistant",
          content: "No fue posible obtener una respuesta. Intenta nuevamente.",
        },
      ]);
    }
    finally {
      setIsLoading(false);
    }
  }

  return (

    <main className="flex h-screen bg-slate-950 text-white">
      <aside className="hidden w-72 border-r border-slate-800 p-5 md:block">
        <h1 className="mb-6 text-xl font-bold">
          AI Expert Chat
        </h1>

        <button
          onClick={() => {
            setMessages([]);
            setMessage("");
          }}
          className="w-full rounded-lg bg-slate-800 px-4 py-3 text-left text-white transition hover:bg-slate-700"
        >
          + Nueva conversación
        </button>

        <p className="mt-8 text-sm text-slate-400">
          Historial de conversaciones
        </p>
      </aside>

      <section className="flex min-w-0 flex-1 flex-col">
        <header className="border-b border-slate-800 p-5">
          <h2 className="text-lg font-semibold">
            Asistente de IA
          </h2>
          <p className="text-sm text-slate-400">
            Tu asistente especializado
          </p>
        </header>

        <div className="flex flex-1 flex-col gap-4 overflow-y-auto p-6">
          {messages.length === 0 ? (
            <div className="m-auto text-center">
              <h2 className="mb-3 text-2xl font-bold">
                ¿En qué puedo ayudarte?
              </h2>
              <p className="text-slate-400">
                Escribe tu primera pregunta para comenzar.
              </p>
            </div>
          ) : (
            messages.map((msg) => (
              <div
                key={msg.id}
                className={`flex ${msg.role === "user"
                  ? "justify-end"
                  : "justify-start"
                  }`}
              >
                <div
                  className={`max-w-[80%] rounded-2xl p-4 ${msg.role === "user"
                    ? "bg-blue-600"
                    : "bg-slate-800"
                    }`}
                >
                  {msg.content}
                </div>
              </div>
            ))


          )}
          {isLoading && (
            <div className="flex justify-start">
              <div className="rounded-lg bg-slate-800 px-4 py-3 text-sm text-slate-300">
                El asistente está escribiendo...
              </div>
            </div>
          )}
        </div>

        <form
          onSubmit={handleSend}
          className="border-t border-slate-800 p-5"
        >
          <div className="mx-auto flex max-w-3xl gap-3">
            <textarea
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter" && !e.shiftKey) {
                  e.preventDefault();
                  e.currentTarget.form?.requestSubmit();
                }
              }}
              placeholder="Escribe tu mensaje..."
              rows={Math.min(Math.max(message.split("\n").length, 1), 5)}
              className="flex-1 resize-none rounded-lg border border-slate-700 bg-slate-800 px-4 py-3 text-white outline-none focus:border-blue-500"
              disabled={isLoading}
            />

            <button
              type="submit"
              disabled={isLoading || !message.trim()}
              className="rounded-lg bg-blue-600 px-4 py-2 text-white disabled:cursor-not-allowed disabled:opacity-50"
            >
              {isLoading ? "Enviando..." : "Enviar"}
            </button>
          </div>
        </form>
      </section>
    </main>
  );
}

