import {
  AbsoluteFill,
  Audio,
  interpolate,
  useCurrentFrame,
  useVideoConfig,
  spring,
  staticFile,
} from "remotion";
import type { TitleScene } from "../../../src/lib/narration/types";

interface Props {
  scene: TitleScene;
  audioSrc?: string | null;
}

export const TitleCard: React.FC<Props> = ({ scene, audioSrc }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const titleSpring = spring({
    frame,
    fps,
    config: { damping: 200, stiffness: 80 },
  });
  const subRise = interpolate(frame, [fps * 0.2, fps * 0.7], [40, 0], {
    extrapolateRight: "clamp",
  });
  const subOpacity = interpolate(frame, [fps * 0.2, fps * 0.7], [0, 1], {
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill
      style={{
        background:
          "linear-gradient(160deg, oklch(0.85 0.06 155) 0%, oklch(0.96 0.01 155) 70%)",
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
          color: "rgba(40, 50, 50, 0.6)",
          marginBottom: 48,
          opacity: titleSpring,
          transform: `translateY(${(1 - titleSpring) * 20}px)`,
        }}
      >
        {scene.meta.track}
      </div>

      <div
        style={{
          display: "flex",
          fontSize: 130,
          lineHeight: 0.95,
          letterSpacing: "-0.025em",
          fontWeight: 500,
          color: "oklch(0.22 0.02 155)",
          maxWidth: 1500,
          opacity: titleSpring,
          transform: `translateY(${(1 - titleSpring) * 30}px)`,
        }}
      >
        {scene.meta.lessonTitle}
      </div>

      <div
        style={{
          display: "flex",
          fontSize: 32,
          marginTop: 36,
          color: "rgba(40, 50, 50, 0.65)",
          opacity: subOpacity,
          transform: `translateY(${subRise}px)`,
        }}
      >
        {scene.meta.moduleTitle}
      </div>
    </AbsoluteFill>
  );
};
