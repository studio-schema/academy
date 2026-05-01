import {
  AbsoluteFill,
  Audio,
  interpolate,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import type { EndScene as EndSceneT } from "../../../src/lib/narration/types";

interface Props {
  scene: EndSceneT;
  audioSrc?: string | null;
}

export const EndCard: React.FC<Props> = ({ scene, audioSrc }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const fadeIn = Math.min(1, frame / (fps * 0.4));
  const rise = interpolate(fadeIn, [0, 1], [24, 0]);

  return (
    <AbsoluteFill
      style={{
        background: "oklch(0.22 0.02 155)",
        color: "oklch(0.96 0.01 155)",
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
          fontSize: 22,
          letterSpacing: "0.28em",
          textTransform: "uppercase",
          color: "rgba(245, 245, 240, 0.45)",
          marginBottom: 36,
          opacity: fadeIn,
          transform: `translateY(${rise}px)`,
        }}
      >
        {scene.meta.cta ?? "Studio Schema · Academy"}
      </div>

      {scene.meta.nextLessonTitle && (
        <>
          <div
            style={{
              display: "flex",
              fontSize: 28,
              color: "rgba(245, 245, 240, 0.55)",
              marginBottom: 16,
              opacity: fadeIn,
              transform: `translateY(${rise}px)`,
            }}
          >
            Next up
          </div>
          <div
            style={{
              display: "flex",
              fontSize: 96,
              lineHeight: 1.0,
              letterSpacing: "-0.025em",
              fontWeight: 500,
              color: "oklch(0.96 0.01 155)",
              maxWidth: 1500,
              opacity: fadeIn,
              transform: `translateY(${rise}px)`,
            }}
          >
            {scene.meta.nextLessonTitle}
          </div>
        </>
      )}

      <div
        style={{
          position: "absolute",
          bottom: 56,
          right: 96,
          display: "flex",
          fontSize: 18,
          letterSpacing: "0.22em",
          textTransform: "uppercase",
          color: "rgba(245, 245, 240, 0.5)",
        }}
      >
        studioschema.studio/academy
      </div>
    </AbsoluteFill>
  );
};
