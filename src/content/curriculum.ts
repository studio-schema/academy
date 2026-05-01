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

/**
 * Studio Schema Academy — Curriculum (Restructure v2)
 *
 * 5 tracks · 40 modules · ~120 lessons.
 *
 * Track 1 (The Setup) is fully free — onboards a beginner from "I've heard about
 * Claude Code" to "my terminal auto-launches a working studio in one keystroke."
 *
 * Pedagogy: one idea per lesson · run-it-as-you-read · customize-as-you-go
 * (every artifact gets a "now bend it" closer from Module 9 onward).
 */
export const curriculum: TrackSpec[] = [
  // ─────────────────────────────────────────────────────────────────────
  // TRACK 1 · THE SETUP
  // ─────────────────────────────────────────────────────────────────────
  {
    slug: "setup",
    index: "01",
    title: "The Setup",
    subtitle:
      "Get a beginner from \"I've heard about Claude Code\" to a terminal that auto-launches a working studio in one keystroke.",
    hue: "oklch(0.78 0.18 145)",
    modules: [
      {
        slug: "account",
        title: "The Account",
        summary:
          "Get a Claude Pro/Max sub. What you get vs. the API. Estimated cost for a hobbyist vs. a working studio.",
        lessons: [
          { slug: "get-the-sub", title: "Get the sub. The Pro/Max math.", durationMin: 6, freeTier: true, preview: true },
        ],
      },
      {
        slug: "terminal",
        title: "The Terminal",
        summary: "What a terminal is, install Ghostty, read our config.",
        lessons: [
          { slug: "whats-a-terminal", title: "What a terminal is, in 4 minutes", durationMin: 4, freeTier: true, preview: true },
          { slug: "install-ghostty", title: "Install Ghostty", durationMin: 5, freeTier: true },
          { slug: "our-ghostty-config", title: "Our Catppuccin Mocha config — every line, why", durationMin: 14, freeTier: true },
        ],
      },
      {
        slug: "multiplexer",
        title: "The Multiplexer",
        summary: "Why Zellij, install, the Alt-keybinding muscle memory, detach + reattach.",
        lessons: [
          { slug: "why-zellij", title: "Why Zellij (vs. tmux, vs. nothing)", durationMin: 7, freeTier: true },
          { slug: "first-session", title: "Install + your first session", durationMin: 8, freeTier: true },
          { slug: "the-alt-keybindings", title: "The Alt-keybindings — Alt+h/j/k/l, splits, tabs, detach", durationMin: 12, freeTier: true },
          { slug: "detach-and-reattach", title: "Detach and reattach — sessions outlive windows", durationMin: 6, freeTier: true },
        ],
      },
      {
        slug: "claude-code",
        title: "Claude Code",
        summary: "Install, settings.json, the autonomy ladder.",
        lessons: [
          { slug: "claude-code-install", title: "npm i -g @anthropic-ai/claude-code, first launch", durationMin: 7, freeTier: true },
          { slug: "settings-json", title: "~/.claude/settings.json — permissions, plugins, voice", durationMin: 11, freeTier: true },
          { slug: "the-autonomy-ladder", title: "The autonomy ladder: cautious → auto → dangerous", durationMin: 9, freeTier: true },
        ],
      },
      {
        slug: "layout",
        title: "The Layout",
        summary: "macOS desktop split, single-pane vs 2×2, Yazi as a pane.",
        lessons: [
          { slug: "desktop-split", title: "Finder pinned left, Ghostty pinned right", durationMin: 6, freeTier: true },
          { slug: "the-2x2-layout", title: "Two layouts — single-pane and the 2×2", durationMin: 9, freeTier: true },
          { slug: "yazi-as-a-pane", title: "Yazi as a pane — file browser without leaving", durationMin: 7, freeTier: true },
        ],
      },
      {
        slug: "the-three-commands",
        title: "The Three Commands",
        summary: "dev / dev-new / dev-done — read every line of the bash.",
        lessons: [
          { slug: "dev", title: "dev — FZF picker → Zellij → Claude auto-launches", durationMin: 11, freeTier: true },
          { slug: "dev-new", title: "dev-new — branch + worktree at {project}@{branch}", durationMin: 9, freeTier: true },
          { slug: "dev-done", title: "dev-done — kill, merge, prune, gone", durationMin: 9, freeTier: true },
          { slug: "read-the-bash", title: "Read every line of the bash. You'll customize all of it.", durationMin: 12, freeTier: true },
        ],
      },
      {
        slug: "claude-md",
        title: "CLAUDE.md",
        summary: "The studio-inventory pattern + per-project memory.",
        lessons: [
          { slug: "global-claude-md", title: "Global CLAUDE.md — the studio inventory pattern", durationMin: 9, freeTier: true },
          { slug: "per-project-claude-md", title: "Per-project CLAUDE.md — six lines that matter", durationMin: 7, freeTier: true, mdxPath: "claude-code/foundations/welcome.mdx" },
        ],
      },
      {
        slug: "first-real-session",
        title: "The First Real Session",
        summary: "Plan mode, AskUserQuestion, scope discipline, ExitPlanMode.",
        lessons: [
          { slug: "plan-mode", title: "Plan mode — the kickoff prompt", durationMin: 11, freeTier: true },
          { slug: "ask-user-question", title: "AskUserQuestion + scope discipline", durationMin: 9, freeTier: true },
          { slug: "exit-plan-mode", title: "ExitPlanMode and the approval ritual", durationMin: 7, freeTier: true },
        ],
      },
    ],
  },

  // ─────────────────────────────────────────────────────────────────────
  // TRACK 2 · CUSTOMIZE EVERYTHING
  // ─────────────────────────────────────────────────────────────────────
  {
    slug: "customize",
    index: "02",
    title: "Customize Everything",
    subtitle:
      "Here's our way. Here's the pattern. Now make YOURS. Every layer of the studio gets a customization module.",
    hue: "oklch(0.85 0.06 155)",
    modules: [
      {
        slug: "ghostty",
        title: "Customizing Ghostty",
        summary: "Theme, font, padding, keybindings, shaders.",
        lessons: [
          { slug: "theme-font-padding", title: "Theme · font · padding · keybindings", durationMin: 11 },
          { slug: "shaders-and-taste", title: "Shaders and taste — the visible defaults", durationMin: 9 },
        ],
      },
      {
        slug: "zellij",
        title: "Customizing Zellij",
        summary: "Layouts (your 2×2, your 3-up), keybindings, plugins.",
        lessons: [
          { slug: "your-layouts", title: "Your layouts — 2×2, 3-up, whatever", durationMin: 13 },
          { slug: "your-keybindings", title: "Your keybindings — when Alt+ is in your way", durationMin: 9 },
          { slug: "zellij-plugins", title: "Zellij plugins — the ecosystem", durationMin: 8 },
        ],
      },
      {
        slug: "dev-loop",
        title: "Customizing the dev loop",
        summary: "Replace FZF, per-project hooks, dev-new variants.",
        lessons: [
          { slug: "replace-fzf", title: "Replace FZF — sk, telescope, your own", durationMin: 9 },
          { slug: "per-project-hooks", title: "Per-project hooks — pre-launch, on-detach", durationMin: 11 },
          { slug: "dev-new-variants", title: "dev-new variants — feature, hotfix, spike", durationMin: 8 },
        ],
      },
      {
        slug: "settings",
        title: "Customizing Claude Code",
        summary: "settings.json layers, output styles, voice mode.",
        lessons: [
          { slug: "settings-layers", title: "settings.json layers — global / project / session", durationMin: 11 },
          { slug: "output-styles", title: "Output styles, fonts, terminal colors", durationMin: 7 },
          { slug: "voice-mode", title: "Voice mode — when speaking is faster", durationMin: 8 },
        ],
      },
      {
        slug: "hooks",
        title: "Hooks",
        summary: "The four hook events, pre-tool guards, stop hooks (automating taste).",
        lessons: [
          { slug: "hook-anatomy", title: "Anatomy of a hook · the four events", durationMin: 9 },
          { slug: "pre-tool-guards", title: "Pre-tool guards — saying no on your behalf", durationMin: 11 },
          { slug: "stop-hooks", title: "Stop hooks — the final word", durationMin: 9 },
          { slug: "automate-taste", title: "Automating taste with hooks", durationMin: 12 },
        ],
      },
      {
        slug: "skills",
        title: "Skills",
        summary: "Anatomy, triggers, building one live, publishing a library.",
        lessons: [
          { slug: "anatomy", title: "Anatomy of a skill", durationMin: 9 },
          { slug: "writing-trigger", title: "Writing a strong trigger", durationMin: 9 },
          { slug: "build-one", title: "Build a skill — live", durationMin: 18 },
          { slug: "publishing", title: "Publishing skills as a library", durationMin: 7 },
        ],
      },
      {
        slug: "slash-commands",
        title: "Slash commands",
        summary: "/command anatomy + team-aligned commands.",
        lessons: [
          { slug: "command-anatomy", title: "Anatomy of a /command", durationMin: 8 },
          { slug: "team-commands", title: "Building /commands that match your team", durationMin: 10 },
        ],
      },
      {
        slug: "plugins",
        title: "Plugins",
        summary: "Installing official plugins, the Studio Schema Workflow plugin, building your own.",
        lessons: [
          { slug: "official-plugins", title: "Installing official plugins", durationMin: 8 },
          { slug: "studio-schema-plugin", title: "The Studio Schema Workflow plugin (ours)", durationMin: 11 },
          { slug: "build-your-own-plugin", title: "Building your own plugin", durationMin: 16 },
        ],
      },
      {
        slug: "mcp",
        title: "MCP — what to build, what to install",
        summary: "The trusted-players rule, when to write your own, building one, publishing.",
        lessons: [
          { slug: "trusted-players", title: "The trusted-players rule — GitHub, Vercel, Supabase, Google", durationMin: 9 },
          { slug: "when-to-write-your-own", title: "When to write your own MCP", durationMin: 8 },
          { slug: "build-your-own-mcp", title: "Build an MCP from scratch — live", durationMin: 22 },
          { slug: "publish-mcp", title: "Publishing an MCP", durationMin: 9 },
        ],
      },
      {
        slug: "loop-schedule",
        title: "/loop and /schedule",
        summary: "Recurring patterns, remote routines, dispatch (when remote Claude > local).",
        lessons: [
          { slug: "loop", title: "/loop — recurring task patterns", durationMin: 10 },
          { slug: "schedule", title: "/schedule — remote routines", durationMin: 11 },
          { slug: "remote-claude", title: "Remote Claude sessions — when dispatched > local", durationMin: 11 },
        ],
      },
      {
        slug: "memory",
        title: "Memory",
        summary: "CLAUDE.md vs. MEMORY.md, plan files as contracts, the /init ritual.",
        lessons: [
          { slug: "claude-md-vs-memory-md", title: "CLAUDE.md vs. MEMORY.md", durationMin: 12 },
          { slug: "plan-files", title: "Plan files as contracts", durationMin: 9 },
          { slug: "init-ritual", title: "The /init ritual", durationMin: 8 },
        ],
      },
      {
        slug: "subagents",
        title: "Subagents",
        summary: "Explore vs. Plan vs. general. Forks vs. subagents. Multi-agent orchestration.",
        lessons: [
          { slug: "subagent-overview", title: "Subagents — the right mental model", durationMin: 10 },
          { slug: "explore-plan-general", title: "Explore vs. Plan vs. general-purpose", durationMin: 11 },
          { slug: "forks-vs-subagents", title: "Forks vs. subagents", durationMin: 9 },
          { slug: "orchestration", title: "Multi-agent orchestration", durationMin: 13 },
        ],
      },
    ],
  },

  // ─────────────────────────────────────────────────────────────────────
  // TRACK 3 · BUILDING WEBSITES
  // ─────────────────────────────────────────────────────────────────────
  {
    slug: "websites",
    index: "03",
    title: "Building Websites",
    subtitle:
      "GitHub + Vercel + Supabase as the spine. A tour of every framework. A real live build.",
    hue: "oklch(0.86 0.05 250)",
    modules: [
      {
        slug: "deploy-spine",
        title: "The deploy spine",
        summary: "GitHub, Vercel, Supabase. The 3-account, one-evening setup.",
        lessons: [
          { slug: "github", title: "GitHub setup — repos, branches, the gh CLI", durationMin: 10 },
          { slug: "vercel", title: "Vercel — link, deploy, env vars, domains", durationMin: 11 },
          { slug: "supabase", title: "Supabase — project, RLS, schema, migrations", durationMin: 14, mdxPath: "studio-os/stack/monorepo.mdx" },
        ],
      },
      {
        slug: "framework-tour",
        title: "Framework tour",
        summary: "Next, SvelteKit, Astro, React Router v7, Vite, Hydrogen — and a decision matrix.",
        lessons: [
          { slug: "next", title: "Next.js — when, how, the studio defaults", durationMin: 12 },
          { slug: "sveltekit", title: "SvelteKit — when it wins", durationMin: 11 },
          { slug: "astro", title: "Astro — content-first sites", durationMin: 10 },
          { slug: "react-router-v7", title: "React Router v7 (formerly Remix)", durationMin: 9 },
          { slug: "vite", title: "Vite — when raw is better", durationMin: 7 },
          { slug: "hydrogen", title: "Hydrogen + Liquid for Shopify", durationMin: 11 },
          { slug: "decision-matrix", title: "Pick one — the decision matrix", durationMin: 8 },
        ],
      },
      {
        slug: "auth-billing-email",
        title: "Auth · billing · email",
        summary: "Clerk org auth · Stripe (test → live) · Resend (transactional + drips).",
        lessons: [
          { slug: "clerk-org", title: "Clerk — multi-tenant org auth", durationMin: 12 },
          { slug: "stripe", title: "Stripe — test → live, webhooks, retries", durationMin: 14 },
          { slug: "resend", title: "Resend — transactional + drips", durationMin: 9 },
        ],
      },
      {
        slug: "design-discipline",
        title: "Design discipline for sites",
        summary: "Tokens (not classes), OKLCH + switchable themes, motion, the anti-generic ruleset.",
        lessons: [
          { slug: "tokens-not-classes", title: "Tokens — not Tailwind classes", durationMin: 11, mdxPath: "design/tokens/why-tokens.mdx" },
          { slug: "oklch", title: "OKLCH + switchable themes", durationMin: 10 },
          { slug: "motion", title: "Motion — Lenis, GSAP, Framer", durationMin: 12 },
          { slug: "anti-generic", title: "The anti-generic ruleset", durationMin: 11 },
        ],
      },
      {
        slug: "live-build",
        title: "Live build",
        summary: "Plan → schema + auth → marketing UI → portal UI → polish + ship.",
        lessons: [
          { slug: "kickoff", title: "Kickoff + plan", durationMin: 10 },
          { slug: "schema-auth", title: "Schema + auth", durationMin: 16 },
          { slug: "marketing-ui", title: "Marketing UI pass", durationMin: 18 },
          { slug: "portal-ui", title: "Portal UI pass", durationMin: 18 },
          { slug: "polish-ship", title: "Polish + ship", durationMin: 14 },
        ],
      },
      {
        slug: "perf-a11y-seo",
        title: "Performance · a11y · SEO baseline",
        summary: "Lighthouse, axe, Schema.org + OG cards.",
        lessons: [
          { slug: "lighthouse", title: "Lighthouse 99 — the routine", durationMin: 11 },
          { slug: "axe", title: "axe a11y pass", durationMin: 9 },
          { slug: "schema-og", title: "Schema.org + OG cards", durationMin: 8 },
        ],
      },
      {
        slug: "content-mdx",
        title: "Content + MDX",
        summary: "Pipeline, custom components, CMS choices.",
        lessons: [
          { slug: "mdx-pipeline", title: "MDX pipeline + custom components", durationMin: 13 },
          { slug: "content-collections", title: "Content collections", durationMin: 9 },
          { slug: "cms-choice", title: "CMS choices — Sanity / Contentful / Payload / file-based", durationMin: 12 },
        ],
      },
      {
        slug: "site-recipes",
        title: "Site recipes",
        summary: "Marketing site, SaaS landing+auth, course portal, Shopify storefront.",
        lessons: [
          { slug: "marketing-site", title: "Marketing site recipe", durationMin: 14 },
          { slug: "saas-landing", title: "SaaS landing + auth", durationMin: 14 },
          { slug: "course-portal", title: "Course portal — like this one", durationMin: 16 },
          { slug: "shopify-storefront", title: "Shopify storefront — Hydrogen + Liquid", durationMin: 13 },
        ],
      },
    ],
  },

  // ─────────────────────────────────────────────────────────────────────
  // TRACK 4 · BUILDING APPS
  // ─────────────────────────────────────────────────────────────────────
  {
    slug: "apps",
    index: "04",
    title: "Building Apps",
    subtitle:
      "iOS + Android. Native frameworks. Apple/Android docs MCPs as ground truth.",
    hue: "oklch(0.85 0.06 80)",
    modules: [
      {
        slug: "ios",
        title: "iOS native",
        summary: "SwiftUI, SwiftData + iCloud, Apple Docs MCP, live build.",
        lessons: [
          { slug: "swiftui-primer", title: "SwiftUI primer", durationMin: 14 },
          { slug: "swiftdata", title: "SwiftData + iCloud", durationMin: 12 },
          { slug: "apple-docs-mcp", title: "Apple Docs MCP — using docs as truth", durationMin: 11 },
          { slug: "ios-live-build", title: "Live build: a small iOS app", durationMin: 22 },
        ],
      },
      {
        slug: "android",
        title: "Android",
        summary: "Jetpack Compose, Android docs MCP, live build (Compose Multiplatform).",
        lessons: [
          { slug: "compose-primer", title: "Jetpack Compose primer", durationMin: 13 },
          { slug: "android-docs-mcp", title: "Android docs MCP", durationMin: 9 },
          { slug: "compose-multiplatform", title: "Live build: Compose Multiplatform", durationMin: 18 },
        ],
      },
      {
        slug: "cross-platform",
        title: "Cross-platform",
        summary: "Expo / React Native, Tauri / Electron, PWA + Capacitor.",
        lessons: [
          { slug: "expo-rn", title: "Expo / React Native — when it's right", durationMin: 12 },
          { slug: "tauri-electron", title: "Tauri / Electron — desktop", durationMin: 10 },
          { slug: "pwa-capacitor", title: "PWA + Capacitor — web-as-app", durationMin: 9 },
        ],
      },
      {
        slug: "distribution",
        title: "Distribution",
        summary: "App Store Connect + TestFlight, Play Console, beta-testing flows.",
        lessons: [
          { slug: "app-store-connect", title: "App Store Connect + TestFlight", durationMin: 13 },
          { slug: "play-console", title: "Play Console", durationMin: 11 },
          { slug: "beta-flows", title: "Beta-testing flows", durationMin: 9 },
        ],
      },
      {
        slug: "app-ux",
        title: "App-specific UX",
        summary: "Touch-first design, notifications + background, native vs web feel.",
        lessons: [
          { slug: "touch-first", title: "Touch-first design", durationMin: 10 },
          { slug: "notifications", title: "Notifications + background tasks", durationMin: 11 },
          { slug: "native-vs-web", title: "Native vs. web — the distinguishability test", durationMin: 9 },
        ],
      },
      {
        slug: "apple-design",
        title: "Apple HIG + design tools",
        summary: "apple-dev MCP, SF Symbols, native typography.",
        lessons: [
          { slug: "apple-dev-mcp", title: "apple-dev MCP and the HIG", durationMin: 10 },
          { slug: "sf-symbols", title: "SF Symbols + native typography", durationMin: 8 },
        ],
      },
    ],
  },

  // ─────────────────────────────────────────────────────────────────────
  // TRACK 5 · GROWTH
  // ─────────────────────────────────────────────────────────────────────
  {
    slug: "growth",
    index: "05",
    title: "Growth",
    subtitle:
      "The Studio Schema SEO workflow. The 26-skill library is the moat. We teach how to customize for your niche.",
    hue: "oklch(0.86 0.05 30)",
    modules: [
      {
        slug: "seo-workflow",
        title: "The Studio Schema SEO workflow",
        summary: "studio-schema-seo MCP tool-by-tool, full audit pass, GSC integration.",
        lessons: [
          { slug: "mcp-tour", title: "studio-schema-seo MCP — every tool, in order", durationMin: 14 },
          { slug: "site-audit", title: "Full site audit pass", durationMin: 16 },
          { slug: "gsc", title: "GSC integration", durationMin: 11 },
        ],
      },
      {
        slug: "content-engine",
        title: "Keyword + content engine",
        summary: "Research, briefs as contracts, the content-write skill.",
        lessons: [
          { slug: "keyword-research", title: "Keyword research workflow", durationMin: 11 },
          { slug: "briefs-as-contracts", title: "Content briefs as contracts", durationMin: 12 },
          { slug: "human-seo-writing", title: "Writing like a human who happens to understand SEO", durationMin: 13 },
        ],
      },
      {
        slug: "distribution",
        title: "Distribution",
        summary: "Link prospecting + outreach. The 52-week social calendar (this very system). Newsletter as moat.",
        lessons: [
          { slug: "link-prospecting", title: "Link prospecting + outreach", durationMin: 12 },
          { slug: "social-calendar", title: "The 52-week social calendar", durationMin: 11 },
          { slug: "newsletter-moat", title: "Newsletter as a moat", durationMin: 9 },
        ],
      },
      {
        slug: "customize-seo",
        title: "Customizing the SEO workflow",
        summary: "Every step is a skill — open them up, add your industry's quirks, build your client-research MCP.",
        lessons: [
          { slug: "skills-as-engines", title: "Every step is a skill — open them up", durationMin: 10 },
          { slug: "industry-quirks", title: "Add your industry's quirks", durationMin: 9 },
          { slug: "client-research-mcp", title: "Build your own client-research MCP", durationMin: 14 },
        ],
      },
      {
        slug: "ops-reporting",
        title: "Monthly ops + reporting",
        summary: "monthly-ops in production, client reports + case studies.",
        lessons: [
          { slug: "monthly-ops", title: "monthly-ops skill in production", durationMin: 13 },
          { slug: "case-studies", title: "Client reports + case studies", durationMin: 11 },
        ],
      },
      {
        slug: "retainer",
        title: "The retainer pipeline",
        summary: "Intake → discovery → first month → retain. Pricing + positioning for AI-native SEO.",
        lessons: [
          { slug: "pipeline", title: "Intake → discovery → first month → retain", durationMin: 14 },
          { slug: "pricing-positioning", title: "Pricing + positioning for AI-native SEO", durationMin: 12 },
        ],
      },
    ],
  },
];
