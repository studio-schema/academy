export interface LessonSpec {
  slug: string;
  title: string;
  durationMin: number;
  preview?: boolean;
  freeTier?: boolean;
  youtubeId?: string;
  mdxPath?: string;
}

export interface ModuleSpec {
  slug: string;
  title: string;
  summary: string;
  lessons: LessonSpec[];
}

export interface TrackSpec {
  slug: string;
  index: string;
  title: string;
  subtitle: string;
  hue: string;
  modules: ModuleSpec[];
}

export const curriculum: TrackSpec[] = [
  {
    slug: "claude-code",
    index: "01",
    title: "Co-Working with Claude Code",
    subtitle:
      "The flagship. From install to a shipping rhythm — twelve modules that turn Claude into a teammate.",
    hue: "oklch(0.85 0.06 155)",
    modules: [
      {
        slug: "foundations",
        title: "Foundations",
        summary:
          "What Claude Code actually is, the mental model, and why co-working beats prompting.",
        lessons: [
          { slug: "welcome", title: "Welcome — what this course will teach you", durationMin: 8, freeTier: true, preview: true },
          { slug: "what-is-claude-code", title: "What is Claude Code", durationMin: 10, freeTier: true },
          { slug: "agent-vs-assistant", title: "Agent vs assistant — the mental model", durationMin: 12, freeTier: true },
          { slug: "the-three-loops", title: "The three loops: dialogue, tools, memory", durationMin: 14, freeTier: true },
          { slug: "first-session", title: "Your first session — a real example", durationMin: 16, freeTier: true },
          { slug: "course-map", title: "How this course is structured", durationMin: 6, freeTier: true },
        ],
      },
      {
        slug: "setup",
        title: "Setup — the dev / dev-new / dev-done loop",
        summary:
          "Ghostty, Zellij, worktrees, and the three commands that make everything fast.",
        lessons: [
          { slug: "install", title: "Install + auth", durationMin: 9 },
          { slug: "ghostty-zellij", title: "Ghostty + Zellij — the terminal layer", durationMin: 14 },
          { slug: "worktrees", title: "Git worktrees as parallel workspaces", durationMin: 13 },
          { slug: "dev-command", title: "The 'dev' command — one-command launching", durationMin: 11 },
          { slug: "dev-new", title: "'dev-new' — isolated branches in seconds", durationMin: 10 },
          { slug: "dev-done", title: "'dev-done' — auto-merge + cleanup", durationMin: 9 },
          { slug: "settings-json", title: "settings.json + allowlist hygiene", durationMin: 13 },
        ],
      },
      {
        slug: "dialogue",
        title: "The Dialogue Layer",
        summary: "Plan mode, ExitPlanMode, AskUserQuestion. When to ask vs act.",
        lessons: [
          { slug: "plan-mode", title: "Plan mode is a peer review", durationMin: 12 },
          { slug: "exit-plan-mode", title: "ExitPlanMode and approval rituals", durationMin: 9 },
          { slug: "ask-user-question", title: "AskUserQuestion as a design tool", durationMin: 11 },
          { slug: "scope-discipline", title: "Scope discipline — the cost of yes-and", durationMin: 10 },
          { slug: "rewriting-prompts", title: "Rewriting your prompts as you go", durationMin: 9 },
        ],
      },
      {
        slug: "tools",
        title: "Tool Surface",
        summary: "Read, Edit, Write, Bash, Agent. Parallel calls, when to fork.",
        lessons: [
          { slug: "tool-anatomy", title: "Anatomy of a tool call", durationMin: 11 },
          { slug: "read-edit-write", title: "Read / Edit / Write — file work", durationMin: 12 },
          { slug: "bash", title: "Bash — when shell is the right answer", durationMin: 10 },
          { slug: "parallel", title: "Parallel calls — making Claude faster", durationMin: 13 },
          { slug: "agent-tool", title: "The Agent tool — when to delegate", durationMin: 14 },
          { slug: "forks", title: "Forks vs subagents", durationMin: 11 },
        ],
      },
      {
        slug: "memory",
        title: "Memory & Context",
        summary: "CLAUDE.md, MEMORY.md, plan files, /init. When memory beats context.",
        lessons: [
          { slug: "claude-md", title: "CLAUDE.md as your studio inventory", durationMin: 10 },
          { slug: "memory-md", title: "MEMORY.md — typed, scoped recall", durationMin: 12 },
          { slug: "plan-files", title: "Plan files as a contract", durationMin: 9 },
          { slug: "init", title: "/init — codifying a new repo's rules", durationMin: 8 },
          { slug: "memory-vs-context", title: "When memory beats context", durationMin: 11 },
        ],
      },
      {
        slug: "skills",
        title: "Skills",
        summary: "Anatomy of a skill, building one, chaining skills.",
        lessons: [
          { slug: "anatomy", title: "Anatomy of a skill", durationMin: 10 },
          { slug: "writing-trigger", title: "Writing a strong trigger", durationMin: 9 },
          { slug: "build-one", title: "Build a skill — live", durationMin: 18 },
          { slug: "chaining", title: "Chaining skills together", durationMin: 11 },
          { slug: "skill-tour", title: "Tour: my global skill library", durationMin: 14 },
          { slug: "anti-patterns", title: "Skill anti-patterns", durationMin: 8 },
          { slug: "publishing", title: "Publishing skills as a marketplace", durationMin: 9 },
        ],
      },
      {
        slug: "subagents",
        title: "Subagents & Orchestration",
        summary: "Explore vs Plan vs general-purpose. The feature-dev / pr-review-toolkit suite.",
        lessons: [
          { slug: "subagent-overview", title: "Subagents — the right mental model", durationMin: 10 },
          { slug: "explore", title: "Explore — your search agent", durationMin: 11 },
          { slug: "plan-agent", title: "Plan agent — your architect", durationMin: 11 },
          { slug: "feature-dev", title: "feature-dev plugin tour", durationMin: 12 },
          { slug: "pr-review", title: "pr-review-toolkit walkthrough", durationMin: 14 },
          { slug: "delegating-well", title: "Delegating well — the brief matters", durationMin: 10 },
        ],
      },
      {
        slug: "mcp",
        title: "MCP Servers",
        summary: "Installing, scoping, and building your own.",
        lessons: [
          { slug: "mcp-overview", title: "MCP — what, why, when", durationMin: 9 },
          { slug: "install-flow", title: "Install + scope an MCP server", durationMin: 11 },
          { slug: "shopify-dev", title: "Deep-dive: shopify-dev", durationMin: 14 },
          { slug: "supabase", title: "Deep-dive: supabase", durationMin: 12 },
          { slug: "figma", title: "Deep-dive: figma + Code Connect", durationMin: 13 },
          { slug: "studio-schema-seo", title: "Deep-dive: studio-schema-seo", durationMin: 16 },
          { slug: "build-your-own", title: "Build your own MCP server", durationMin: 22 },
          { slug: "mcp-economy", title: "The MCP economy — where leverage compounds", durationMin: 9 },
        ],
      },
      {
        slug: "hooks",
        title: "Hooks",
        summary: "Pre/post tool, stop hooks, automating taste.",
        lessons: [
          { slug: "hook-anatomy", title: "Anatomy of a hook", durationMin: 9 },
          { slug: "pre-tool", title: "Pre-tool guards — saying no on your behalf", durationMin: 11 },
          { slug: "post-tool", title: "Post-tool patterns", durationMin: 10 },
          { slug: "stop-hooks", title: "Stop hooks — the final word", durationMin: 9 },
          { slug: "automate-taste", title: "Automating taste with hooks", durationMin: 13 },
        ],
      },
      {
        slug: "workflows",
        title: "Workflow Systems",
        summary: "/loop, /schedule, scheduled remote agents, cron mode.",
        lessons: [
          { slug: "loop", title: "/loop — recurring task patterns", durationMin: 10 },
          { slug: "schedule", title: "/schedule — remote routines", durationMin: 11 },
          { slug: "scheduled-agents", title: "Scheduled agents in production", durationMin: 12 },
          { slug: "cron-mode", title: "Cron mode — long-running orchestration", durationMin: 11 },
          { slug: "choosing", title: "Choosing the right workflow primitive", durationMin: 9 },
        ],
      },
      {
        slug: "live-build",
        title: "Live Build",
        summary: "Rebuild a real project on camera, end to end.",
        lessons: [
          { slug: "kickoff", title: "Project kickoff — picking the target", durationMin: 8 },
          { slug: "setup", title: "Setup + plan", durationMin: 14 },
          { slug: "schema", title: "Schema + auth", durationMin: 16 },
          { slug: "ui-pass-1", title: "UI pass 1 — landing", durationMin: 18 },
          { slug: "ui-pass-2", title: "UI pass 2 — dashboard", durationMin: 18 },
          { slug: "polish", title: "Polish — motion, perf, a11y", durationMin: 14 },
          { slug: "ship", title: "Ship — deploy + monitor", durationMin: 11 },
          { slug: "retro", title: "Retro — what worked, what didn't", durationMin: 10 },
        ],
      },
      {
        slug: "shipping",
        title: "Shipping",
        summary: "Code-review, security-review, /commit-push-pr, the PR review toolkit.",
        lessons: [
          { slug: "code-review", title: "Code review — Claude as reviewer", durationMin: 11 },
          { slug: "security-review", title: "Security review pass", durationMin: 12 },
          { slug: "commit-push-pr", title: "/commit-push-pr — the shipping ritual", durationMin: 9 },
          { slug: "pr-toolkit", title: "PR review toolkit in CI", durationMin: 13 },
          { slug: "rollbacks", title: "Rollbacks + incident hygiene", durationMin: 10 },
          { slug: "retros-as-loops", title: "Retros as feedback loops", durationMin: 8 },
        ],
      },
    ],
  },
  {
    slug: "design",
    index: "02",
    title: "Designing with Claude",
    subtitle:
      "A taste system. Tokens, motion, the anti-generic AI ruleset, Code Connect, live redesigns.",
    hue: "oklch(0.90 0.04 80)",
    modules: [
      {
        slug: "tokens",
        title: "Design tokens & system thinking",
        summary: "Build the studioschema oklch token system from scratch.",
        lessons: [
          { slug: "why-tokens", title: "Why tokens (and not Figma styles)", durationMin: 10, freeTier: true, preview: true },
          { slug: "oklch", title: "Oklch — color the right way", durationMin: 12, freeTier: true },
          { slug: "type-scale", title: "Type scale + line-height pairing", durationMin: 11, freeTier: true },
          { slug: "spacing", title: "Spacing — the rhythm of a system", durationMin: 9, freeTier: true },
          { slug: "tailwind-v4", title: "Tailwind v4 + @theme — the right map", durationMin: 13, freeTier: true },
        ],
      },
      {
        slug: "frontend-design",
        title: "The frontend-design skill",
        summary: "Rules, anti-patterns, calibration. The taste skill.",
        lessons: [
          { slug: "skill-tour", title: "Tour of the frontend-design skill", durationMin: 12 },
          { slug: "rules", title: "The rules — what they prevent", durationMin: 10 },
          { slug: "calibration", title: "Calibration — adjusting for brand", durationMin: 11 },
          { slug: "evolving", title: "Evolving the skill over time", durationMin: 9 },
        ],
      },
      {
        slug: "cloning",
        title: "Cloning as a learning tool",
        summary: "Reverse-engineer to internalize. Pixel-perfect rebuilds.",
        lessons: [
          { slug: "why-clone", title: "Why cloning teaches you", durationMin: 8 },
          { slug: "clone-skill", title: "/clone-website skill walkthrough", durationMin: 14 },
          { slug: "section-by-section", title: "Section-by-section method", durationMin: 13 },
          { slug: "rebuilds-1", title: "Rebuild: a strong agency site", durationMin: 18 },
          { slug: "rebuilds-2", title: "Rebuild: a SaaS marketing page", durationMin: 18 },
        ],
      },
      {
        slug: "figma",
        title: "Figma ↔ Code Connect",
        summary: "Bidirectional design ↔ code with figma-implement-design + figma-code-connect.",
        lessons: [
          { slug: "use-figma", title: "use_figma — write to Figma from code", durationMin: 12 },
          { slug: "implement-design", title: "Implement design from a Figma file", durationMin: 14 },
          { slug: "code-connect", title: "Code Connect — closing the loop", durationMin: 13 },
          { slug: "design-system-rules", title: "Generate design-system rules", durationMin: 11 },
        ],
      },
      {
        slug: "motion",
        title: "Motion as a deliverable",
        summary: "Lenis, GSAP, Framer Motion. Patterns and budgets.",
        lessons: [
          { slug: "lenis", title: "Lenis — smooth scroll without jank", durationMin: 10 },
          { slug: "gsap", title: "GSAP + ScrollTrigger choreography", durationMin: 14 },
          { slug: "framer", title: "Framer Motion — component motion", durationMin: 12 },
          { slug: "r3f", title: "R3F — when to reach for 3D", durationMin: 13 },
          { slug: "budgets", title: "Motion budgets + reduce-motion", durationMin: 9 },
          { slug: "review", title: "Animation review skill", durationMin: 8 },
        ],
      },
      {
        slug: "anti-generic",
        title: "Anti-generic AI design",
        summary: "The ruleset. Typography, color, layout discipline.",
        lessons: [
          { slug: "what-makes-it-generic", title: "What makes AI design look AI", durationMin: 10 },
          { slug: "typography", title: "Typography rules", durationMin: 11 },
          { slug: "color", title: "Color rules", durationMin: 10 },
          { slug: "layout", title: "Layout rules", durationMin: 11 },
          { slug: "motion-rules", title: "Motion rules", durationMin: 9 },
        ],
      },
      {
        slug: "live-redesign",
        title: "Live redesign",
        summary: "Take a project from generic to studio-grade on camera.",
        lessons: [
          { slug: "audit", title: "Audit — what's wrong", durationMin: 10 },
          { slug: "tokens-pass", title: "Tokens pass", durationMin: 13 },
          { slug: "type-pass", title: "Type pass", durationMin: 12 },
          { slug: "layout-pass", title: "Layout pass", durationMin: 14 },
          { slug: "motion-pass", title: "Motion pass", durationMin: 12 },
          { slug: "polish-pass", title: "Polish pass", durationMin: 10 },
        ],
      },
      {
        slug: "case-studies",
        title: "Case study reading",
        summary: "Dissect designmotiontemplates, glp1coach, Foreign FM.",
        lessons: [
          { slug: "dmt", title: "Designmotiontemplates teardown", durationMin: 14 },
          { slug: "glp1", title: "Glp1coach marketing dissection", durationMin: 13 },
          { slug: "foreignfm", title: "Foreign FM brand build", durationMin: 14 },
          { slug: "sentinal", title: "Sentinal — designing trust", durationMin: 12 },
          { slug: "rev-metrics", title: "Rev-metrics — chart discipline", durationMin: 11 },
        ],
      },
    ],
  },
  {
    slug: "studio-os",
    index: "03",
    title: "Studio Operating System",
    subtitle:
      "How to actually run an agency-grade studio. Stack, SEO, Shopify, portals, intake-to-retain.",
    hue: "oklch(0.86 0.05 250)",
    modules: [
      {
        slug: "stack",
        title: "The agency stack",
        summary: "Turborepo, Clerk, Supabase RLS, Stripe, Resend.",
        lessons: [
          { slug: "monorepo", title: "Monorepo with Turborepo", durationMin: 12, freeTier: true, preview: true },
          { slug: "clerk", title: "Clerk — multi-tenant auth", durationMin: 11, freeTier: true },
          { slug: "supabase-rls", title: "Supabase + RLS done right", durationMin: 14, freeTier: true },
          { slug: "stripe", title: "Stripe — billing without pain", durationMin: 12, freeTier: true },
          { slug: "resend", title: "Resend — transactional + drips", durationMin: 9, freeTier: true },
        ],
      },
      {
        slug: "seo",
        title: "SEO with studio-schema-seo",
        summary: "Full audits, GSC, content briefs, link prospecting.",
        lessons: [
          { slug: "intro", title: "What this MCP does, and why it's leverage", durationMin: 9 },
          { slug: "site-audit", title: "Full site audit pass", durationMin: 14 },
          { slug: "gsc", title: "GSC integration", durationMin: 12 },
          { slug: "briefs", title: "Content briefs + writing", durationMin: 13 },
          { slug: "prospecting", title: "Link prospecting + outreach", durationMin: 11 },
          { slug: "monthly-ops", title: "Monthly ops + client reports", durationMin: 12 },
          { slug: "case-study", title: "Real client case study", durationMin: 14 },
        ],
      },
      {
        slug: "shopify",
        title: "Shopify + Hydrogen + AI",
        summary: "Theme dev, Hydrogen, MCP-driven flows.",
        lessons: [
          { slug: "intro", title: "Shopify in 2026 — Hydrogen vs Liquid", durationMin: 10 },
          { slug: "theme-dev", title: "Theme dev with shopify-dev MCP", durationMin: 13 },
          { slug: "hydrogen", title: "Hydrogen storefronts", durationMin: 14 },
          { slug: "ai-flows", title: "AI-driven merchandising flows", durationMin: 12 },
          { slug: "case", title: "Real Shopify build walkthrough", durationMin: 15 },
        ],
      },
      {
        slug: "portals",
        title: "Client portals",
        summary: "Auth, billing, deliverables. Clone the studioschema portal.",
        lessons: [
          { slug: "anatomy", title: "Anatomy of a client portal", durationMin: 10 },
          { slug: "auth-org", title: "Org-scoped auth with Clerk", durationMin: 11 },
          { slug: "deliverables", title: "Deliverables + documents UI", durationMin: 12 },
          { slug: "billing", title: "Billing + Stripe integration", durationMin: 13 },
          { slug: "feedback-loops", title: "Feedback loops with clients", durationMin: 9 },
        ],
      },
      {
        slug: "pipeline",
        title: "Intake → Discovery → Build → Ship → Retain",
        summary: "The end-to-end studio pipeline.",
        lessons: [
          { slug: "intake", title: "Intake — qualifying right", durationMin: 11 },
          { slug: "discovery", title: "Discovery — scope without trapping yourself", durationMin: 12 },
          { slug: "build", title: "Build — staying lean and shipping", durationMin: 13 },
          { slug: "ship", title: "Ship — handoff + post-launch", durationMin: 10 },
          { slug: "retain", title: "Retain — the path to retainer", durationMin: 11 },
        ],
      },
      {
        slug: "pricing",
        title: "Pricing & positioning for AI-native studios",
        summary: "How to charge, how to scope, how to win without racing to the bottom.",
        lessons: [
          { slug: "value", title: "Value-based vs hourly — picking your lane", durationMin: 10 },
          { slug: "packaging", title: "Packaging offers", durationMin: 11 },
          { slug: "positioning", title: "Positioning — the only durable moat", durationMin: 12 },
          { slug: "scaling", title: "Scaling without breaking taste", durationMin: 11 },
        ],
      },
    ],
  },
];
