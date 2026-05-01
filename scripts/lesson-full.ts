/**
 * pnpm lesson:full <track>/<module>/<slug>
 *
 * Chains: narrate → voice → render. Run end-to-end for a single lesson.
 *
 * Required env: ANTHROPIC_API_KEY, ELEVENLABS_API_KEY
 *
 * Pass --no-captions to skip burn-in captions during render.
 *
 * Example:
 *   pnpm lesson:full claude-code/foundations/welcome
 */
import { spawn } from "node:child_process";
import path from "node:path";

function run(cmd: string, args: string[]): Promise<void> {
  return new Promise((resolve, reject) => {
    const proc = spawn(cmd, args, {
      stdio: "inherit",
      cwd: process.cwd(),
    });
    proc.on("exit", (code) => {
      if (code === 0) resolve();
      else reject(new Error(`${cmd} ${args.join(" ")} failed with exit ${code}`));
    });
    proc.on("error", reject);
  });
}

async function main() {
  const lessonArg = process.argv[2];
  const passthrough = process.argv.slice(3);
  if (!lessonArg) {
    console.error("Usage: pnpm lesson:full <track>/<module>/<slug>");
    process.exit(1);
  }

  const tsx = path.resolve(process.cwd(), "node_modules/.bin/tsx");

  const start = Date.now();

  console.log("\n━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━");
  console.log("  Step 1/3 · narrate (MDX → script.json)");
  console.log("━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━\n");
  await run(tsx, ["scripts/narrate.ts", lessonArg]);

  console.log("\n━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━");
  console.log("  Step 2/3 · voice (script → ElevenLabs MP3s)");
  console.log("━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━\n");
  await run(tsx, ["scripts/voice.ts", lessonArg]);

  console.log("\n━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━");
  console.log("  Step 3/3 · render (Remotion → MP4)");
  console.log("━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━\n");
  await run(tsx, ["scripts/render-lesson.ts", lessonArg, ...passthrough]);

  const elapsed = ((Date.now() - start) / 1000).toFixed(1);
  console.log(`\n✓ lesson:full complete in ${elapsed}s`);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
