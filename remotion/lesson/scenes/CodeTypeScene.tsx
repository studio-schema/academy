import {
  AbsoluteFill,
  Audio,
  interpolate,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import type { CodeTypeScene as CodeTypeSceneT } from "../../../src/lib/narration/types";
import { Captions } from "../primitives/Captions";

interface Props {
  scene: CodeTypeSceneT;
  audioSrc?: string | null;
  showCaptions?: boolean;
}

export const CodeTypeScene: React.FC<Props> = ({
  scene,
  audioSrc,
  showCaptions = true,
}) => {
  const frame = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();

  const code = scene.meta.code;
  // Type the code in across the first ~70% of the scene, hold for the rest.
  const typingFrames = durationInFrames * 0.7;
  const charsToShow = Math.floor(
    interpolate(frame, [0, typingFrames], [0, code.length], {
      extrapolateRight: "clamp",
    })
  );
  const visible = code.slice(0, charsToShow);

  // Caret blink
  const caretVisible = Math.floor(frame / (fps * 0.45)) % 2 === 0;

  const fadeIn = Math.min(1, frame / (fps * 0.3));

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

      {scene.meta.caption && (
        <div
          style={{
            display: "flex",
            fontSize: 22,
            letterSpacing: "0.22em",
            textTransform: "uppercase",
            color: "rgba(40, 50, 50, 0.55)",
            marginBottom: 28,
            opacity: fadeIn,
          }}
        >
          {scene.meta.caption}
        </div>
      )}

      <div
        style={{
          display: "flex",
          flexDirection: "column",
          background: "oklch(0.18 0.01 155)",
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
            gap: 8,
            marginBottom: 24,
          }}
        >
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
          <span
            style={{
              display: "flex",
              marginLeft: 16,
              fontSize: 16,
              fontFamily: "monospace",
              color: "rgba(245, 245, 240, 0.4)",
            }}
          >
            {scene.meta.language}
          </span>
        </div>
        <pre
          style={{
            display: "flex",
            margin: 0,
            fontSize: 26,
            lineHeight: 1.5,
            fontFamily: "JetBrains Mono, monospace",
            color: "rgba(245, 245, 240, 0.95)",
            whiteSpace: "pre-wrap",
            wordBreak: "break-all",
          }}
        >
          <code style={{ display: "flex", whiteSpace: "pre-wrap" }}>
            {visible}
            <span
              style={{
                display: "inline-block",
                width: 12,
                height: 28,
                background: caretVisible ? "oklch(0.78 0.18 145)" : "transparent",
                marginLeft: 2,
                verticalAlign: "middle",
              }}
            />
          </code>
        </pre>
      </div>

      {showCaptions && <Captions text={scene.text} />}
    </AbsoluteFill>
  );
};
