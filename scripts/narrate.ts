/**
 * pnpm narrate <track>/<module>/<slug>
 *
 * Reads the MDX lesson at src/content/courses/<track>/<module>/<slug>.mdx,
 * sends it through the narration prompt against Claude (claude-opus-4-7),
 * and writes <slug>.script.json next to the MDX.
 *
 * Required env: ANTHROPIC_API_KEY
 *
 * Example:
 *   pnpm narrate claude-code/foundations/welcome
 */
import "dotenv/config";
import path from "node:path";
import fs from "node:fs/promises";
import Anthropic from "@anthropic-ai/sdk";
import { narrationPrompt } from "../src/lib/narration/prompt";
import type { LessonScript } from "../src/lib/narration/types";
import { applyPhonemes } from "../src/lib/narration/pronunciation";
import { curriculum } from "../src/content/curriculum";

const MODEL = "claude-opus-4-7";

async function main() {
  const arg = process.argv[2];
  if (!arg) {
    console.error("Usage: pnpm narrate <track>/<module>/<slug>");
    process.exit(1);
  }
  const [trackSlug, moduleSlug, lessonSlug] = arg.split("/");
  if (!trackSlug || !moduleSlug || !lessonSlug) {
    console.error("Path must be <track>/<module>/<slug>, e.g. claude-code/foundations/welcome");
    process.exit(1);
  }

  if (!process.env.ANTHROPIC_API_KEY) {
    console.error(
      "Missing ANTHROPIC_API_KEY. Add to .env.local. Get one at https://console.anthropic.com/."
    );
    process.exit(1);
  }

  // Resolve curriculum metadata
  const track = curriculum.find((t) => t.slug === trackSlug);
  const mod = track?.modules.find((m) => m.slug === moduleSlug);
  const lesson = mod?.lessons.find((l) => l.slug === lessonSlug);
  if (!track || !mod || !lesson) {
    console.error(`Lesson not found in curriculum: ${arg}`);
    process.exit(1);
  }

  // Read the MDX
  const mdxPath = path.resolve(
    process.cwd(),
    `src/content/courses/${trackSlug}/${moduleSlug}/${lessonSlug}.mdx`
  );
  let mdx: string;
  try {
    mdx = await fs.readFile(mdxPath, "utf8");
  } catch {
    console.error(`MDX file not found: ${mdxPath}`);
    console.error(`Author the lesson MDX first, then run narrate again.`);
    process.exit(1);
  }

  console.log(`▸ narrating ${arg} via ${MODEL}…`);

  const { system, user } = narrationPrompt({
    trackTitle: track.title,
    moduleTitle: mod.title,
    lessonTitle: lesson.title,
    path: arg,
    mdx,
  });

  const client = new Anthropic();
  const start = Date.now();
  const res = await client.messages.create({
    model: MODEL,
    max_tokens: 8192,
    system,
    messages: [{ role: "user", content: user }],
  });

  const elapsed = ((Date.now() - start) / 1000).toFixed(1);
  console.log(
    `  → ${res.usage.input_tokens} in / ${res.usage.output_tokens} out tokens in ${elapsed}s`
  );

  const textBlock = res.content.find((b) => b.type === "text");
  if (!textBlock || textBlock.type !== "text") {
    throw new Error("No text content in response");
  }

  // Strip any accidental markdown fences (the prompt forbids them but be tolerant)
  const cleaned = textBlock.text.trim().replace(/^```(?:json)?\s*|\s*```$/g, "");

  let parsed: LessonScript;
  try {
    parsed = JSON.parse(cleaned);
  } catch (err) {
    console.error("Failed to parse model output as JSON. Raw output:");
    console.error(cleaned.slice(0, 1000));
    throw err;
  }

  // Defensive: re-apply phoneme tags in case the model missed any
  parsed.scenes = parsed.scenes.map((s) => ({
    ...s,
    ssml: ensureSpeakWrap(applyPhonemesIfMissing(s.ssml)),
  }));

  // Stamp generator + timestamp from our side, not the model's
  parsed.generatedAt = new Date().toISOString();
  parsed.generator = MODEL;

  // Write the script.json next to the MDX
  const outPath = path.join(path.dirname(mdxPath), `${lessonSlug}.script.json`);
  await fs.writeFile(outPath, JSON.stringify(parsed, null, 2));

  const totalSpokenWords = parsed.scenes.reduce(
    (sum, s) => sum + s.text.split(/\s+/).filter(Boolean).length,
    0
  );
  console.log(`✓ wrote ${outPath}`);
  console.log(
    `  ${parsed.scenes.length} scenes · ${parsed.totalDurationHint}s total hint · ${totalSpokenWords} spoken words`
  );
}

/** Apply phoneme tags to plain text inside a <speak>…</speak> if none are present. */
function applyPhonemesIfMissing(ssml: string): string {
  if (ssml.includes("<phoneme")) return ssml;
  // Wrap inner content
  const m = ssml.match(/^<speak>([\s\S]*)<\/speak>$/);
  if (!m) return applyPhonemes(ssml);
  return `<speak>${applyPhonemes(m[1])}</speak>`;
}

function ensureSpeakWrap(ssml: string): string {
  if (/^<speak>[\s\S]*<\/speak>$/.test(ssml.trim())) return ssml.trim();
  return `<speak>${ssml.trim()}</speak>`;
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
