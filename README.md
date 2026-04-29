# Studio Schema Academy

Custom-built online school: marketing site, gated student portal, admin, creator marketplace, and a Series engine that exports carousels as PNG, MP4, and (later) Lottie. Mirrors the studioschema stack so it can lift into `studioschema/apps/academy` when ready.

## Stack

Next.js 16 · React 19 · TypeScript · Tailwind v4 · Clerk · Supabase + Drizzle · Motion 12 · Lenis · Satori · Remotion · MDX · Vercel.

## Quick start

```bash
pnpm install
cp .env.example .env.local            # add real keys when ready
pnpm dev                              # http://localhost:3000
```

## Scripts

| Command | What it does |
|---|---|
| `pnpm dev` | Start dev server (Turbopack) |
| `pnpm build` | Production build |
| `pnpm typecheck` | `tsc --noEmit` |
| `pnpm test:e2e` | Run Playwright smoke (live dev server must be running) |
| `pnpm render <slug>` | Render a carousel as 1080×1920 MP4 → `public/exports/<slug>.mp4` |
| `pnpm remotion:studio` | Open Remotion Studio for live composition editing |
| `pnpm youtube-import <id-or-handle>` | Seed creator videos via YouTube Data API → `src/content/youtube-seed.json` |
| `pnpm db:generate` | Drizzle: generate SQL migration from schema |
| `pnpm db:push` | Drizzle: push schema directly to Supabase |

## Key files

- `src/lib/db/schema.ts` — Drizzle schema (users, courses, modules, lessons, progress, notes, creators, carousels, etc.)
- `src/content/curriculum.ts` — three tracks, 26 modules, ~140 lessons
- `src/content/creators.ts` — 30 hand-picked educators
- `src/content/series.ts` — 12 carousel/series items
- `src/content/courses/<track>/<module>/<lesson>.mdx` — real lesson MDX
- `src/components/lesson/mdx/` — `<Prompt>`, `<TerminalDemo>`, `<Callout>`, `<Steps>`, `<HookExample>`, `<MCPDiagram>`, `<Quiz>`
- `src/lib/theme/presets.ts` — three switchable typography themes (Editorial / Mono-Tech / Brutalist-Editorial)
- `src/lib/carousel/slide-data.ts` — slide content for `/api/carousel` and Remotion reels
- `remotion/` — Remotion compositions for MP4 export
- `tests/smoke.spec.ts` — 8-test Playwright smoke

## Environment

Add to `.env.local`:

- `NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY`, `CLERK_SECRET_KEY` — auth (clerk.com)
- `NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_ANON_KEY`, `SUPABASE_SERVICE_ROLE_KEY`, `DATABASE_URL` — Supabase
- `STRIPE_SECRET_KEY`, `NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY` — when v2 billing comes online
- `YOUTUBE_API_KEY` — for `pnpm youtube-import`
- `RESEND_API_KEY` — when drip emails come online

Without keys, marketing + portal still render; auth pages show a friendly "configure Clerk" placeholder.

## Routes

**Marketing (smooth-scrolled):** `/`, `/curriculum`, `/pricing`, `/manifesto`, `/series`, `/series/[slug]`, `/marketplace`

**Auth:** `/login`, `/signup`

**Portal (Clerk-gated when keys present):** `/dashboard`, `/learn/[course]`, `/learn/[course]/[module]/[lesson]`, `/library`, `/notes`, `/certificates`, `/settings`, `/admin/carousels`

**API:** `/api/og/[slug]` (1200×630 social cards), `/api/carousel/[slug]/[idx]` (1080×1350 carousel slides)

## Lift into studioschema

Because the repo is a single Next app with no foreign dependencies, the lift is mechanical:

1. `cp -r academy studioschema/platform/apps/academy`
2. Replace local Tailwind/auth/db with `@studio-schema/{config,auth,database}` package imports
3. Add `apps/academy` to `pnpm-workspace.yaml`
4. Update Vercel project to point at the new path

## Plan file

The full plan that produced this build is at `~/.claude/plans/i-need-you-to-cheerful-crayon.md`.
