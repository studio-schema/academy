import {
  AbsoluteFill,
  Audio,
  interpolate,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import type { TerminalScene as TerminalSceneT } from "../../../src/lib/narration/types";
import { Captions } from "../primitives/Captions";

interface Props {
  scene: TerminalSceneT;
  audioSrc?: string | null;
  showCaptions?: boolean;
}

export const TerminalScene: React.FC<Props> = ({
  scene,
  audioSrc,
  showCaptions = true,
}) => {
  const frame = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();

  const fadeIn = Math.min(1, frame / (fps * 0.3));
  // Reveal lines progressively — input lines instantly, output lines streamed.
  const revealFrames = durationInFrames * 0.85;
  const totalLines = scene.meta.lines.length;
  const linesToShow = Math.min(
    totalLines,
    Math.floor(interpolate(frame, [0, revealFrames], [0, totalLines + 0.2]))
  );

  const visibleLines = scene.meta.lines.slice(0, linesToShow);

  return (
    <AbsoluteFill
      style={{
        background: "oklch(0.96 0.01 155)",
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
          flexDirection: "column",
          background: "oklch(0.15 0.01 155)",
          borderRadius: 18,
          padding: 36,
          maxWidth: 1500,
          opacity: fadeIn,
          boxShadow: "0 30px 80px rgba(0,0,0,0.18)",
        }}
      >
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            marginBottom: 24,
            paddingBottom: 16,
            borderBottom: "1px solid rgba(245, 245, 240, 0.1)",
          }}
        >
          <div style={{ display: "flex", gap: 8 }}>
            {["#ff5f56", "#ffbd2e", "#27c93f"].map((c) => (
              <span
                key={c}
                style={{
                  display: "block",
                  width: 12,
                  height: 12,
                  borderRadius: "50%",
                  background: c,
                }}
              />
            ))}
          </div>
          <span
            style={{
              display: "flex",
              fontSize: 16,
              fontFamily: "monospace",
              color: "rgba(245, 245, 240, 0.4)",
              letterSpacing: "0.18em",
              textTransform: "uppercase",
            }}
          >
            {scene.meta.title ?? "terminal"}
          </span>
        </div>
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: 6,
            fontFamily: "JetBrains Mono, monospace",
            fontSize: 26,
            lineHeight: 1.5,
          }}
        >
          {visibleLines.map((line, i) => {
            const isInput = line.startsWith("$ ");
            return (
              <div
                key={i}
                style={{
                  display: "flex",
                  color: isInput
                    ? "oklch(0.78 0.18 145)"
                    : "rgba(245, 245, 240, 0.85)",
                }}
              >
                {line}
              </div>
            );
          })}
        </div>
      </div>

      {showCaptions && <Captions text={scene.text} />}
    </AbsoluteFill>
  );
};
