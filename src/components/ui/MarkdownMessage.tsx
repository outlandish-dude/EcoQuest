import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import { cn } from '@/lib/utils';

interface MarkdownMessageProps {
  content: string;
  className?: string;
}

/**
 * Renders AI coach responses as rich, styled markdown.
 * Uses react-markdown with the remark-gfm plugin for GitHub Flavored Markdown
 * (tables, strikethrough, task lists, autolinks).
 *
 * All elements are styled to match the dark-mode SaaS design system
 * while keeping a ChatGPT-style prose feel.
 */
export function MarkdownMessage({ content, className }: MarkdownMessageProps) {
  return (
    <div className={cn('space-y-1', className)}>
      <ReactMarkdown
        remarkPlugins={[remarkGfm]}
        components={{
        // ── Headings ──────────────────────────────────────────────────────
        h1: ({ children }) => (
          <h1 className="text-lg font-bold text-white mt-3 mb-1.5 first:mt-0 leading-snug">
            {children}
          </h1>
        ),
        h2: ({ children }) => (
          <h2 className="text-base font-semibold text-white mt-2.5 mb-1 first:mt-0 leading-snug">
            {children}
          </h2>
        ),
        h3: ({ children }) => (
          <h3 className="text-sm font-semibold text-slate-200 mt-2 mb-0.5 first:mt-0 leading-snug">
            {children}
          </h3>
        ),

        // ── Paragraphs ────────────────────────────────────────────────────
        p: ({ children }) => (
          <p className="text-slate-200 leading-relaxed mb-2 last:mb-0">
            {children}
          </p>
        ),

        // ── Lists ─────────────────────────────────────────────────────────
        ul: ({ children }) => (
          <ul className="list-none space-y-1 my-2 pl-1">
            {children}
          </ul>
        ),
        ol: ({ children }) => (
          <ol className="list-decimal pl-5 space-y-1 my-2 text-slate-200">
            {children}
          </ol>
        ),
        li: ({ children }) => (
          <li className="flex gap-2 text-slate-200 leading-relaxed">
            <span className="text-eco-400 mt-1.5 text-xs shrink-0">●</span>
            <span>{children}</span>
          </li>
        ),

        // ── Inline formatting ─────────────────────────────────────────────
        strong: ({ children }) => (
          <strong className="font-semibold text-eco-300">{children}</strong>
        ),
        em: ({ children }) => (
          <em className="italic text-slate-300">{children}</em>
        ),
        del: ({ children }) => (
          <del className="line-through text-slate-500">{children}</del>
        ),

        // ── Code ──────────────────────────────────────────────────────────
        code: ({ inline, className: codeClass, children, ...props }: React.ComponentPropsWithoutRef<'code'> & { inline?: boolean }) => {
          if (inline) {
            return (
              <code
                className="px-1.5 py-0.5 rounded text-xs font-mono bg-black/30 text-eco-300 border border-white/10"
                {...props}
              >
                {children}
              </code>
            );
          }
          return (
            <code
              className={cn(
                'block text-xs font-mono text-slate-200 overflow-x-auto',
                codeClass,
              )}
              {...props}
            >
              {children}
            </code>
          );
        },
        pre: ({ children }) => (
          <pre className="my-3 p-3 rounded-xl bg-black/40 border border-white/10 overflow-x-auto text-xs leading-relaxed">
            {children}
          </pre>
        ),

        // ── Block elements ────────────────────────────────────────────────
        blockquote: ({ children }) => (
          <blockquote className="my-2 pl-3 border-l-2 border-eco-500/60 text-slate-400 italic">
            {children}
          </blockquote>
        ),
        hr: () => (
          <hr className="my-3 border-white/10" />
        ),

        // ── Tables (GFM) ──────────────────────────────────────────────────
        table: ({ children }) => (
          <div className="my-3 overflow-x-auto rounded-xl border border-white/10">
            <table className="w-full text-xs text-left">{children}</table>
          </div>
        ),
        thead: ({ children }) => (
          <thead className="bg-eco-500/10 text-eco-300 font-semibold">
            {children}
          </thead>
        ),
        tbody: ({ children }) => (
          <tbody className="divide-y divide-white/5">{children}</tbody>
        ),
        tr: ({ children }) => (
          <tr className="hover:bg-white/5 transition-colors">{children}</tr>
        ),
        th: ({ children }) => (
          <th className="px-3 py-2 text-left font-semibold text-eco-300">
            {children}
          </th>
        ),
        td: ({ children }) => (
          <td className="px-3 py-2 text-slate-300">{children}</td>
        ),

        // ── Links ─────────────────────────────────────────────────────────
        a: ({ href, children }) => (
          <a
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            className="text-eco-400 underline underline-offset-2 hover:text-eco-300 transition-colors"
          >
            {children}
          </a>
        ),
      }}
    >
      {content}
    </ReactMarkdown>
    </div>
  );
}
