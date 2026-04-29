"use client";

import { useState } from "react";
import {
  Terminal,
  Copy,
  Check,
  Lightbulb,
  AlertTriangle,
  Sparkle,
  Wrench,
  Brain,
} from "lucide-react";
import { cn } from "@/lib/utils";

/* ============================================================
 * <Prompt> — copy-paste prompt block
 * ============================================================ */
export function Prompt({
  title,
  topic,
  children,
}: {
  title: string;
  topic?: string;
  children: React.ReactNode;
}) {
  const [copied, setCopied] = useState(false);
  const text = typeof children === "string" ? children : null;

  return (
    <figure className="my-7 overflow-hidden rounded-2xl border border-charcoal/10 bg-card">
      <header className="flex items-center justify-between border-b border-charcoal/[0.06] bg-charcoal/[0.025] px-5 py-3">
        <div className="flex items-center gap-2">
          <Sparkle className="h-3.5 w-3.5 text-brand" />
          <span className="text-[10px] uppercase tracking-[0.18em] text-charcoal/55">
            Prompt
          </span>
          {topic && (
            <span className="rounded-full bg-charcoal/[0.06] px-2 py-0.5 text-[10px] uppercase tracking-[0.14em] text-charcoal/55">
              {topic}
            </span>
          )}
        </div>
        <button
          type="button"
          aria-label="Copy prompt"
          className="inline-flex items-center gap-1 text-[11px] uppercase tracking-[0.14em] text-charcoal/55 hover:text-charcoal"
          onClick={() => {
            if (text) {
              void navigator.clipboard.writeText(text);
              setCopied(true);
              setTimeout(() => setCopied(false), 1400);
            }
          }}
        >
          {copied ? (
            <>
              <Check className="h-3 w-3" /> Copied
            </>
          ) : (
            <>
              <Copy className="h-3 w-3" /> Copy
            </>
          )}
        </button>
      </header>
      <div className="px-5 py-3">
        <p className="font-display text-lg leading-tight tracking-[-0.01em]">
          {title}
        </p>
      </div>
      <pre className="m-0 overflow-x-auto rounded-none bg-charcoal px-5 py-4 text-[12.5px] leading-relaxed text-cream/90">
        <code className="font-mono">{children}</code>
      </pre>
    </figure>
  );
}

/* ============================================================
 * <TerminalDemo> — terminal session block
 * ============================================================ */
export function TerminalDemo({
  title,
  children,
}: {
  title?: string;
  children: React.ReactNode;
}) {
  return (
    <figure className="my-7 overflow-hidden rounded-2xl border border-charcoal/10 bg-charcoal text-cream">
      <header className="flex items-center justify-between border-b border-cream/10 px-5 py-3">
        <div className="flex items-center gap-2 text-cream/65">
          <Terminal className="h-3.5 w-3.5" />
          <span className="text-[10px] uppercase tracking-[0.18em]">
            {title ?? "Terminal"}
          </span>
        </div>
        <div className="flex gap-1.5">
          {["#ff5f56", "#ffbd2e", "#27c93f"].map((c) => (
            <span
              key={c}
              aria-hidden
              className="h-2.5 w-2.5 rounded-full"
              style={{ background: c }}
            />
          ))}
        </div>
      </header>
      <pre className="m-0 overflow-x-auto bg-charcoal px-5 py-4 text-[12.5px] leading-relaxed">
        <code className="font-mono">{children}</code>
      </pre>
    </figure>
  );
}

/* ============================================================
 * <Callout> — info / warn / tip
 * ============================================================ */
const calloutStyles = {
  info: { bg: "oklch(0.55 0.12 250 / 0.08)", border: "oklch(0.55 0.12 250 / 0.25)", icon: Lightbulb, label: "Note" },
  warn: { bg: "oklch(0.70 0.15 80 / 0.10)", border: "oklch(0.70 0.15 80 / 0.30)", icon: AlertTriangle, label: "Heads up" },
  tip: { bg: "oklch(0.55 0.08 155 / 0.10)", border: "oklch(0.55 0.08 155 / 0.30)", icon: Sparkle, label: "Tip" },
  build: { bg: "oklch(0.40 0.10 155 / 0.06)", border: "oklch(0.40 0.10 155 / 0.20)", icon: Wrench, label: "Build" },
} as const;

export function Callout({
  kind = "info",
  title,
  children,
}: {
  kind?: keyof typeof calloutStyles;
  title?: string;
  children: React.ReactNode;
}) {
  const s = calloutStyles[kind];
  const Icon = s.icon;
  return (
    <aside
      role="note"
      className="my-7 rounded-2xl border px-5 py-4"
      style={{ background: s.bg, borderColor: s.border }}
    >
      <div className="mb-2 inline-flex items-center gap-2 text-[10px] uppercase tracking-[0.18em] text-charcoal/65">
        <Icon className="h-3 w-3" /> {title ?? s.label}
      </div>
      <div className="text-[14px] leading-relaxed text-charcoal/85">
        {children}
      </div>
    </aside>
  );
}

/* ============================================================
 * <Step> — numbered step (use inside <Steps>)
 * ============================================================ */
export function Steps({ children }: { children: React.ReactNode }) {
  return <ol className="my-7 list-none space-y-3 pl-0">{children}</ol>;
}

export function Step({
  n,
  title,
  children,
}: {
  n: string | number;
  title: string;
  children: React.ReactNode;
}) {
  return (
    <li className="grid gap-3 rounded-xl border border-charcoal/[0.08] bg-card p-4 sm:grid-cols-[40px_1fr]">
      <span className="font-display text-2xl tabular-nums text-charcoal/35">
        {String(n).padStart(2, "0")}
      </span>
      <div>
        <p className="font-display text-lg leading-tight tracking-[-0.01em]">
          {title}
        </p>
        <div className="mt-1 text-[14px] leading-relaxed text-charcoal/75">
          {children}
        </div>
      </div>
    </li>
  );
}

/* ============================================================
 * <HookExample> — pre/post tool hook recipe
 * ============================================================ */
export function HookExample({
  event,
  trigger,
  description,
  children,
}: {
  event: "PreToolUse" | "PostToolUse" | "Stop" | "UserPromptSubmit";
  trigger?: string;
  description: string;
  children: React.ReactNode;
}) {
  return (
    <figure className="my-7 overflow-hidden rounded-2xl border border-charcoal/10 bg-card">
      <header className="flex items-center justify-between border-b border-charcoal/[0.06] bg-charcoal/[0.025] px-5 py-3">
        <div className="flex items-center gap-2">
          <Brain className="h-3.5 w-3.5 text-brand-dark" />
          <span className="text-[10px] uppercase tracking-[0.18em] text-charcoal/55">
            Hook · {event}
          </span>
          {trigger && (
            <code className="rounded bg-charcoal/[0.08] px-1.5 py-0.5 font-mono text-[11px]">
              {trigger}
            </code>
          )}
        </div>
      </header>
      <div className="px-5 py-3 text-[14px] text-charcoal/80">{description}</div>
      <pre className="m-0 overflow-x-auto rounded-none bg-charcoal px-5 py-4 text-[12.5px] leading-relaxed text-cream/90">
        <code className="font-mono">{children}</code>
      </pre>
    </figure>
  );
}

/* ============================================================
 * <MCPDiagram> — visual map of an MCP toolset
 * ============================================================ */
export function MCPDiagram({
  server,
  tools,
}: {
  server: string;
  tools: { name: string; desc: string; danger?: boolean }[];
}) {
  return (
    <figure className="my-7 overflow-hidden rounded-2xl border border-charcoal/10 bg-card p-5">
      <header className="mb-4 flex items-center gap-3 border-b border-charcoal/[0.06] pb-3">
        <span className="rounded-md bg-charcoal px-2 py-1 font-mono text-[11px] text-cream">
          mcp / {server}
        </span>
        <span className="text-[10px] uppercase tracking-[0.18em] text-charcoal/55">
          {tools.length} tools
        </span>
      </header>
      <ul className="grid gap-1.5 sm:grid-cols-2">
        {tools.map((t) => (
          <li
            key={t.name}
            className={cn(
              "flex items-start gap-2 rounded-lg border p-2.5 text-[13px]",
              t.danger
                ? "border-error/25 bg-error/[0.05]"
                : "border-charcoal/[0.07] bg-paper"
            )}
          >
            <span className="font-mono text-[12px] text-brand-dark">▸</span>
            <div>
              <div className="font-mono text-[12.5px] font-medium text-charcoal">
                {t.name}
              </div>
              <div className="text-[12px] leading-snug text-charcoal/65">
                {t.desc}
              </div>
            </div>
          </li>
        ))}
      </ul>
    </figure>
  );
}

/* ============================================================
 * <Quiz> — single-question knowledge check
 * ============================================================ */
export function Quiz({
  question,
  options,
  answer,
  explanation,
}: {
  question: string;
  options: string[];
  answer: number; // index into options
  explanation: string;
}) {
  const [pick, setPick] = useState<number | null>(null);
  const correct = pick !== null && pick === answer;

  return (
    <figure className="my-7 rounded-2xl border border-charcoal/[0.08] bg-card p-5">
      <div className="mb-3 inline-flex items-center gap-2 text-[10px] uppercase tracking-[0.18em] text-charcoal/55">
        <Sparkle className="h-3 w-3" /> Quick check
      </div>
      <p className="font-display text-xl leading-tight tracking-[-0.01em]">
        {question}
      </p>
      <ul className="mt-4 space-y-1.5">
        {options.map((opt, i) => {
          const chosen = pick === i;
          const isCorrect = pick !== null && i === answer;
          const isWrong = chosen && pick !== answer;
          return (
            <li key={opt}>
              <button
                type="button"
                onClick={() => setPick(i)}
                className={cn(
                  "flex w-full items-center gap-3 rounded-lg border px-3 py-2 text-left text-[14px] transition-colors",
                  isCorrect
                    ? "border-brand bg-brand/10 text-charcoal"
                    : isWrong
                      ? "border-error/40 bg-error/[0.05] text-charcoal/85"
                      : "border-charcoal/[0.08] bg-paper text-charcoal/85 hover:border-charcoal/25"
                )}
              >
                <span className="font-mono text-[11px] text-charcoal/40">
                  {String.fromCharCode(65 + i)}
                </span>
                {opt}
              </button>
            </li>
          );
        })}
      </ul>
      {pick !== null && (
        <div
          className={cn(
            "mt-4 rounded-lg p-3 text-[13.5px]",
            correct
              ? "bg-brand/10 text-charcoal"
              : "bg-error/[0.05] text-charcoal/85"
          )}
        >
          <strong>{correct ? "Correct." : "Not quite."}</strong> {explanation}
        </div>
      )}
    </figure>
  );
}
