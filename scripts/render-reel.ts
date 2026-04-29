/**
 * pnpm render <slug>
 * → renders remotion/CarouselReel for the given carousel slug to public/exports/<slug>.mp4
 *
 * Example:
 *   pnpm render dev-new-dev-done
 */
import path from "node:path";
import fs from "node:fs/promises";
import { bundle } from "@remotion/bundler";
import {
  selectComposition,
  renderMedia,
} from "@remotion/renderer";
import { listCarousels } from "../src/lib/carousel/slide-data";

async function main() {
  const slug = process.argv[2];
  if (!slug) {
    const choices = listCarousels()
      .map((c) => `  • ${c.slug}`)
      .join("\n");
    console.error(`Usage: pnpm render <slug>\n\nAvailable:\n${choices}`);
    process.exit(1);
  }

  const carousel = listCarousels().find((c) => c.slug === slug);
  if (!carousel) {
    console.error(`No carousel for slug "${slug}".`);
    process.exit(1);
  }

  const compositionId = `reel-${slug}`;
  const outRoot = path.resolve(process.cwd(), "public/exports");
  await fs.mkdir(outRoot, { recursive: true });
  const outPath = path.join(outRoot, `${slug}.mp4`);

  console.log(`▸ bundling Remotion entrypoint…`);
  const bundleLocation = await bundle({
    entryPoint: path.resolve(process.cwd(), "remotion/index.ts"),
    webpackOverride: (cfg) => cfg,
  });

  console.log(`▸ selecting composition ${compositionId}…`);
  const composition = await selectComposition({
    serveUrl: bundleLocation,
    id: compositionId,
    inputProps: { slug },
  });

  console.log(
    `▸ rendering MP4 (${composition.width}×${composition.height}, ${composition.durationInFrames} frames @ ${composition.fps}fps)…`
  );

  await renderMedia({
    composition,
    serveUrl: bundleLocation,
    codec: "h264",
    outputLocation: outPath,
    inputProps: { slug },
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
