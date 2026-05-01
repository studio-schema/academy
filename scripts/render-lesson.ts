/**
 * pnpm render-lesson <track>/<module>/<slug>
 *
 * Reads <slug>.script.json + public/audio/<slug>/manifest.json,
 * renders the LessonVideo composition to public/exports/lessons/<slug>.mp4
 * (1920×1080 H.264, ~3–5 min target).
 *
 * Pass --no-captions to skip burn-in captions.
 *
 * Example:
 *   pnpm render-lesson claude-code/foundations/welcome
 *   pnpm render-lesson claude-code/foundations/welcome --no-captions
 */
import "dotenv/config";
import path from "node:path";
import fs from "node:fs/promises";
import { bundle } from "@remotion/bundler";
import { renderMedia, selectComposition } from "@remotion/renderer";
import type {
  LessonScript,
  AudioManifest,
} from "../src/lib/narration/types";

const FPS = 30;

async function main() {
  const args = process.argv.slice(2);
  const lessonArg = args.find((a) => !a.startsWith("--"));
  const showCaptions = !args.includes("--no-captions");

  if (!lessonArg) {
    console.error("Usage: pnpm render-lesson <track>/<module>/<slug>");
    process.exit(1);
  }

  const [trackSlug, moduleSlug, lessonSlug] = lessonArg.split("/");
  if (!trackSlug || !moduleSlug || !lessonSlug) {
    console.error("Path must be <track>/<module>/<slug>");
    process.exit(1);
  }

  const scriptPath = path.resolve(
    process.cwd(),
    `src/content/courses/${trackSlug}/${moduleSlug}/${lessonSlug}.script.json`
  );
  const audioDir = path.resolve(process.cwd(), `public/audio/${lessonSlug}`);
  const manifestPath = path.join(audioDir, "manifest.json");
  const outDir = path.resolve(process.cwd(), "public/exports/lessons");
  const outPath = path.join(outDir, `${lessonSlug}.mp4`);

  const script: LessonScript = JSON.parse(await fs.readFile(scriptPath, "utf8"));

  let manifest: AudioManifest | null = null;
  try {
    manifest = JSON.parse(await fs.readFile(manifestPath, "utf8"));
  } catch {
    console.warn(
      `⚠ no audio manifest at ${manifestPath} — rendering with placeholder durations from script hints (silent video)`
    );
  }

  await fs.mkdir(outDir, { recursive: true });

  const totalSec = script.scenes.reduce((sum, s, i) => {
    const seg = manifest?.segments[i];
    return sum + (seg?.durationSec ?? s.durationHint);
  }, 0);
  const durationInFrames = Math.max(FPS, Math.round(totalSec * FPS));

  console.log(
    `▸ rendering ${lessonArg} · ${script.scenes.length} scenes · ${totalSec.toFixed(
      1
    )}s · ${durationInFrames} frames @ ${FPS}fps`
  );

  console.log(`▸ bundling Remotion entrypoint…`);
  const bundleLocation = await bundle({
    entryPoint: path.resolve(process.cwd(), "remotion/index.ts"),
    webpackOverride: (cfg) => cfg,
    publicDir: path.resolve(process.cwd(), "public"),
  });

  const composition = await selectComposition({
    serveUrl: bundleLocation,
    id: "lesson-preview", // we override props for any lesson
    inputProps: {
      script,
      audio: manifest,
      audioSlug: lessonSlug,
      showCaptions,
    },
  });

  await renderMedia({
    composition: {
      ...composition,
      durationInFrames,
      // 16:9 horizontal lesson video
      width: 1920,
      height: 1080,
    },
    serveUrl: bundleLocation,
    codec: "h264",
    outputLocation: outPath,
    inputProps: {
      script,
      audio: manifest,
      audioSlug: lessonSlug,
      showCaptions,
    },
    onProgress: ({ progress }) => {
      const pct = Math.round(progress * 100);
      process.stdout.write(`\r  rendering: ${pct}%   `);
    },
  });

  console.log(`\n✓ wrote ${outPath}`);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
