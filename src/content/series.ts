export interface SeriesItem {
  slug: string;
  title: string;
  type: "case-study" | "framework" | "anti-pattern" | "deep-dive" | "workflow" | "ranking";
  projectKey?: string;
  summary: string;
  readMin: number;
  hue: string;
  publishedAt?: string;
}

export const seriesPlanned: SeriesItem[] = [
  {
    slug: "designmotiontemplates-teardown",
    title: "WebGL motion templates: a teardown",
    type: "case-study",
    projectKey: "designmotiontemplates",
    summary:
      "Six template archetypes, an FFmpeg.wasm export pipeline, and the design choices that make them feel inevitable.",
    readMin: 7,
    hue: "oklch(0.85 0.06 155)",
  },
  {
    slug: "glp1coach-marketing-anatomy",
    title: "Marketing site anatomy: hero → stat strip → cohort",
    type: "case-study",
    projectKey: "glp1coach",
    summary:
      "How a clinical SaaS feels warm without losing professionalism. A 6-slide read on hierarchy, voice, and CTA discipline.",
    readMin: 5,
    hue: "oklch(0.90 0.04 80)",
  },
  {
    slug: "vertical-scroll-component",
    title: "VerticalScroll component, dissected",
    type: "deep-dive",
    projectKey: "designmotionclaudecode",
    summary:
      "Customizable overlays, gap, direction, fade. The smallest motion API that still feels expressive.",
    readMin: 6,
    hue: "oklch(0.86 0.05 250)",
  },
  {
    slug: "sentinal-trust-design",
    title: "Designing trust into a privacy-first app",
    type: "case-study",
    projectKey: "sentinal",
    summary:
      "Anonymous reports, bilingual UI, and the visual language of a tool that asks people to be honest.",
    readMin: 6,
    hue: "oklch(0.84 0.04 250)",
  },
  {
    slug: "rev-metrics-color",
    title: "Dashboard color discipline",
    type: "framework",
    projectKey: "rev-metrics",
    summary:
      "Three rules for a chart palette that signals meaning without carnival energy.",
    readMin: 4,
    hue: "oklch(0.86 0.05 30)",
  },
  {
    slug: "client-portal-earns-its-keep",
    title: "How a client portal earns its keep",
    type: "case-study",
    projectKey: "studioschema-portal",
    summary:
      "What clients actually use, what they ignore, and what to delete. A hard-earned spec.",
    readMin: 7,
    hue: "oklch(0.85 0.06 155)",
  },
  {
    slug: "foreign-fm-brand-build",
    title: "Building a music brand from sound up",
    type: "case-study",
    projectKey: "foreign-fm",
    summary:
      "Logo, type, color, motion — anchored to the actual sound. A 6-slide brand-builder narrative.",
    readMin: 8,
    hue: "oklch(0.30 0.10 30)",
  },
  {
    slug: "co-planner-calendar-ux",
    title: "Calendar UX patterns worth stealing",
    type: "framework",
    projectKey: "co-planner",
    summary:
      "Drag-drop precision, bidirectional sync (Asana / Monday), and the small details that respect a busy person's eyes.",
    readMin: 5,
    hue: "oklch(0.86 0.05 80)",
  },
  {
    slug: "5-prompts-that-change-how-you-ship",
    title: "Five prompts that change how you ship",
    type: "framework",
    summary:
      "Five copy-paste prompts that tighten planning, reading, reviewing, refactoring, and shipping.",
    readMin: 4,
    hue: "oklch(0.85 0.06 155)",
  },
  {
    slug: "dev-new-dev-done",
    title: "The dev / dev-new / dev-done loop",
    type: "workflow",
    summary:
      "How three commands replace half the friction in a working studio's day.",
    readMin: 5,
    hue: "oklch(0.78 0.18 145)",
  },
  {
    slug: "10-anti-generic-rules",
    title: "Ten anti-generic AI design rules",
    type: "anti-pattern",
    summary:
      "What every AI-built site does. Why it looks the same. And ten specific replacements you can make today.",
    readMin: 6,
    hue: "oklch(0.55 0.20 25)",
  },
  {
    slug: "mcp-ranked-by-leverage",
    title: "MCP servers, ranked by leverage",
    type: "ranking",
    summary:
      "Twelve MCP servers, sorted by how much actual work they remove. Honest, with caveats.",
    readMin: 6,
    hue: "oklch(0.86 0.05 250)",
  },
];
