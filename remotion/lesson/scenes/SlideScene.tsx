import {
  AbsoluteFill,
  Audio,
  interpolate,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import type { SlideScene as SlideSceneT } from "../../../src/lib/narration/types";
import { Captions } from "../primitives/Captions";

interface Props {
  scene: SlideSceneT;
  audioSrc?: string | null;
  showCaptions?: boolean;
}

export const SlideScene: React.FC<Props> = ({
  scene,
  audioSrc,
  showCaptions = true,
}) => {
  const frame = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();

  const hue = scene.meta.hue ?? "oklch(0.85 0.06 155)";
  const fadeIn = Math.min(1, frame / (fps * 0.3));

  const bullets = scene.meta.bullets ?? [];
  const perBulletDelay = (durationInFrames * 0.4) / Math.max(1, bullets.length);

  return (
    <AbsoluteFill
      style={{
        background: `linear-gradient(160deg, ${hue} 0%, oklch(0.96 0.01 155) 65%)`,
        padding: 96,
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
      }}
    >
      {audioSrc && <Audio src={audioSrc} />}

      <div
        style={{
          display: "flex",
          fontSize: 96,
          lineHeight: 1.0,
          letterSpacing: "-0.025em",
          fontWeight: 500,
          color: "oklch(0.22 0.02 155)",
          maxWidth: 1400,
          marginBottom: 56,
          opacity: fadeIn,
        }}
      >
        {scene.meta.headline}
      </div>

      <div
        style={{
          display: "flex",
          flexDirection: "column",
          gap: 18,
        }}
      >
        {bullets.map((b, i) => {
          const start = fps * 0.3 + i * perBulletDelay;
          const bulletFade = Math.max(
            0,
            Math.min(1, (frame - start) / (fps * 0.35))
          );
          const rise = interpolate(bulletFade, [0, 1], [16, 0]);
          return (
            <div
              key={i}
              style={{
                display: "flex",
                alignItems: "baseline",
                gap: 18,
                fontSize: 38,
                lineHeight: 1.4,
                color: "rgba(40, 50, 50, 0.85)",
                opacity: bulletFade,
                transform: `translateY(${rise}px)`,
              }}
            >
              <span
                style={{
                  display: "flex",
                  fontFamily: "monospace",
                  fontSize: 22,
                  color: "oklch(0.55 0.08 155)",
                  marginTop: 8,
                }}
              >
                {String(i + 1).padStart(2, "0")}
              </span>
              <span style={{ display: "flex", maxWidth: 1300 }}>{b}</span>
            </div>
          );
        })}
      </div>

      {showCaptions && <Captions text={scene.text} />}
    </AbsoluteFill>
  );
};
