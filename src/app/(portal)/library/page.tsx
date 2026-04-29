import { Search, Download, Lock } from "lucide-react";

export const metadata = { title: "Prompt vault" };

const samplePrompts = [
  {
    title: "Plan-mode kickoff",
    topic: "planning",
    tier: "free",
    body: "I'm going to {goal}. Enter Plan mode. Phase 1: launch up to 3 Explore agents in parallel to map the relevant code. Phase 2: a Plan agent to design the approach. Phase 3: AskUserQuestion to resolve ambiguity. Phase 4: write the final plan. Phase 5: ExitPlanMode.",
  },
  {
    title: "Scope discipline",
    topic: "planning",
    tier: "free",
    body: "Reject the temptation to expand scope. List exactly what you will NOT change. Then list the smallest viable diff. We can do more in a follow-up.",
  },
  {
    title: "Read before write",
    topic: "tools",
    tier: "free",
    body: "Before any edit: Read the file you're about to modify. Read its callers. Read the closest test. Only then propose changes.",
  },
  {
    title: "Hook: pre-tool guard",
    topic: "hooks",
    tier: "premium",
    body: "Generate a pre-tool-use hook that blocks {tool} when {condition}. Use exit code 2 to block; print a one-line message explaining why.",
  },
  {
    title: "MCP install audit",
    topic: "mcp",
    tier: "premium",
    body: "List every MCP server installed. For each, in 1 sentence, summarize what it does. Then rank them by how much real work they remove for me on a typical day.",
  },
  {
    title: "Frontend taste pass",
    topic: "design",
    tier: "premium",
    body: "Apply the frontend-design skill rules to {file}. Report only diffs that move taste — not refactors. Show before/after visually if possible.",
  },
  {
    title: "Live build prep",
    topic: "workflow",
    tier: "premium",
    body: "We're rebuilding {project}. Outline a 90-min live build: setup, schema, hero, dashboard, polish, ship. Each phase under 15 min.",
  },
  {
    title: "Anti-generic check",
    topic: "design",
    tier: "premium",
    body: "Audit {url} for AI-generic design patterns: centered hero, gradient blob, generic Geist+Inter, three-card grid, etc. List every offender and propose a fix.",
  },
  {
    title: "Worktree spawn",
    topic: "workflow",
    tier: "premium",
    body: "Create a new worktree for feature/{name}. Branch from main. Open a fresh Claude session in it. Bring CLAUDE.md and MEMORY.md context. Plan first, code second.",
  },
];

export default function LibraryPage() {
  return (
    <div className="mx-auto max-w-[1240px]">
      <p className="text-[11px] uppercase tracking-[0.18em] text-charcoal/45">
        Library
      </p>
      <h1 className="font-display mt-1 text-4xl leading-[1.0] tracking-[-0.02em] sm:text-5xl">
        Prompt vault.
      </h1>
      <p className="mt-3 max-w-[60ch] text-base text-charcoal/65">
        Copy-paste prompts that have actually moved real work forward in the
        studio. Free students see the foundation set; premium unlocks the rest.
      </p>

      <div className="mt-10 flex items-center gap-2 rounded-full border border-charcoal/[0.08] bg-card px-4 py-2.5">
        <Search className="h-4 w-4 text-charcoal/40" />
        <input
          type="search"
          placeholder="Search prompts..."
          className="flex-1 bg-transparent text-sm placeholder:text-charcoal/40 focus:outline-none"
        />
      </div>

      <ul className="mt-8 grid gap-3 lg:grid-cols-2">
        {samplePrompts.map((p) => (
          <li
            key={p.title}
            className="group rounded-2xl border border-charcoal/[0.08] bg-card p-5"
          >
            <div className="mb-3 flex items-center justify-between">
              <span className="text-[10px] uppercase tracking-[0.18em] text-charcoal/45">
                {p.topic}
              </span>
              <span
                className={`flex items-center gap-1 text-[10px] uppercase tracking-[0.14em] ${
                  p.tier === "free" ? "text-brand-dark" : "text-charcoal/45"
                }`}
              >
                {p.tier === "premium" && <Lock className="h-3 w-3" />}
                {p.tier}
              </span>
            </div>
            <h3 className="font-display text-xl leading-tight tracking-[-0.01em]">
              {p.title}
            </h3>
            <pre className="mt-3 max-h-[120px] overflow-hidden rounded-lg bg-charcoal/[0.04] p-3 text-[12px] leading-relaxed text-charcoal/75">
              <code className="font-mono">{p.body}</code>
            </pre>
            <button
              type="button"
              className="mt-3 inline-flex items-center gap-1.5 text-[11px] uppercase tracking-[0.14em] text-charcoal/65 hover:text-charcoal"
            >
              <Download className="h-3 w-3" /> Copy
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}
