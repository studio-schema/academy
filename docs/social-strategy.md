# Studio Schema — Social Acquisition Strategy

> **Goal:** acquire two kinds of customers from social.
> **Two products, two funnels, one carousel template:**
>
> 1. **Studio Schema Academy** ($39/mo Premium, free signup) — for builders who want to *learn* the system
> 2. **Studio Schema Software** (the SaaS in `studioschema-software/`) — for studios/agencies who want the system *already running*

This doc locks the strategic frame, the 10-slide template, the first 12 posts, and the design rules. Treat the post slate at the bottom as a punch list — each row is one carousel ready to render once you sign off.

> **One TBD before we render any post:** I've left the **Software value prop** as a placeholder labeled `<SOFTWARE.PROMISE>`. Drop one sentence of what the SaaS actually offers (e.g. "an AI agency operating system — intake to ship to retainer, with hooks pre-wired") and every post slots its slide-10 CTA correctly. Without that, the upsell is generic.

---

## 1 · The strategic frame

We are running two funnels off one content stream. They never compete because they target different buyers:

|  | Academy | Software |
|---|---|---|
| Who | Solo devs, indie hackers, design engineers | Agencies, studios, in-house product teams |
| Pain | "I want to ship at agency speed but I'm one person" | "I want agency speed but don't want to retrain my team" |
| Sale | They watch lessons, copy patterns, build it themselves | They sign up, the system runs, they look like geniuses |
| Price | $39/mo or free | TBD — likely $99–999/mo tiers |
| Time-to-value | 10 minutes (Module 1 free) | One Loom + a contract |

**Every post earns its keep by serving both funnels at once.** The teach is the same. The CTA is split.

### The "give value, withhold execution" rule

Every post follows this rhythm:
- **Tell them what.** The pattern, the principle, the prompt.
- **Show them why.** A real before/after. A real diff. A real screenshot.
- **Show them one.** ONE concrete example, fully demonstrated.
- **Withhold the system.** We don't show all the patterns, all the prompts, all the hooks — that's the course.
- **Withhold the implementation.** We don't show the wiring it takes to run this without us — that's the SaaS.

This rule is what makes "value-but-not-the-whole-thing" work. The viewer feels educated, not teased.

---

## 2 · The 10-slide template (LOCKED for v1)

Every carousel is exactly 10 slides. No deviation until we have data on what works.

```
01  HOOK              massive type, kicker, single line
                      (this is the only slide that needs to stop the scroll)

02  PROBLEM           name the specific failure mode you're solving
                      "Your AI editor refactors three files at once. You don't know which one broke."

03  PATTERN           the one-liner answer
                      "Read before you write. Always."

04  WALK THROUGH /1   first concrete beat
05  WALK THROUGH /2   second beat
06  WALK THROUGH /3   third beat
07  WALK THROUGH /4   fourth beat (often a code/terminal/prompt)
                      (4 beats = enough to be credible, few enough to fit attention)

08  THE TAKEAWAY      generalize the pattern, give the rule
                      "Every confident edit starts with a careful read."

09  ACADEMY UPSELL    "This was Module 2, Lesson 3 of the Co-Working with Claude Code track.
                       Module 1 of every track is free. Eleven more modules cover the
                       full system: hooks, MCPs, scheduled agents, shipping rituals."
                      → studioschema.studio/academy

10  SOFTWARE UPSELL   "Don't want to wire it yourself?
                       Studio Schema Software is the system, already running.
                       <SOFTWARE.PROMISE>"
                      → studioschema.studio/software
```

**Why slides 9 and 10 work as a pair, not a fork:** the viewer self-selects. People who are inspired ("I want to learn this") tap 9. People who are tired ("I just want this run for me") tap 10. We don't ask them to choose — we let them.

---

## 3 · The hook bank (50 patterns, ranked by stopping power)

Use the dollar-to-banger ratio: hooks that are concrete, contrarian, and *specific* outperform hooks that are clever. Keep the language plain.

### Tier S — concrete contrarian (use these first)

1. "I rebuilt {Project} in 30 minutes. The fix wasn't AI."
2. "Stop {common practice}. Start {actual practice}."
3. "Why I deleted {N} lines of {tool} last week."
4. "{N} mistakes I made with Claude Code (and the fix for each)."
5. "The 3-command workflow that replaced {tool}."
6. "Your AI editor is making your code worse. Here's the proof."
7. "I read the {Project} repo before writing one line. Here's what changed."
8. "{N} prompts that ship work."
9. "How a 1-person studio outpaced a 10-person agency last quarter."
10. "We rebuilt {client} in a week because of one prompt."

### Tier A — pattern reveal

11. "What every AI-built site has in common (and how to spot it in 3 seconds)."
12. "{N} signs your codebase is fighting your editor."
13. "The unspoken rule of running Claude Code in a real studio."
14. "Hooks are the shape of taste. Here's what mine look like."
15. "We codify our taste so the bad version is harder than the good one."
16. "MCP servers ranked by leverage."
17. "The {N}-step intake → ship → retain pipeline."
18. "Stop using {default}. Use {specific better thing}."
19. "{N} CSS rules that make AI-generated UIs look AI-generated."
20. "The case for `dev-new` over `git checkout -b`."

### Tier B — process / before-after

21. "Before/after: a generic hero, redesigned in 4 passes."
22. "Audit → tokens → type → layout → motion. The redesign rhythm."
23. "I let Claude write a sidebar. Then I rewrote it. Compare."
24. "Watch a 6-min retainer turn into a 60-min PR."
25. "The {Project} cohort dashboard, dissected."
26. "How we got Lighthouse 99 on a Lenis-scrolled hero."
27. "We pushed a feature in 14 minutes. Here's the trace."
28. "Building a client portal: schema, auth, RLS, UI — full walkthrough."

### Tier C — list / counterintuitive

29. "{N} things that don't matter when you're shipping fast."
30. "Why monorepos are a studio decision, not a tech decision."
31. "Three rules for charts that don't look like 2014."
32. "The case for one bundled PR over many small ones."
33. "Stop summarizing what Claude just did. Read the diff."
34. "Why I never use feature flags for refactors."
35. "Memory beats context. Here's the operational difference."
36. "Plan mode is a peer review you get for free."
37. "The studio operating system in 9 modules."
38. "{N} ways your design system is leaking taste."

### Tier D — meta-narrative (use sparingly)

39. "We taught Claude to design like our senior. Here's the rule-set."
40. "I stopped writing CSS. I write tokens now."
41. "Our agency stack on one screen."
42. "Hire a studio, or run one. The math at year 2."
43. "Why Studio Schema runs every project the same way."
44. "What changes when AI is on your team, not in your editor."

### Tier E — pure utility

45. "10 prompts that change how you ship."
46. "Five hooks every Claude Code repo should ship with."
47. "A starter `settings.json` for studios."
48. "The 3-command shell setup that replaces 80% of friction."
49. "An MCP-server tier list."
50. "The 8-slide carousel template we use for every post on this account."

---

## 4 · Caption formula

Each post's caption (what shows under the carousel on IG / under the doc on LinkedIn / as the lead reply on X) follows the same shape:

```
{HOOK — same line as slide 1, or a sharper version}

{One paragraph naming the failure mode. 2 short sentences max.}

{What the post teaches, in 3 bullets. Each bullet starts with a verb.}
• Read before you write.
• Plan before you execute.
• Save what matters; the rest is context.

{The two CTAs, in this order.}

→ Free Module 1 of the Co-Working with Claude Code track:
   studioschema.studio/academy

→ Or have us run the whole system for you:
   studioschema.studio/software

#claudecode #aiagents #frontenddesign
```

**Hashtags:** 3 maximum. Specific over broad. Test whether they're hurting or helping after 4 weeks.

**X-platform notes:**
- **X (Twitter):** lead reply contains slide-9 + slide-10 CTA links. Pin the post.
- **IG:** captions can be longer. Slide 1 = the hook. Save the CTA links for the bio.
- **LinkedIn:** native PDF carousel. Caption can be a 200-word essay version.
- **YouTube Shorts:** the carousel becomes a 60-second video using the existing Remotion engine — same scenes, narrated. (Remotion + ElevenLabs is already wired.)

---

## 5 · Design system (carousel visual rules)

Locked, no per-post deviation:

- **Aspect:** 1080 × 1350 (4:5) for IG/X. 1200 × 1500 for LinkedIn. Both renderable from `/api/carousel/[slug]/[idx]`.
- **Theme:** rotate weekly through the three live presets — `editorial`, `mono-tech`, `brutalist-editorial`. Use the same theme across all 10 slides of a single carousel.
- **Color:** sage-green oklch system already shipped. Hue varies by content type:
  - Workflow/process → `oklch(0.78 0.18 145)` (terminal green)
  - Frameworks/principles → `oklch(0.85 0.06 155)` (sage)
  - Anti-patterns → `oklch(0.55 0.20 25 / 0.7)` (red, used sparingly)
  - Case studies → `oklch(0.86 0.05 250)` (cool blue)
- **Type discipline:**
  - Slide 1 hook: 110 px, weight 500, letter-spacing -0.025 em
  - Slide bodies: 84 px max, two-line max
  - Slide caption: 18 px uppercase 0.22 em tracking
  - Mono blocks: JetBrains Mono 26 px on dark surface
- **Motion (when exported as MP4 reels via Remotion):** 0.4 s fade between slides, micro-drift on long-text slides (12 px translateY across the slide's lifetime), no rotations, no glow, no parallax.
- **Branding:** every slide carries `Studio Schema · Academy` top-left, `NN / 10` top-right. Slide 10 carries `studioschema.studio` bottom-right.

The two upsell slides (9 and 10) get distinct visual treatments so they read as a different beat:

- **Slide 9 (Academy):** sage gradient, big serif "Inside the Academy", 3-line module rail, single CTA pill.
- **Slide 10 (Software):** dark charcoal background (matches the portal sidebar), light cream type, single CTA pill, small `<SOFTWARE.PROMISE>` value prop above the CTA.

---

## 6 · The 52-week calendar (mirrors the course)

One post per week. Each week mirrors a module in `src/content/curriculum.ts`. The narrative arc is identical to a student's path through the course — by Week 13 a follower has a working studio environment, by Week 26 they can customize anything, by Week 39 they're shipping websites, by Week 52 they have a growth engine.

The full typed catalog lives at `src/content/posts.ts`. Below is the scannable summary.

### Q1 · SETUP — Weeks 1–13 (free-tier mirror; full Track 1 of the course)

| Wk | Slug | Source module | Hook angle |
|---|---|---|---|
| 01 | `step-zero-claude-code` | M1+M4 synthesis (rendered) | counter-default |
| 02 | `get-the-sub` | setup/account | primer |
| 03 | `whats-a-terminal` | setup/terminal | primer |
| 04 | `install-ghostty` | setup/terminal | walkthrough |
| 05 | `our-ghostty-config` | setup/terminal | recipe |
| 06 | `why-zellij` | setup/multiplexer | counter-default |
| 07 | `the-alt-keybindings` | setup/multiplexer | tier-list |
| 08 | `detach-and-reattach` | setup/multiplexer | pattern-reveal |
| 09 | `claude-code-install` | setup/claude-code | walkthrough |
| 10 | `the-autonomy-ladder` | setup/claude-code | framework |
| 11 | `the-2x2-layout` | setup/layout | walkthrough |
| 12 | `yazi-as-a-pane` | setup/layout | recipe |
| 13 | `dev-dev-new-dev-done` | setup/the-three-commands | outcome-first |

### Q2 · CUSTOMIZE — Weeks 14–26 (Track 2 mirror)

| Wk | Slug | Source module | Hook angle |
|---|---|---|---|
| 14 | `customizing-ghostty` | customize/ghostty | manifesto |
| 15 | `your-zellij-layout` | customize/zellij | recipe |
| 16 | `replace-fzf` | customize/dev-loop | counter-default |
| 17 | `settings-json-layers` | customize/settings | pattern-reveal |
| 18 | `your-first-hook` | customize/hooks | walkthrough |
| 19 | `automating-taste-with-hooks` | customize/hooks | manifesto |
| 20 | `your-first-skill` | customize/skills | outcome-first |
| 21 | `slash-commands-for-your-team` | customize/slash-commands | recipe |
| 22 | `the-trusted-players-rule` | customize/mcp | framework |
| 23 | `build-your-own-mcp` | customize/mcp | outcome-first |
| 24 | `loop-and-schedule` | customize/loop-schedule | pattern-reveal |
| 25 | `claude-md-vs-memory-md` | customize/memory | decision-tree |
| 26 | `subagents-explore-vs-plan` | customize/subagents | decision-tree |

### Q3 · WEBSITES — Weeks 27–39 (Track 3 mirror)

| Wk | Slug | Source module | Hook angle |
|---|---|---|---|
| 27 | `github-vercel-supabase-spine` | websites/deploy-spine | walkthrough |
| 28 | `framework-tour` | websites/framework-tour | tier-list |
| 29 | `clerk-org-auth` | websites/auth-billing-email | recipe |
| 30 | `stripe-test-to-live` | websites/auth-billing-email | recipe |
| 31 | `tokens-not-classes` | websites/design-discipline | counter-default |
| 32 | `oklch-explained` | websites/design-discipline | primer |
| 33 | `motion-budget` | websites/design-discipline | manifesto |
| 34 | `live-build-day-1` | websites/live-build | outcome-first |
| 35 | `live-build-ship` | websites/live-build | outcome-first |
| 36 | `lighthouse-99` | websites/perf-a11y-seo | recipe |
| 37 | `mdx-pipeline` | websites/content-mdx | walkthrough |
| 38 | `cms-choice-matrix` | websites/content-mdx | decision-tree |
| 39 | `marketing-site-recipe` | websites/site-recipes | recipe |

### Q4 · APPS + GROWTH — Weeks 40–52 (Tracks 4 + 5)

| Wk | Slug | Source module | Hook angle |
|---|---|---|---|
| 40 | `swiftui-first-app` | apps/ios | walkthrough |
| 41 | `apple-docs-mcp` | apps/ios | tier-list |
| 42 | `compose-multiplatform` | apps/android | walkthrough |
| 43 | `app-distribution-flow` | apps/distribution | recipe |
| 44 | `notifications-and-background` | apps/app-ux | recipe |
| 45 | `studio-schema-seo-tour` | growth/seo-workflow | walkthrough |
| 46 | `gsc-integration` | growth/seo-workflow | recipe |
| 47 | `the-content-brief-as-contract` | growth/content-engine | manifesto |
| 48 | `human-seo-writing` | growth/content-engine | counter-default |
| 49 | `link-prospecting-workflow` | growth/distribution | recipe |
| 50 | `monthly-ops-skill` | growth/ops-reporting | walkthrough |
| 51 | `year-one-recap` | meta | meta-synthesis |
| 52 | `whats-next-year-two` | meta | meta-synthesis |

**Cadence:** 52 weekly posts. By Week 13 a follower has the studio environment. By Week 26 they can customize anything. By Week 39 they're shipping websites. By Week 52 they have a growth engine.

---

## 7 · Posting cadence

| Channel | Cadence | Format | Notes |
|---|---|---|---|
| X (Twitter) | 3× / week | Native carousel + thread | Pin best-performing weekly |
| Instagram | 2× / week | Carousel | Reuse same files |
| LinkedIn | 1× / week | Native PDF | Best post of the week, longer caption |
| YouTube Shorts | 1× / week | 60s reel | Convert top carousel via Remotion |
| Newsletter (Resend) | 1× / week | Long form | Sunday digest of the week's posts + commentary |

**Rule:** never post a carousel without scheduling its X-thread + IG + LinkedIn versions in the same hour. Same content, three formats, one click.

---

## 8 · Files to add (implementation slot)

When you sign off on this strategy, the implementation is small:

```
academy/
├── docs/
│   └── social-strategy.md            # this file
├── src/
│   └── content/
│       └── posts.ts                  # NEW — typed post slate (12 rows from §6)
├── src/
│   └── lib/
│       └── carousel/
│           ├── slide-data.ts         # extend with the 12 new slugs
│           └── upsell-cards.ts       # NEW — the slide 9 and slide 10 templates
└── src/
    └── app/
        └── (portal)/
            └── admin/
                └── posts/
                    └── page.tsx      # NEW — the post planner / scheduler UI
```

Each post in `posts.ts` is one TypeScript object:

```ts
{
  slug: "stop-prompting-start-co-working",
  week: 1,
  hook: "Stop prompting. Start co-working.",
  caption: "...",
  sourceLesson: "claude-code/foundations/welcome",
  hue: "oklch(0.85 0.06 155)",
  scheduledFor: "2026-05-04T14:00:00Z",
  channels: ["x", "ig", "linkedin"],
  slides: [
    /* 8 content slides — slides 9 and 10 come from upsell-cards.ts */
  ],
}
```

This gives `/api/carousel/[slug]/[idx]` ten real slides per post. Slide 9 and slide 10 are auto-appended from the shared upsell templates so the CTA never goes stale.

---

## 9 · Verification (how we know this is working)

Two metrics, weekly:

1. **Free signups / week** (Academy funnel)
2. **"Talk to us" form submits / week** (Software funnel)

If either drops to zero for two consecutive weeks, audit the slide-9 / slide-10 wording — the value teach is probably fine; the upsell is probably soft. Iterate the upsell, keep the teach.

Don't optimize for likes. They lie. Optimize for click-throughs to the two URLs.

---

## 10 · The TBD

To finalize, I need ONE sentence: **what does Studio Schema Software actually offer?**

Drop it here:

```
<SOFTWARE.PROMISE> = ""
```

Examples of what would work:

- "An AI agency operating system — intake, discovery, build, ship, retain. All your client work, organized."
- "The Claude-Code-native studio stack: clients, projects, deliverables, billing — already wired."
- "Hire our system, not our team. Studio Schema runs in your account, in a week."

Once that's set, every slide-10 in every carousel says the same thing in the same place. Brand consistency by construction.
