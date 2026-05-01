import type { LessonScript } from "../../src/lib/narration/types";

/**
 * A self-contained mock script used for previewing the LessonVideo composition
 * in Remotion Studio without paying for any API calls.
 *
 * Pulls realistic content from the foundations/welcome MDX so what you see in
 * Studio is roughly what the real lesson will look like once narration runs.
 */
export const mockScript: LessonScript = {
  path: "claude-code/foundations/welcome",
  trackTitle: "Co-Working with Claude Code",
  moduleTitle: "Foundations",
  lessonTitle: "Welcome — what this course will teach you",
  totalDurationHint: 195,
  generatedAt: new Date().toISOString(),
  generator: "mock",
  scenes: [
    {
      kind: "title",
      text: "Welcome.",
      ssml: "<speak>Welcome.</speak>",
      durationHint: 4,
      meta: {
        track: "Co-Working with Claude Code",
        moduleTitle: "Module 1 · Foundations",
        lessonTitle: "Welcome — what this course will teach you",
      },
    },
    {
      kind: "talk",
      text: "This course is not a list of prompts. It teaches you a system — a working relationship between you and Claude Code that turns AI from a smart text box into a teammate.",
      ssml:
        "<speak>This course is not a list of prompts.<break time=\"0.4s\"/> It teaches you a system — a working relationship between you and Claude Code that turns AI from a smart text box into a teammate.</speak>",
      durationHint: 14,
      meta: { headline: "Beyond prompts" },
    },
    {
      kind: "slide",
      text: "The system has four layers: dialogue, tools, memory, and rituals. Every module fits inside one of these four.",
      ssml:
        "<speak>The system has four layers.<break time=\"0.5s\"/> Dialogue. Tools. Memory. And rituals. Every module fits inside one of these four.</speak>",
      durationHint: 14,
      meta: {
        headline: "Four layers",
        bullets: ["Dialogue", "Tools", "Memory", "Rituals"],
        hue: "oklch(0.85 0.06 155)",
      },
    },
    {
      kind: "code-type",
      text: "Here's the prompt I open every non-trivial Claude session with. Copy it, change one word, and the rest of this course will land harder.",
      ssml:
        "<speak>Here is the prompt I open every non-trivial Claude session with.<break time=\"0.5s\"/> Copy it, change one word, and the rest of this course will land harder.</speak>",
      durationHint: 18,
      meta: {
        language: "bash",
        caption: "Plan-mode kickoff",
        code: `I'm going to {goal}. Enter Plan mode.

Phase 1 — launch up to 3 Explore agents in parallel.
Phase 2 — a Plan agent designs the approach.
Phase 3 — AskUserQuestion for ambiguity.
Phase 4 — write the plan file.
Phase 5 — ExitPlanMode and wait.`,
      },
    },
    {
      kind: "terminal",
      text: "And here's what a 90-second session looks like end to end.",
      ssml:
        "<speak>And here is what a ninety-second session looks like end to end.</speak>",
      durationHint: 14,
      meta: {
        title: "the rhythm",
        lines: [
          "$ dev",
          "  → pick a project, launch Claude",
          "$ /loop 5m  /commit-push-pr",
          "  → auto-commit small wins",
          "$ Plan-mode prompt above",
          "  Claude reads, plans, asks one question.",
          "$ Approve plan",
          "  Claude executes, runs tests.",
          "$ /review",
          "  → second-mind pass",
          "$ /commit-push-pr",
          "  → ship",
        ],
      },
    },
    {
      kind: "talk",
      text: "Three tracks. Twenty-six modules. The first lesson of every track is free, so you can sample any direction before committing.",
      ssml:
        "<speak>Three tracks.<break time=\"0.3s\"/> Twenty-six modules.<break time=\"0.3s\"/> The first lesson of every track is free, so you can sample any direction before committing.</speak>",
      durationHint: 12,
      meta: { headline: "How this course is structured" },
    },
    {
      kind: "end",
      text: "Module two builds your setup: Ghostty, Zellij, worktrees, and the dev / dev-new / dev-done loop. See you there.",
      ssml:
        "<speak>Module two builds your setup.<break time=\"0.4s\"/> Ghostty, Zellij, worktrees, and the dev slash dev-new slash dev-done loop.<break time=\"0.5s\"/> See you there.</speak>",
      durationHint: 11,
      meta: {
        nextLessonTitle: "Setup — the dev / dev-new / dev-done loop",
        cta: "Module 2 · Setup",
      },
    },
  ],
};
