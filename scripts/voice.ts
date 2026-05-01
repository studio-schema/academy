/**
 * pnpm voice <track>/<module>/<slug>
 *
 * Reads <slug>.script.json next to the MDX, generates one MP3 per scene via
 * ElevenLabs TTS, writes them to public/audio/<slug>/scene-NN.mp3, and
 * writes a manifest.json with measured durations (via ffprobe).
 *
 * Required env: ELEVENLABS_API_KEY
 * Optional env: ELEVENLABS_VOICE_ID (defaults to Abigail)
 *
 * Example:
 *   pnpm voice claude-code/foundations/welcome
 */
import "dotenv/config";
import path from "node:path";
import fs from "node:fs/promises";
import { execFile } from "node:child_process";
import { promisify } from "node:util";
import type { LessonScript, AudioManifest } from "../src/lib/narration/types";

const execFileAsync = promisify(execFile);

const ELEVENLABS_API = "https://api.elevenlabs.io/v1/text-to-speech";
// Abigail (eLearning female) — default voice ID per ElevenLabs voice library.
// Override via ELEVENLABS_VOICE_ID env if you want a different voice.
const ABIGAIL_VOICE_ID = "FGY2WhTYpPnrIDTdsKH5";
const MODEL_ID = "eleven_multilingual_v2";

async function main() {
  const arg = process.argv[2];
  if (!arg) {
    console.error("Usage: pnpm voice <track>/<module>/<slug>");
    process.exit(1);
  }
  const [trackSlug, moduleSlug, lessonSlug] = arg.split("/");
  if (!trackSlug || !moduleSlug || !lessonSlug) {
    console.error("Path must be <track>/<module>/<slug>");
    process.exit(1);
  }

  const apiKey = process.env.ELEVENLABS_API_KEY;
  if (!apiKey) {
    console.error("Missing ELEVENLABS_API_KEY. Add to .env.local.");
    process.exit(1);
  }
  const voiceId = process.env.ELEVENLABS_VOICE_ID || ABIGAIL_VOICE_ID;

  const scriptPath = path.resolve(
    process.cwd(),
    `src/content/courses/${trackSlug}/${moduleSlug}/${lessonSlug}.script.json`
  );
  let script: LessonScript;
  try {
    script = JSON.parse(await fs.readFile(scriptPath, "utf8"));
  } catch {
    console.error(`Script not found: ${scriptPath}`);
    console.error(`Run \`pnpm narrate ${arg}\` first.`);
    process.exit(1);
  }

  const outDir = path.resolve(process.cwd(), `public/audio/${lessonSlug}`);
  await fs.mkdir(outDir, { recursive: true });

  console.log(`▸ voicing ${arg} (${script.scenes.length} scenes) via voice ${voiceId}…`);

  const segments: AudioManifest["segments"] = [];

  for (let i = 0; i < script.scenes.length; i++) {
    const scene = script.scenes[i];
    const idxPad = String(i).padStart(2, "0");
    const filename = `scene-${idxPad}.mp3`;
    const filePath = path.join(outDir, filename);

    process.stdout.write(`  [${idxPad}] ${scene.kind.padEnd(11)} `);

    const res = await fetch(`${ELEVENLABS_API}/${voiceId}`, {
      method: "POST",
      headers: {
        "xi-api-key": apiKey,
        "Content-Type": "application/json",
        accept: "audio/mpeg",
      },
      body: JSON.stringify({
        text: scene.ssml,
        model_id: MODEL_ID,
        voice_settings: {
          stability: 0.45,
          similarity_boost: 0.85,
          style: 0.15,
          use_speaker_boost: true,
        },
        output_format: "mp3_44100_128",
      }),
    });

    if (!res.ok) {
      const text = await res.text();
      console.error(`\n  ElevenLabs error ${res.status}: ${text.slice(0, 300)}`);
      process.exit(1);
    }

    const buf = Buffer.from(await res.arrayBuffer());
    await fs.writeFile(filePath, buf);

    const duration = await probeDuration(filePath);
    segments.push({
      index: i,
      file: `scene-${idxPad}.mp3`,
      durationSec: duration,
      bytes: buf.byteLength,
    });

    process.stdout.write(`${duration.toFixed(2)}s · ${(buf.byteLength / 1024).toFixed(0)}KB\n`);
  }

  const manifest: AudioManifest = {
    scriptPath: path.relative(process.cwd(), scriptPath),
    voiceId,
    generatedAt: new Date().toISOString(),
    segments,
  };
  await fs.writeFile(
    path.join(outDir, "manifest.json"),
    JSON.stringify(manifest, null, 2)
  );

  const total = segments.reduce((s, x) => s + x.durationSec, 0);
  console.log(`✓ wrote ${segments.length} segments to ${outDir}`);
  console.log(`  total: ${total.toFixed(1)}s (${(total / 60).toFixed(1)} min)`);
}

async function probeDuration(filePath: string): Promise<number> {
  const { stdout } = await execFileAsync("ffprobe", [
    "-v",
    "error",
    "-show_entries",
    "format=duration",
    "-of",
    "default=noprint_wrappers=1:nokey=1",
    filePath,
  ]);
  return Number.parseFloat(stdout.trim());
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
