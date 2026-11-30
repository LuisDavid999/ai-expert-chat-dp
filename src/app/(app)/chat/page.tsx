
"use client";

import { useEffect, useRef, useState } from "react";
import { MarkdownMessage } from "@/features/chat/components/MarkdownMessage";

type Message = {
  id: string;
  role: "user" | "assistant";
  content: string;
};

type Conversation = {
  id: string;
  title: string;
};

export default function ChatPage() {
  const [message, setMessage] = useState("");
  const [messages, setMessages] = useState<Message[]>([]);
  const [conversations, setConversations] = useState<Conversation[]>([]);
  const [activeConversationId, setActiveConversationId] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");
  // Solo afecta a pantallas pequeñas; en escritorio el historial siempre se ve.
  const [isHistoryOpen, setIsHistoryOpen] = useState(false);
  const messageListRef = useRef<HTMLDivElement>(null);

  // Baja hasta lo nuevo. Si lo último es una respuesta, se detiene donde
  // empieza para poder leerla desde la primera línea.
  useEffect(() => {
    const list = messageListRef.current;
    if (!list) return;

    if (!error && messages.at(-1)?.role === "assistant") {
      const reply = list.children[messages.length - 1];
      list.scrollTop +=
        reply.getBoundingClientRect().top - list.getBoundingClientRect().top - 16;
    } else {
      list.scrollTop = list.scrollHeight;
    }
  }, [messages, isLoading, error]);

  useEffect(() => {
    if (!isHistoryOpen) return;

    function closeOnEscape(event: KeyboardEvent) {
      if (event.key === "Escape") setIsHistoryOpen(false);
    }

    window.addEventListener("keydown", closeOnEscape);
    return () => window.removeEventListener("keydown", closeOnEscape);
  }, [isHistoryOpen]);

  async function loadConversations() {
    try {
      const response = await fetch("/api/conversations");
      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "No se pudieron cargar las conversaciones.");
      }

      setConversations(data.conversations || []);
    } catch (error) {
      console.error("Error cargando conversaciones:", error);
    }
  }

  useEffect(() => {
  let cancelled = false;

  async function fetchConversations() {
    try {
      const response = await fetch("/api/conversations");
      const data = await response.json();

      if (!response.ok) {
        throw new Error(
          data.error || "No se pudieron cargar las conversaciones."
        );
      }

      if (!cancelled) {
        setConversations(data.conversations || []);
      }
    } catch (error) {
      console.error("Error cargando conversaciones:", error);
    }
  }

  void fetchConversations();

  return () => {
    cancelled = true;
  };
}, []);

  async function selectConversation(id: string) {
    if (isLoading) return;

    try {
      setError("");

      const response = await fetch(`/api/conversations/${id}`);
      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "No se pudo cargar la conversación.");
      }

      setActiveConversationId(id);
      setMessages(data.conversation.messages);
    } catch (error) {
      console.error(error);
      setError("No fue posible cargar la conversación.");
    }
  }

  function newConversation() {
    if (isLoading) return;

    setActiveConversationId(null);
    setMessages([]);
    setMessage("");
    setError("");
  }

  async function removeConversation(conversation: Conversation) {
    if (isLoading) return;
    if (!window.confirm(`¿Eliminar "${conversation.title}"?`)) return;

    try {
      setError("");

      const response = await fetch(`/api/conversations/${conversation.id}`, {
        method: "DELETE",
      });

      if (!response.ok) {
        const data = await response.json();
        throw new Error(data.error || "No se pudo eliminar la conversación.");
      }

      setConversations((previous) =>
        previous.filter((item) => item.id !== conversation.id)
      );

      if (activeConversationId === conversation.id) {
        newConversation();
      }
    } catch (error) {
      console.error(error);
      setError("No fue posible eliminar la conversación.");
    }
  }

  async function handleSend(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();

    if (!message.trim() || isLoading) return;

    const userMessage = message.trim();

    const newMessage: Message = {
      id: `local-${Date.now()}`,
      role: "user",
      content: userMessage,
    };

    // En un reintento el mensaje ya está en pantalla.
    setMessages((previous) => {
      const last = previous.at(-1);
      return last?.role === "user" && last.content === userMessage
        ? previous
        : [...previous, newMessage];
    });
    setMessage("");
    setIsLoading(true);
    setError("");

    try {
      let conversationId = activeConversationId;

      // Crear conversación si es el primer mensaje
      if (!conversationId) {
        const createResponse = await fetch("/api/conversations", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({ title: userMessage.slice(0, 40) }),
        });

        const createData = await createResponse.json();

        if (!createResponse.ok) {
          throw new Error(createData.error || "No se pudo crear la conversación.");
        }

        conversationId = createData.conversation.id;

        setActiveConversationId(conversationId);
        setConversations((previous) => [
          createData.conversation,
          ...previous,
        ]);
      }

      // El servidor guarda el mensaje y la respuesta
      const response = await fetch("/api/chat", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          message: userMessage,
          conversationId,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "Error al consultar el asistente.");
      }

      const assistantMessage: Message = {
        id: `local-${Date.now()}-reply`,
        role: "assistant",
        content: data.reply,
      };

      setMessages((previous) => [...previous, assistantMessage]);

      await loadConversations();
    } catch (error) {
      console.error("Error enviando mensaje:", error);
      // Se devuelve el texto a la caja para poder reintentar.
      setMessage(userMessage);
      setError(
        error instanceof Error
          ? error.message
          : "No fue posible obtener una respuesta."
      );
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <main className="flex min-h-0 flex-1 bg-slate-950 text-white">
      {isHistoryOpen && (
        <button
          type="button"
          aria-label="Cerrar historial"
          onClick={() => setIsHistoryOpen(false)}
          className="fixed inset-0 z-20 bg-black/60 md:hidden"
        />
      )}

      <aside
        id="history"
        className={`fixed inset-y-0 left-0 z-30 w-72 max-w-[85vw] flex-col border-r border-slate-800 bg-slate-950 p-5 md:static md:z-auto md:flex ${
          isHistoryOpen ? "flex" : "hidden"
        }`}
      >
        <div className="mb-6 flex items-center justify-between gap-3">
          <h1 className="text-xl font-bold">AI Expert Chat</h1>
          <button
            type="button"
            aria-label="Cerrar historial"
            onClick={() => setIsHistoryOpen(false)}
            className="rounded-lg px-3 py-2 text-slate-400 hover:bg-slate-800 md:hidden"
          >
            ✕
          </button>
        </div>

        <button
          onClick={() => {
            newConversation();
            setIsHistoryOpen(false);
          }}
          disabled={isLoading}
          className="w-full rounded-lg bg-slate-800 px-4 py-3 text-left transition hover:bg-slate-700 disabled:opacity-50"
        >
          + Nueva conversación
        </button>

        <p className="mb-3 mt-8 text-sm text-slate-400">
          Historial de conversaciones
        </p>

        <div className="flex min-h-0 flex-1 flex-col gap-2 overflow-y-auto">
          {conversations.map((conversation) => (
            <div
              key={conversation.id}
              className={`flex items-center rounded-lg text-sm transition hover:bg-slate-800 ${
                activeConversationId === conversation.id
                  ? "bg-slate-800 text-white"
                  : "text-slate-400"
              }`}
            >
              <button
                onClick={() => {
                  void selectConversation(conversation.id);
                  setIsHistoryOpen(false);
                }}
                disabled={isLoading}
                className="min-w-0 flex-1 truncate px-3 py-2 text-left"
              >
                {conversation.title}
              </button>
              <button
                onClick={() => removeConversation(conversation)}
                disabled={isLoading}
                aria-label={`Eliminar ${conversation.title}`}
                title="Eliminar"
                className="px-3 py-2 text-slate-500 hover:text-red-400 disabled:opacity-50"
              >
                ✕
              </button>
            </div>
          ))}
        </div>
      </aside>

      <section className="flex min-w-0 flex-1 flex-col">
        <header className="flex items-center gap-3 border-b border-slate-800 p-4 md:p-5">
          <button
            type="button"
            onClick={() => setIsHistoryOpen(true)}
            aria-controls="history"
            aria-expanded={isHistoryOpen}
            className="shrink-0 whitespace-nowrap rounded-lg bg-slate-800 px-3 py-2 text-sm hover:bg-slate-700 md:hidden"
          >
            ☰ Historial
          </button>
          <div className="min-w-0">
            <h2 className="text-lg font-semibold">
              Asistente de IA
            </h2>
            <p className="truncate text-sm text-slate-400">
              Tu asistente especializado en programación
            </p>
          </div>
        </header>

        <div
          ref={messageListRef}
          className="flex flex-1 flex-col gap-4 overflow-y-auto p-4 md:p-6"
        >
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
                className={`flex ${
                  msg.role === "user"
                    ? "justify-end"
                    : "justify-start"
                }`}
              >
                <div
                  className={`min-w-0 max-w-[90%] break-words rounded-2xl p-4 md:max-w-[80%] ${
                    msg.role === "user"
                      ? "whitespace-pre-wrap bg-blue-600"
                      : "bg-slate-800"
                  }`}
                >
                  {msg.role === "user" ? (
                    msg.content
                  ) : (
                    <MarkdownMessage content={msg.content} />
                  )}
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

          {error && (
            <div className="rounded-lg border border-red-800 bg-red-950 p-3 text-sm text-red-300">
              {error}
            </div>
          )}
        </div>

        <form
          onSubmit={handleSend}
          className="border-t border-slate-800 p-3 md:p-5"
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
              maxLength={4000}
              rows={Math.min(Math.max(message.split("\n").length, 1), 5)}
              className="min-w-0 flex-1 resize-none rounded-lg border border-slate-700 bg-slate-800 px-4 py-3 text-white outline-none focus:border-blue-500"
              disabled={isLoading}
            />

            <button
              type="submit"
              disabled={isLoading || !message.trim()}
              className="rounded-lg bg-blue-600 px-4 py-2 text-white transition hover:bg-blue-500 disabled:cursor-not-allowed disabled:opacity-50"
            >
              {isLoading ? "Enviando..." : "Enviar"}
            </button>
          </div>
        </form>
      </section>
    </main>
  );
}
