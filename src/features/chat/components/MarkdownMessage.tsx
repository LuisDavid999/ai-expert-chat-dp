// Muestra las respuestas del asistente. react-markdown no interpreta HTML,
// así que el texto del modelo no puede inyectar etiquetas en la página.
import ReactMarkdown, { type Components } from "react-markdown";
import remarkGfm from "remark-gfm";

const components: Components = {
  h1: ({ children }) => <h3 className="text-lg font-semibold">{children}</h3>,
  h2: ({ children }) => <h3 className="text-lg font-semibold">{children}</h3>,
  h3: ({ children }) => <h3 className="font-semibold">{children}</h3>,
  h4: ({ children }) => <h4 className="font-semibold">{children}</h4>,
  ul: ({ children }) => <ul className="list-disc space-y-1 pl-5">{children}</ul>,
  ol: ({ children, start }) => (
    <ol start={start} className="list-decimal space-y-1 pl-5">
      {children}
    </ol>
  ),
  a: ({ children, href }) => (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="text-blue-400 underline"
    >
      {children}
    </a>
  ),
  blockquote: ({ children }) => (
    <blockquote className="border-l-4 border-slate-600 pl-3 text-slate-300">
      {children}
    </blockquote>
  ),
  hr: () => <hr className="border-slate-600" />,
  // Los bloques largos se desplazan en horizontal sin ensanchar la página.
  pre: ({ children }) => (
    <pre className="overflow-x-auto rounded-lg bg-slate-950 p-3 text-sm [&_code]:bg-transparent [&_code]:p-0">
      {children}
    </pre>
  ),
  code: ({ children, className }) => (
    <code
      className={`rounded bg-slate-950 px-1 py-0.5 font-mono text-[0.9em] ${className ?? ""}`}
    >
      {children}
    </code>
  ),
  table: ({ children }) => (
    <div className="overflow-x-auto">
      <table className="w-full border-collapse text-sm">{children}</table>
    </div>
  ),
  th: ({ children, style }) => (
    <th style={style} className="border border-slate-600 px-2 py-1 text-left">
      {children}
    </th>
  ),
  td: ({ children, style }) => (
    <td style={style} className="border border-slate-600 px-2 py-1">
      {children}
    </td>
  ),
};

export function MarkdownMessage({ content }: { content: string }) {
  return (
    <div className="space-y-3 leading-relaxed">
      <ReactMarkdown
        remarkPlugins={[remarkGfm]}
        components={components}
        // Sin imágenes: cargarlas enviaría peticiones a sitios externos.
        disallowedElements={["img"]}
      >
        {content}
      </ReactMarkdown>
    </div>
  );
}
