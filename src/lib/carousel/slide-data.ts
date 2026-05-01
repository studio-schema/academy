import type { CarouselTemplateId } from "./templates";

/**
 * Magazine-template slide kinds. Each maps to a layout primitive in the
 * carousel route renderer (src/app/api/carousel/[slug]/[idx]/route.tsx).
 *
 *   cover       — kicker top-left, asterisk top-right, MASSIVE serif headline bottom-left, sub-line under
 *   grid        — 2-up or 4-up rounded cards, each with a numbered chip + body
 *   screenshot  — full-bleed embedded PNG with rounded corners + thin sage border, optional caption
 *   code        — dark surface, JetBrains Mono body, sage `$ ` prompts
 *   highlight   — single huge serif line, optional sage highlighter underline on key words
 *   takeaway    — dark surface, single bold line, no body
 *   cta         — dark surface, single CTA pill + handle
 */
export type SlideKind =
  | "cover"
  | "grid"
  | "screenshot"
  | "code"
  | "highlight"
  | "takeaway"
  | "cta";

export interface SlideContent {
  /** Legacy template id — kept for backwards compatibility with older carousels. */
  layout: CarouselTemplateId;
  /** New magazine-template layout primitive. If absent, route falls back to legacy rendering. */
  kind?: SlideKind;
  kicker?: string;
  heading: string;
  /** Sub-line under the headline (cover, takeaway). */
  subhead?: string;
  /** Body paragraph. */
  body?: string;
  /** Bullet list (used by `grid`). */
  bullets?: string[];
  /** Word(s) inside `heading` to wrap with a sage highlighter underline. Case-sensitive substring match. */
  highlight?: string;
  /** Path under public/shots/, e.g. "desktop/ghostty-2x2.png" — for `screenshot` kind. */
  screenshot?: string;
  /** Caption shown under a screenshot. */
  caption?: string;
  index?: number;
  total?: number;
  hue?: string;
  meta?: { label: string; value: string }[];
}

interface CarouselSpec {
  slug: string;
  title: string;
  layout: CarouselTemplateId;
  hue: string;
  slides: SlideContent[];
}

// Sample carousel content. Once /admin/carousels can save to Supabase,
// these will be pulled from the `carousels` table instead.
const carousels: Record<string, CarouselSpec> = {
  "dev-new-dev-done": {
    slug: "dev-new-dev-done",
    title: "The dev / dev-new / dev-done loop",
    layout: "hero-frameworks",
    hue: "oklch(0.78 0.18 145)",
    slides: [
      {
        layout: "hero-frameworks",
        kicker: "Workflow",
        heading: "The dev / dev-new / dev-done loop.",
        body: "Three commands replace half the friction in a working studio's day.",
      },
      {
        layout: "hero-frameworks",
        kicker: "Why this exists",
        heading: "Most teams burn an hour on context-switching every day.",
        body: "Three commands take that hour back.",
      },
      {
        layout: "hero-frameworks",
        kicker: "01 · dev",
        heading: "One command picks a project and launches Claude.",
        body: "FZF picker → tmux/Zellij session → Claude in the right pane. Zero clicks.",
      },
      {
        layout: "hero-frameworks",
        kicker: "02 · dev-new",
        heading: "Worktrees are parallel workspaces.",
        body: "Branch + worktree + fresh Claude in seconds. No stash dance.",
      },
      {
        layout: "hero-frameworks",
        kicker: "03 · dev-done",
        heading: "Auto-merge, auto-cleanup.",
        body: "Push, PR, kill the worktree, archive the branch. One command.",
      },
      {
        layout: "hero-frameworks",
        kicker: "Build it",
        heading: "Three shell aliases. Two evenings. A different studio.",
        body: "Module 02 of the flagship walks you through it line by line.",
      },
      {
        layout: "hero-frameworks",
        kicker: "Save · share · follow",
        heading: "Studio Schema Academy.",
        body: "Co-working with Claude. studioschema.studio/academy",
      },
    ],
  },
  "step-zero-claude-code": {
    slug: "step-zero-claude-code",
    title: "Step 0 — before your first Claude Code prompt",
    layout: "case-study-narrative",
    hue: "#F5EFE3",
    slides: [
      // 1 — COVER (the hook)
      {
        layout: "case-study-narrative",
        kind: "cover",
        kicker: "Claude Code · Step 0",
        heading: "Most people open Claude Code and start prompting.",
        highlight: "and start prompting.",
        subhead: "That's where it goes wrong.",
      },
      // 2 — AGITATE (highlight)
      {
        layout: "case-study-narrative",
        kind: "highlight",
        kicker: "What most people do",
        heading: "Open Claude. Type a request. Get something mid. Try again.",
        subhead: "Two hours later the file is a mess and you don't know which prompt broke it.",
      },
      // 3 — PROMISE (grid — the four moves)
      {
        layout: "case-study-narrative",
        kind: "grid",
        kicker: "Step 0",
        heading: "Four moves. Twenty minutes. Once per project, never again.",
        highlight: "Twenty minutes.",
        subhead: "Most of what you call \"AI being bad at coding\" is missing setup.",
        bullets: [
          "Shell — the dev / dev-new / dev-done loop",
          "Settings — allow your real tools, kill the prompts",
          "Memory — six lines in CLAUDE.md at the project root",
          "Plan — type /plan before any non-trivial task",
        ],
      },
      // 4 — STEP 1: SHELL (screenshot of real Ghostty + Zellij)
      {
        layout: "case-study-narrative",
        kind: "screenshot",
        kicker: "01 · Shell",
        heading: "Three commands replace 80% of the friction.",
        screenshot: "desktop/01-shell.png",
        caption: "Ghostty + Zellij + git worktrees. dev / dev-new / dev-done.",
      },
      // 5 — STEP 2: SETTINGS (code block — real settings.json fragment)
      {
        layout: "case-study-narrative",
        kind: "code",
        kicker: "02 · Settings",
        heading: "Skip the permission whack-a-mole.",
        body:
          `{
  "allowedTools": ["Read", "Edit", "Write", "Bash"],
  "allowedBashCommands": ["pnpm *", "git *", "ls", "cat"]
}`,
        subhead: "One settings.json saves you 40 prompts a week.",
      },
      // 6 — STEP 3: CLAUDE.MD (code block — real CLAUDE.md fragment)
      {
        layout: "case-study-narrative",
        kind: "code",
        kicker: "03 · CLAUDE.md",
        heading: "Memory beats context. Write down what matters once.",
        body: `# studio-schema-academy

Stack: Next 16, Tailwind v4, Clerk, Supabase.
Brand: sage oklch tokens. Instrument Serif + Satoshi.
Style: token-first. Never raw hex.
Rule: plan before writing. Read before editing.`,
        subhead: "Six lines at the project root. Claude reads them every session.",
      },
      // 7 — STEP 4: PLAN MODE (code block — plan-mode prompt)
      {
        layout: "case-study-narrative",
        kind: "code",
        kicker: "04 · Plan mode",
        heading: "Type /plan before you type anything else.",
        body: `$ /plan add stripe billing to the portal
  Phase 1  3 Explore agents map the routes
  Phase 2  Plan agent designs the migration
  Phase 3  AskUserQuestion · 4 decisions
  Phase 4  write plan file
  Phase 5  ExitPlanMode → approve`,
        subhead: "Plan mode is a peer review you get for free. Use it on every non-trivial task.",
      },
      // 8 — TAKEAWAY (dark surface)
      {
        layout: "case-study-narrative",
        kind: "takeaway",
        kicker: "The loop",
        heading: "Shell. Settings. Memory. Plan.",
        subhead: "Run those four moves once per project. The output goes from AI-mid to studio-grade without changing the model.",
      },
      // 9 — ACADEMY UPSELL (cta on cream)
      {
        layout: "case-study-narrative",
        kind: "highlight",
        kicker: "This is how Module 1 opens.",
        heading: "Studio Schema Academy.",
        highlight: "Studio Schema Academy.",
        subhead: "Three tracks. 26 modules. ~140 lessons. Module 1 of every track is free, no card.\n\nstudioschema.studio/academy",
      },
      // 10 — SOFTWARE UPSELL (dark cta)
      {
        layout: "case-study-narrative",
        kind: "cta",
        kicker: "Or have the studio set it up.",
        heading: "Studio Schema Software.",
        subhead: "Our system. Your team. One week.\n\nstudioschema.studio/software",
      },
    ],
  },
  "5-prompts-that-change-how-you-ship": {
    slug: "5-prompts-that-change-how-you-ship",
    title: "5 prompts that change how you ship",
    layout: "10-prompts",
    hue: "oklch(0.85 0.06 155)",
    slides: [
      {
        layout: "10-prompts",
        kicker: "Framework",
        heading: "5 prompts that change how you ship.",
        body: "Copy them. Use them tomorrow. Ship faster.",
      },
      {
        layout: "10-prompts",
        kicker: "01",
        heading: "Plan-mode kickoff.",
        body: "Always start with: enter Plan mode → 3 Explore agents → 1 Plan agent → ExitPlanMode.",
      },
      {
        layout: "10-prompts",
        kicker: "02",
        heading: "Read before write.",
        body: "Read the file. Read the callers. Read the closest test. Then propose changes.",
      },
      {
        layout: "10-prompts",
        kicker: "03",
        heading: "Scope discipline.",
        body: "List exactly what you will NOT change. Then ship the smallest viable diff.",
      },
      {
        layout: "10-prompts",
        kicker: "04",
        heading: "Anti-generic check.",
        body: "Audit for AI defaults: centered hero, gradient blob, three-card grid. Replace each.",
      },
      {
        layout: "10-prompts",
        kicker: "05",
        heading: "Commit + push + PR.",
        body: "/commit-push-pr — the shipping ritual. Don't end a session uncommitted.",
      },
      {
        layout: "10-prompts",
        kicker: "Save · share · follow",
        heading: "Studio Schema Academy.",
        body: "Free Module 1. studioschema.studio/academy",
      },
    ],
  },
};

export function getCarousel(slug: string) {
  return carousels[slug] ?? null;
}

export function listCarousels() {
  return Object.values(carousels);
}
