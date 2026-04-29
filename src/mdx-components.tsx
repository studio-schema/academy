import type { MDXComponents } from "mdx/types";
import {
  Prompt,
  TerminalDemo,
  Callout,
  Steps,
  Step,
  HookExample,
  MCPDiagram,
  Quiz,
} from "@/components/lesson/mdx";

export function useMDXComponents(components: MDXComponents): MDXComponents {
  return {
    h1: ({ children, ...props }) => (
      <h1
        {...props}
        className="font-display mt-12 max-w-[22ch] text-4xl leading-[1.05] tracking-[-0.02em] sm:text-5xl"
      >
        {children}
      </h1>
    ),
    h2: ({ children, ...props }) => (
      <h2
        {...props}
        className="font-display mt-12 max-w-[26ch] text-2xl leading-[1.1] tracking-[-0.01em] sm:text-3xl"
      >
        {children}
      </h2>
    ),
    h3: ({ children, ...props }) => (
      <h3
        {...props}
        className="font-display mt-9 max-w-[30ch] text-xl leading-[1.15] tracking-[-0.005em] sm:text-2xl"
      >
        {children}
      </h3>
    ),
    p: ({ children, ...props }) => (
      <p
        {...props}
        className="my-4 max-w-[68ch] text-base leading-[1.7] text-charcoal/85"
      >
        {children}
      </p>
    ),
    ul: ({ children, ...props }) => (
      <ul
        {...props}
        className="my-4 list-disc space-y-1.5 pl-5 text-base leading-[1.65] text-charcoal/85"
      >
        {children}
      </ul>
    ),
    ol: ({ children, ...props }) => (
      <ol
        {...props}
        className="my-4 list-decimal space-y-1.5 pl-5 text-base leading-[1.65] text-charcoal/85"
      >
        {children}
      </ol>
    ),
    li: ({ children, ...props }) => (
      <li {...props} className="marker:text-charcoal/35">
        {children}
      </li>
    ),
    a: ({ children, ...props }) => (
      <a
        {...props}
        className="text-brand-dark underline decoration-brand/40 underline-offset-2 hover:decoration-brand"
      >
        {children}
      </a>
    ),
    code: ({ children, ...props }) => (
      <code
        {...props}
        className="rounded bg-charcoal/[0.06] px-1.5 py-0.5 font-mono text-[0.92em] text-charcoal"
      >
        {children}
      </code>
    ),
    pre: ({ children, ...props }) => (
      <pre
        {...props}
        className="my-7 overflow-x-auto rounded-2xl border border-charcoal/10 bg-charcoal p-5 text-[13px] leading-[1.6] text-cream/90"
      >
        {children}
      </pre>
    ),
    blockquote: ({ children, ...props }) => (
      <blockquote
        {...props}
        className="font-accent my-7 border-l-2 border-brand/50 pl-5 italic text-charcoal/75"
      >
        {children}
      </blockquote>
    ),
    hr: () => <hr className="my-12 border-charcoal/[0.08]" />,
    strong: ({ children, ...props }) => (
      <strong {...props} className="font-medium text-charcoal">
        {children}
      </strong>
    ),
    Prompt,
    TerminalDemo,
    Callout,
    Steps,
    Step,
    HookExample,
    MCPDiagram,
    Quiz,
    ...components,
  };
}
