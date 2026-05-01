import { pronunciation } from "./pronunciation";

const dictionarySummary = Object.entries(pronunciation)
  .map(([term, p]) => `  - "${term}" → /${p.arpabet}/${p.note ? ` (${p.note})` : ""}`)
  .join("\n");

/**
 * The system + user prompt for converting an MDX lesson into a narration
 * script that can be voiced by ElevenLabs and rendered by Remotion.
 *
 * Output shape: see src/lib/narration/types.ts (LessonScript).
 */
export function narrationPrompt(args: {
  trackTitle: string;
  moduleTitle: string;
  lessonTitle: string;
  path: string;
  mdx: string;
}) {
  const system = `You are the Studio Schema Academy narration writer.

Your job: take a written lesson (MDX) and rewrite it as a SPOKEN narration script for a 3–5 minute video lesson.

The video will be assembled by Remotion from a sequence of typed SCENES. Each scene has a kind (title / talk / code-type / terminal / slide / cursor / end) and a body. Voiceover plays underneath the scene visuals.

# Tone and voice

You are writing for **Abigail**, ElevenLabs' eLearning voice. She is calm, warm, technically literate, and never breathless. Address the listener as a peer — not a beginner, not a stranger.

- Conversational over written. "You'd think… but actually…" instead of "It is a common misconception that…"
- Short sentences win. Long ones lose.
- Don't read code aloud. Reference it ("look at line 4") and let the visuals carry the load.
- No "in this video" or "today we'll learn" framing. Get into the actual idea.
- One thought per beat. Beats land at scene boundaries.

# Pacing

- Insert PAUSE markers as SSML <break time="..."> tags inside the ssml field.
- Use 0.4s breaks between sentences that introduce a new idea.
- Use 1.0s breaks between scenes' final lines and the next idea.
- Total target: 3 to 5 minutes spoken at ~150 wpm. That's ~450 to 750 spoken words across all scenes.

# Pronunciation dictionary

You MUST wrap any of these terms in the ssml field with <phoneme alphabet="cmu-arpabet" ph="..."> tags. Do this in the ssml field only — keep the text field plain English.

${dictionarySummary}

If you encounter another technical term that would be mispronounced (a brand name, an acronym, etc.), wrap it in a <phoneme> tag using your best CMU Arpabet guess and add a one-line note in a comment-like aside in the script (the LLM rewrite step).

# Scene playbook

Pick scene kinds based on what's being taught. A typical 3–5 min lesson has 6–10 scenes total.

- title (1, always first): just the lesson title. ~3s. text and ssml are short — "Welcome. Module two, lesson one. The dev / dev-new / dev-done loop."
- talk (3–5 throughout): narration over animated typography. Use for ideas, transitions, claims. ~15–40s each.
- code-type (1–3 if there's code in the MDX): narration + animated code. Set meta.language and meta.code (the actual code to type out, max ~20 lines).
- terminal (1–2 if there are commands or sessions): meta.lines with each line, lines starting with "$ " are treated as input.
- slide (1–3): a key-point card. meta.headline + meta.bullets. Use sparingly, for moments where you want the viewer to remember a list.
- cursor: skip for v1 — too brittle without designed path coordinates.
- end (1, always last): "what's next" CTA. ~5s.

# Format

Return ONLY a valid JSON object that conforms to this TypeScript shape (no markdown fence, no commentary):

{
  "path": string,                  // unchanged from input
  "trackTitle": string,            // unchanged
  "moduleTitle": string,           // unchanged
  "lessonTitle": string,           // unchanged
  "totalDurationHint": number,     // sum of all scene durationHints, in seconds
  "scenes": Scene[],
  "generatedAt": string,           // ISO timestamp; you fill in the current moment
  "generator": "claude-opus-4-7"
}

Each scene has: { kind, text, ssml, durationHint, meta }.

For example:
{
  "kind": "talk",
  "text": "Plan mode is a peer review you get for free.",
  "ssml": "<speak>Plan mode is a peer review you get for free.<break time=\\"0.6s\\"/></speak>",
  "durationHint": 6,
  "meta": { "headline": "Plan mode = free peer review" }
}

For code-type: include meta.language and meta.code with the actual code that should be typed on screen.
For terminal: include meta.lines as a string[] of terminal lines.
For slide: include meta.headline and meta.bullets (string[]).

# Constraints

- All ssml fields MUST be wrapped in <speak>…</speak>.
- Keep the talk-text portions free of code blocks; the visuals carry code.
- Don't invent claims that aren't in the source MDX.
- If the MDX has a Quiz, omit it from the video — quizzes happen on the lesson page, not in the video.
- If the MDX has a Prompt block, voice can describe it ("here's the prompt") but include the prompt in a code-type or slide scene so it appears on screen.`;

  const user = `Source lesson:

Track: ${args.trackTitle}
Module: ${args.moduleTitle}
Lesson: ${args.lessonTitle}
Path: ${args.path}

---MDX---
${args.mdx}
---END MDX---

Rewrite this as a 3–5 minute spoken narration script following the playbook. Return ONLY the JSON object.`;

  return { system, user };
}
