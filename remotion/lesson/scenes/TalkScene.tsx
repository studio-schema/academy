import {
  AbsoluteFill,
  Audio,
  interpolate,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import type { TalkScene as TalkSceneT } from "../../../src/lib/narration/types";
import { Captions } from "../primitives/Captions";

interface Props {
  scene: TalkSceneT;
  audioSrc?: string | null;
  showCaptions?: boolean;
}

export const TalkScene: React.FC<Props> = ({ scene, audioSrc, showCaptions = true }) => {
  const frame = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();

  const opacity = Math.min(
    1,
    Math.min(frame, durationInFrames - frame) / (fps * 0.35)
  );
  const drift = interpolate(frame, [0, durationInFrames], [-12, 12]);

  return (
    <AbsoluteFill
      style={{
        background: "oklch(0.96 0.01 155)",
        padding: 96,
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        alignItems: "flex-start",
      }}
    >
      {audioSrc && <Audio src={audioSrc} />}

      {scene.meta.headline && (
        <div
          style={{
            display: "flex",
            fontSize: 22,
            letterSpacing: "0.22em",
            textTransform: "uppercase",
            color: "rgba(40, 50, 50, 0.55)",
            marginBottom: 36,
            opacity,
          }}
        >
          {scene.meta.headline}
        </div>
      )}

      <div
        style={{
          display: "flex",
          fontSize: 84,
          lineHeight: 1.05,
          letterSpacing: "-0.02em",
          fontWeight: 500,
          color: "oklch(0.22 0.02 155)",
          maxWidth: 1500,
          opacity,
          transform: `translateY(${drift}px)`,
        }}
      >
        {scene.text}
      </div>

      {showCaptions && <Captions text={scene.text} />}
    </AbsoluteFill>
  );
};
