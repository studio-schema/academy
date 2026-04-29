import type { CarouselTemplateId } from "./templates";

export interface SlideContent {
  layout: CarouselTemplateId;
  kicker?: string;
  heading: string;
  body?: string;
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
