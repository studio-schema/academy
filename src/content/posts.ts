/**
 * Studio Schema · Year 1 Content Calendar (Restructure v2)
 *
 * 52 weekly posts that mirror the new curriculum:
 *   Q1 SETUP → Q2 CUSTOMIZE → Q3 WEBSITES → Q4 APPS + GROWTH
 *
 * Single source of truth for the social engine.
 *   - Each `slug` matches a key in src/lib/carousel/slide-data.ts.
 *   - Each `sourceLesson` references "<trackSlug>/<moduleSlug>/<lessonSlug>"
 *     in src/content/curriculum.ts.
 *
 * Cadence:
 *   - One post per week, dropped Tue 1pm ET on IG, Tue 9am ET on X (thread),
 *     Wed 8am ET on LinkedIn (PDF doc).
 *   - Q1 follows Track 1's setup arc one-for-one — by Week 13 a follower has
 *     a working studio environment.
 *
 * Status flow: draft → rendered → scheduled → posted.
 */

export type HookAngle =
  | "counter-default"
  | "process-reveal"
  | "outcome-first"
  | "tier-list"
  | "pattern-reveal"
  | "manifesto"
  | "primer"
  | "framework"
  | "recipe"
  | "walkthrough"
  | "decision-tree"
  | "meta-synthesis";

export type Channel = "ig" | "x" | "linkedin";
export type PostStatus = "draft" | "rendered" | "scheduled" | "posted";
export type PostTrack =
  | "setup"
  | "customize"
  | "websites"
  | "apps"
  | "growth"
  | "meta";

export interface PostSpec {
  /** 1..52, unique per year */
  week: number;
  /** Matches a key in src/lib/carousel/slide-data.ts */
  slug: string;
  /** "<trackSlug>/<moduleSlug>/<lessonSlug>" in curriculum.ts */
  sourceLesson?: string;
  /** Track this post belongs to */
  track: PostTrack;
  hookAngle: HookAngle;
  /** One-line summary of slide 1 */
  hook: string;
  channels: Channel[];
  /** ISO timestamp; weekly Tuesday 13:00 ET */
  scheduledFor?: string;
  status: PostStatus;
}

export const calendar: PostSpec[] = [
  // ─────────────────────────────────────────────────────────────────────
  // Q1 · SETUP — Weeks 1–13 — by Week 13 you have a working studio
  // ─────────────────────────────────────────────────────────────────────
  {
    week: 1,
    slug: "step-zero-claude-code",
    track: "setup",
    hookAngle: "counter-default",
    hook: "Most people open Claude Code and start prompting. That's where it goes wrong.",
    channels: ["ig", "x", "linkedin"],
    status: "rendered",
  },
  {
    week: 2,
    slug: "get-the-sub",
    sourceLesson: "setup/account/get-the-sub",
    track: "setup",
    hookAngle: "primer",
    hook: "Pro vs. Max vs. API. The Claude sub math, in one slide.",
    channels: ["ig", "x", "linkedin"],
    status: "draft",
  },
  {
    week: 3,
    slug: "whats-a-terminal",
    sourceLesson: "setup/terminal/whats-a-terminal",
    track: "setup",
    hookAngle: "primer",
    hook: "What a terminal actually is, in 4 minutes — for non-CLI people.",
    channels: ["ig", "x", "linkedin"],
    status: "draft",
  },
  {
    week: 4,
    slug: "install-ghostty",
    sourceLesson: "setup/terminal/install-ghostty",
    track: "setup",
    hookAngle: "walkthrough",
    hook: "Install Ghostty in 90 seconds. Your terminal will look like a studio's.",
    channels: ["ig", "x", "linkedin"],
    status: "draft",
  },
  {
    week: 5,
    slug: "our-ghostty-config",
    sourceLesson: "setup/terminal/our-ghostty-config",
    track: "setup",
    hookAngle: "recipe",
    hook: "Our Ghostty config — every line, every choice. Steal it.",
    channels: ["ig", "x", "linkedin"],
    status: "draft",
  },
  {
    week: 6,
    slug: "why-zellij",
    sourceLesson: "setup/multiplexer/why-zellij",
    track: "setup",
    hookAngle: "counter-default",
    hook: "Open one Ghostty tab. Run Zellij inside it. Why your sessions should outlive your windows.",
    channels: ["ig", "x", "linkedin"],
    status: "draft",
  },
  {
    week: 7,
    slug: "the-alt-keybindings",
    sourceLesson: "setup/multiplexer/the-alt-keybindings",
    track: "setup",
    hookAngle: "tier-list",
    hook: "The Alt-keybindings I use 200 times a day.",
    channels: ["ig", "x", "linkedin"],
    status: "draft",
  },
  {
    week: 8,
    slug: "detach-and-reattach",
    sourceLesson: "setup/multiplexer/detach-and-reattach",
    track: "setup",
    hookAngle: "pattern-reveal",
    hook: "Close your terminal. Your Claude session keeps going.",
    channels: ["ig", "x", "linkedin"],
    status: "draft",
  },
  {
    week: 9,
    slug: "claude-code-install",
    sourceLesson: "setup/claude-code/claude-code-install",
    track: "setup",
    hookAngle: "walkthrough",
    hook: "From npm i -g to your first Claude session. Five minutes.",
    channels: ["ig", "x", "linkedin"],
    status: "draft",
  },
  {
    week: 10,
    slug: "the-autonomy-ladder",
    sourceLesson: "setup/claude-code/the-autonomy-ladder",
    track: "setup",
    hookAngle: "framework",
    hook: "Cautious. Auto. Dangerous. The autonomy ladder — and when each is the right call.",
    channels: ["ig", "x", "linkedin"],
    status: "draft",
  },
  {
    week: 11,
    slug: "the-2x2-layout",
    sourceLesson: "setup/layout/the-2x2-layout",
    track: "setup",
    hookAngle: "walkthrough",
    hook: "Finder pinned left. Ghostty pinned right. A 2×2 Zellij grid inside. The studio desktop.",
    channels: ["ig", "x", "linkedin"],
    status: "draft",
  },
  {
    week: 12,
    slug: "yazi-as-a-pane",
    sourceLesson: "setup/layout/yazi-as-a-pane",
    track: "setup",
    hookAngle: "recipe",
    hook: "A file browser as a pane. Type `y` and you're there.",
    channels: ["ig", "x", "linkedin"],
    status: "draft",
  },
  {
    week: 13,
    slug: "dev-dev-new-dev-done",
    sourceLesson: "setup/the-three-commands/dev",
    track: "setup",
    hookAngle: "outcome-first",
    hook: "dev. dev-new. dev-done. Three commands replace 80% of my dev friction.",
    channels: ["ig", "x", "linkedin"],
    status: "draft",
  },

  // ─────────────────────────────────────────────────────────────────────
  // Q2 · CUSTOMIZE — Weeks 14–26 — by Week 26 you can rewrite any layer
  // ─────────────────────────────────────────────────────────────────────
  {
    week: 14,
    slug: "customizing-ghostty",
    sourceLesson: "customize/ghostty/theme-font-padding",
    track: "customize",
    hookAngle: "manifesto",
    hook: "Your terminal is a writing tool. Make it yours.",
    channels: ["ig", "x", "linkedin"],
    status: "draft",
  },
  {
    week: 15,
    slug: "your-zellij-layout",
    sourceLesson: "customize/zellij/your-layouts",
    track: "customize",
    hookAngle: "recipe",
    hook: "Your own Zellij layout in 12 minutes. 2×2, 3-up, whatever fits your brain.",
    channels: ["ig", "x", "linkedin"],
    status: "draft",
  },
  {
    week: 16,
    slug: "replace-fzf",
    sourceLesson: "customize/dev-loop/replace-fzf",
    track: "customize",
    hookAngle: "counter-default",
    hook: "FZF is the default. It doesn't have to be yours.",
    channels: ["ig", "x", "linkedin"],
    status: "draft",
  },
  {
    week: 17,
    slug: "settings-json-layers",
    sourceLesson: "customize/settings/settings-layers",
    track: "customize",
    hookAngle: "pattern-reveal",
    hook: "Three settings.json files. One in your home, one in the project, one at runtime. They compose.",
    channels: ["ig", "x", "linkedin"],
    status: "draft",
  },
  {
    week: 18,
    slug: "your-first-hook",
    sourceLesson: "customize/hooks/pre-tool-guards",
    track: "customize",
    hookAngle: "walkthrough",
    hook: "Your first Claude Code hook. 14 lines. Saves you from yourself.",
    channels: ["ig", "x", "linkedin"],
    status: "draft",
  },
  {
    week: 19,
    slug: "automating-taste-with-hooks",
    sourceLesson: "customize/hooks/automate-taste",
    track: "customize",
    hookAngle: "manifesto",
    hook: "Hooks are the shape of taste.",
    channels: ["ig", "x", "linkedin"],
    status: "draft",
  },
  {
    week: 20,
    slug: "your-first-skill",
    sourceLesson: "customize/skills/build-one",
    track: "customize",
    hookAngle: "outcome-first",
    hook: "Watch me build a Claude Skill in 18 minutes. From idea to shipping.",
    channels: ["ig", "x", "linkedin"],
    status: "draft",
  },
  {
    week: 21,
    slug: "slash-commands-for-your-team",
    sourceLesson: "customize/slash-commands/team-commands",
    track: "customize",
    hookAngle: "recipe",
    hook: "/commands aren't for one person. They're a team rituals layer.",
    channels: ["ig", "x", "linkedin"],
    status: "draft",
  },
  {
    week: 22,
    slug: "the-trusted-players-rule",
    sourceLesson: "customize/mcp/trusted-players",
    track: "customize",
    hookAngle: "framework",
    hook: "Install GitHub, Vercel, Supabase, Google. Build everything else.",
    channels: ["ig", "x", "linkedin"],
    status: "draft",
  },
  {
    week: 23,
    slug: "build-your-own-mcp",
    sourceLesson: "customize/mcp/build-your-own-mcp",
    track: "customize",
    hookAngle: "outcome-first",
    hook: "I built an MCP for my own studio in 22 minutes. Here's the trace.",
    channels: ["ig", "x", "linkedin"],
    status: "draft",
  },
  {
    week: 24,
    slug: "loop-and-schedule",
    sourceLesson: "customize/loop-schedule/loop",
    track: "customize",
    hookAngle: "pattern-reveal",
    hook: "/loop runs Claude on your schedule. /schedule runs it on theirs.",
    channels: ["ig", "x", "linkedin"],
    status: "draft",
  },
  {
    week: 25,
    slug: "claude-md-vs-memory-md",
    sourceLesson: "customize/memory/claude-md-vs-memory-md",
    track: "customize",
    hookAngle: "decision-tree",
    hook: "CLAUDE.md or MEMORY.md? When each is the right file.",
    channels: ["ig", "x", "linkedin"],
    status: "draft",
  },
  {
    week: 26,
    slug: "subagents-explore-vs-plan",
    sourceLesson: "customize/subagents/explore-plan-general",
    track: "customize",
    hookAngle: "decision-tree",
    hook: "Explore. Plan. General. Three subagents, three jobs. When to call which.",
    channels: ["ig", "x", "linkedin"],
    status: "draft",
  },

  // ─────────────────────────────────────────────────────────────────────
  // Q3 · WEBSITES — Weeks 27–39 — by Week 39 you're shipping sites
  // ─────────────────────────────────────────────────────────────────────
  {
    week: 27,
    slug: "github-vercel-supabase-spine",
    sourceLesson: "websites/deploy-spine/github",
    track: "websites",
    hookAngle: "walkthrough",
    hook: "GitHub. Vercel. Supabase. The 3-account, one-evening setup that powers every site.",
    channels: ["ig", "x", "linkedin"],
    status: "draft",
  },
  {
    week: 28,
    slug: "framework-tour",
    sourceLesson: "websites/framework-tour/decision-matrix",
    track: "websites",
    hookAngle: "tier-list",
    hook: "Six frameworks. One decision matrix. Pick yours in 8 minutes.",
    channels: ["ig", "x", "linkedin"],
    status: "draft",
  },
  {
    week: 29,
    slug: "clerk-org-auth",
    sourceLesson: "websites/auth-billing-email/clerk-org",
    track: "websites",
    hookAngle: "recipe",
    hook: "Clerk's org auth. The recipe that makes multi-tenant trivial.",
    channels: ["ig", "x", "linkedin"],
    status: "draft",
  },
  {
    week: 30,
    slug: "stripe-test-to-live",
    sourceLesson: "websites/auth-billing-email/stripe",
    track: "websites",
    hookAngle: "recipe",
    hook: "Stripe test mode → live, with webhooks that never go stale.",
    channels: ["ig", "x", "linkedin"],
    status: "draft",
  },
  {
    week: 31,
    slug: "tokens-not-classes",
    sourceLesson: "websites/design-discipline/tokens-not-classes",
    track: "websites",
    hookAngle: "counter-default",
    hook: "I stopped writing Tailwind classes. I write tokens now.",
    channels: ["ig", "x", "linkedin"],
    status: "draft",
  },
  {
    week: 32,
    slug: "oklch-explained",
    sourceLesson: "websites/design-discipline/oklch",
    track: "websites",
    hookAngle: "primer",
    hook: "OKLCH explained: stop using hex.",
    channels: ["ig", "x", "linkedin"],
    status: "draft",
  },
  {
    week: 33,
    slug: "motion-budget",
    sourceLesson: "websites/design-discipline/motion",
    track: "websites",
    hookAngle: "manifesto",
    hook: "Motion costs frames. Budget yours like a designer who paid for them.",
    channels: ["ig", "x", "linkedin"],
    status: "draft",
  },
  {
    week: 34,
    slug: "live-build-day-1",
    sourceLesson: "websites/live-build/kickoff",
    track: "websites",
    hookAngle: "outcome-first",
    hook: "Live build day 1: plan → schema → first commit. No code in the first hour.",
    channels: ["ig", "x", "linkedin"],
    status: "draft",
  },
  {
    week: 35,
    slug: "live-build-ship",
    sourceLesson: "websites/live-build/polish-ship",
    track: "websites",
    hookAngle: "outcome-first",
    hook: "Polish + ship. The last 90 minutes that take a build from working to studio-grade.",
    channels: ["ig", "x", "linkedin"],
    status: "draft",
  },
  {
    week: 36,
    slug: "lighthouse-99",
    sourceLesson: "websites/perf-a11y-seo/lighthouse",
    track: "websites",
    hookAngle: "recipe",
    hook: "Lighthouse 99 isn't luck. It's a routine.",
    channels: ["ig", "x", "linkedin"],
    status: "draft",
  },
  {
    week: 37,
    slug: "mdx-pipeline",
    sourceLesson: "websites/content-mdx/mdx-pipeline",
    track: "websites",
    hookAngle: "walkthrough",
    hook: "MDX with custom components — Prompt, TerminalDemo, Quiz. The lesson player you're reading is built on it.",
    channels: ["ig", "x", "linkedin"],
    status: "draft",
  },
  {
    week: 38,
    slug: "cms-choice-matrix",
    sourceLesson: "websites/content-mdx/cms-choice",
    track: "websites",
    hookAngle: "decision-tree",
    hook: "Sanity, Contentful, Payload, file-based. The CMS decision matrix.",
    channels: ["ig", "x", "linkedin"],
    status: "draft",
  },
  {
    week: 39,
    slug: "marketing-site-recipe",
    sourceLesson: "websites/site-recipes/marketing-site",
    track: "websites",
    hookAngle: "recipe",
    hook: "A marketing site, end-to-end. From schema to deploy.",
    channels: ["ig", "x", "linkedin"],
    status: "draft",
  },

  // ─────────────────────────────────────────────────────────────────────
  // Q4 · APPS + GROWTH — Weeks 40–52
  // ─────────────────────────────────────────────────────────────────────
  {
    week: 40,
    slug: "swiftui-first-app",
    sourceLesson: "apps/ios/swiftui-primer",
    track: "apps",
    hookAngle: "walkthrough",
    hook: "Your first SwiftUI app. From Xcode to your phone in an evening.",
    channels: ["ig", "x", "linkedin"],
    status: "draft",
  },
  {
    week: 41,
    slug: "apple-docs-mcp",
    sourceLesson: "apps/ios/apple-docs-mcp",
    track: "apps",
    hookAngle: "tier-list",
    hook: "Apple Docs MCP — let Claude read the HIG so you don't have to.",
    channels: ["ig", "x", "linkedin"],
    status: "draft",
  },
  {
    week: 42,
    slug: "compose-multiplatform",
    sourceLesson: "apps/android/compose-multiplatform",
    track: "apps",
    hookAngle: "walkthrough",
    hook: "Build for iOS and Android with one Compose codebase.",
    channels: ["ig", "x", "linkedin"],
    status: "draft",
  },
  {
    week: 43,
    slug: "app-distribution-flow",
    sourceLesson: "apps/distribution/app-store-connect",
    track: "apps",
    hookAngle: "recipe",
    hook: "App Store Connect + TestFlight, in the right order.",
    channels: ["ig", "x", "linkedin"],
    status: "draft",
  },
  {
    week: 44,
    slug: "notifications-and-background",
    sourceLesson: "apps/app-ux/notifications",
    track: "apps",
    hookAngle: "recipe",
    hook: "Notifications + background tasks. The two systems every native app fights with.",
    channels: ["ig", "x", "linkedin"],
    status: "draft",
  },
  {
    week: 45,
    slug: "studio-schema-seo-tour",
    sourceLesson: "growth/seo-workflow/mcp-tour",
    track: "growth",
    hookAngle: "walkthrough",
    hook: "studio-schema-seo MCP — every tool, in the order I use them.",
    channels: ["ig", "x", "linkedin"],
    status: "draft",
  },
  {
    week: 46,
    slug: "gsc-integration",
    sourceLesson: "growth/seo-workflow/gsc",
    track: "growth",
    hookAngle: "recipe",
    hook: "GSC inside Claude. Every query, every page, asked once.",
    channels: ["ig", "x", "linkedin"],
    status: "draft",
  },
  {
    week: 47,
    slug: "the-content-brief-as-contract",
    sourceLesson: "growth/content-engine/briefs-as-contracts",
    track: "growth",
    hookAngle: "manifesto",
    hook: "A content brief is a contract. Treat it that way.",
    channels: ["ig", "x", "linkedin"],
    status: "draft",
  },
  {
    week: 48,
    slug: "human-seo-writing",
    sourceLesson: "growth/content-engine/human-seo-writing",
    track: "growth",
    hookAngle: "counter-default",
    hook: "Most SEO copy reads like SEO copy. Ours doesn't.",
    channels: ["ig", "x", "linkedin"],
    status: "draft",
  },
  {
    week: 49,
    slug: "link-prospecting-workflow",
    sourceLesson: "growth/distribution/link-prospecting",
    track: "growth",
    hookAngle: "recipe",
    hook: "Link prospecting at scale, from one Claude session.",
    channels: ["ig", "x", "linkedin"],
    status: "draft",
  },
  {
    week: 50,
    slug: "monthly-ops-skill",
    sourceLesson: "growth/ops-reporting/monthly-ops",
    track: "growth",
    hookAngle: "walkthrough",
    hook: "Monthly ops on autopilot. The skill that runs the studio's first Monday.",
    channels: ["ig", "x", "linkedin"],
    status: "draft",
  },
  {
    week: 51,
    slug: "year-one-recap",
    track: "meta",
    hookAngle: "meta-synthesis",
    hook: "51 weeks of teaching, in one carousel.",
    channels: ["ig", "x", "linkedin"],
    status: "draft",
  },
  {
    week: 52,
    slug: "whats-next-year-two",
    track: "meta",
    hookAngle: "meta-synthesis",
    hook: "Year 2 — what's launching publicly.",
    channels: ["ig", "x", "linkedin"],
    status: "draft",
  },
];

export function getPost(week: number): PostSpec | undefined {
  return calendar.find((p) => p.week === week);
}

export function postsByQuarter(): Record<1 | 2 | 3 | 4, PostSpec[]> {
  return {
    1: calendar.filter((p) => p.week >= 1 && p.week <= 13),
    2: calendar.filter((p) => p.week >= 14 && p.week <= 26),
    3: calendar.filter((p) => p.week >= 27 && p.week <= 39),
    4: calendar.filter((p) => p.week >= 40 && p.week <= 52),
  };
}

export function postsByTrack(track: PostTrack): PostSpec[] {
  return calendar.filter((p) => p.track === track);
}
