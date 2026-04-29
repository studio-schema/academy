export type CarouselTemplateId =
  | "hero-frameworks"
  | "before-after"
  | "anti-pattern-fix"
  | "10-prompts"
  | "designing-workflow"
  | "mcp-deep-dive"
  | "quote-screenshot"
  | "case-study-narrative";

export interface CarouselTemplate {
  id: CarouselTemplateId;
  name: string;
  slideCount: number;
  description: string;
  outline: string[];
}

export const templates: CarouselTemplate[] = [
  {
    id: "hero-frameworks",
    name: "Hero + 5 frameworks",
    slideCount: 7,
    description:
      "A title slide, intro, five framework slides each with a single principle, and a CTA close.",
    outline: [
      "Hook title",
      "Why this exists",
      "Framework 1",
      "Framework 2",
      "Framework 3",
      "Framework 4",
      "Save / share / follow",
    ],
  },
  {
    id: "before-after",
    name: "Before / After redesign",
    slideCount: 6,
    description: "Show the audit, the redesign passes, and the final.",
    outline: ["Title", "Before", "Issue 1", "Issue 2", "After", "Takeaway"],
  },
  {
    id: "anti-pattern-fix",
    name: "Anti-pattern → fix",
    slideCount: 6,
    description: "Name the AI-default pattern, the fix, the why.",
    outline: ["Title", "Pattern", "Why it's bad", "The fix", "Side-by-side", "Steal this"],
  },
  {
    id: "10-prompts",
    name: "10 prompts that work",
    slideCount: 11,
    description: "Title + 10 numbered prompt slides.",
    outline: [
      "Title",
      "01 Plan-mode kickoff",
      "02 Scope discipline",
      "03 Read before write",
      "04 Pre-tool guard",
      "05 MCP audit",
      "06 Frontend taste pass",
      "07 Live build prep",
      "08 Anti-generic check",
      "09 Worktree spawn",
      "10 Code review pass",
    ],
  },
  {
    id: "designing-workflow",
    name: "Designing with Claude — workflow",
    slideCount: 7,
    description: "From brief to ship using design skills + Code Connect.",
    outline: [
      "Title",
      "Brief",
      "Tokens pass",
      "Type pass",
      "Layout pass",
      "Motion pass",
      "Ship",
    ],
  },
  {
    id: "mcp-deep-dive",
    name: "Tool deep-dive (1 MCP per slide)",
    slideCount: 8,
    description: "One MCP, one practical use, six slides + open & close.",
    outline: [
      "Title",
      "What is this MCP",
      "Use 1",
      "Use 2",
      "Use 3",
      "Use 4",
      "Pitfall to avoid",
      "Add it to your stack",
    ],
  },
  {
    id: "quote-screenshot",
    name: "Quote + screenshot",
    slideCount: 4,
    description: "A pull-quote + the artifact it came from.",
    outline: ["Quote", "Screenshot", "Context", "CTA"],
  },
  {
    id: "case-study-narrative",
    name: "Case study — 6-slide narrative",
    slideCount: 6,
    description: "Project teardown told as a 6-beat story.",
    outline: [
      "Title",
      "The brief",
      "The constraint",
      "The decision",
      "The artifact",
      "The lesson",
    ],
  },
];

export function findTemplate(id: CarouselTemplateId) {
  return templates.find((t) => t.id === id);
}
