import {
  AbsoluteFill,
  Audio,
  interpolate,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import type { CursorScene as CursorSceneT } from "../../../src/lib/narration/types";
import { Captions } from "../primitives/Captions";

interface Props {
  scene: CursorSceneT;
  audioSrc?: string | null;
  showCaptions?: boolean;
}

/**
 * Synthetic cursor demo. Scene supplies a normalized 0..1 path; we interpolate
 * the cursor position across the scene duration. Optional clicks pulse a ring.
 *
 * v1: backdrop is a flat scrim. Drop a screenshot in /public/assets/<slug>.png
 * and reference via meta.backdrop to layer behind.
 */
export const CursorScene: React.FC<Props> = ({
  scene,
  audioSrc,
  showCaptions = true,
}) => {
  const frame = useCurrentFrame();
  const { fps, durationInFrames, width, height } = useVideoConfig();

  const path = scene.meta.path;
  const t = frame / Math.max(1, durationInFrames - 1);
  const segCount = Math.max(1, path.length - 1);
  const seg = Math.min(segCount - 1, Math.floor(t * segCount));
  const localT = t * segCount - seg;

  const a = path[seg];
  const b = path[Math.min(path.length - 1, seg + 1)];
  const x = (a.x + (b.x - a.x) * localT) * width;
  const y = (a.y + (b.y - a.y) * localT) * height;

  // Click pulse: when current segment endpoint has click=true and we're near the end of that segment
  const showClick = b.click && localT > 0.85;
  const clickRing = interpolate(localT, [0.85, 1], [0, 1], {
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill
      style={{
        background: "oklch(0.96 0.01 155)",
        padding: 0,
      }}
    >
      {audioSrc && <Audio src={audioSrc} />}

      <div
        style={{
          position: "absolute",
          inset: 0,
          background:
            "radial-gradient(60% 60% at 50% 40%, oklch(0.85 0.06 155 / 0.5), transparent)",
        }}
      />

      {/* Click pulse */}
      {showClick && (
        <div
          style={{
            position: "absolute",
            left: x - 40,
            top: y - 40,
            width: 80,
            height: 80,
            borderRadius: "50%",
            border: "3px solid oklch(0.55 0.08 155)",
            opacity: 1 - clickRing,
            transform: `scale(${1 + clickRing * 1.5})`,
          }}
        />
      )}

      {/* Cursor */}
      <svg
        width="44"
        height="44"
        viewBox="0 0 24 24"
        style={{
          position: "absolute",
          left: x,
          top: y,
          filter: "drop-shadow(0 4px 12px rgba(0,0,0,0.25))",
        }}
      >
        <path
          d="M2 2 L2 18 L7 14 L10 21 L13 19.5 L10 12 L17 12 Z"
          fill="oklch(0.22 0.02 155)"
          stroke="oklch(0.96 0.01 155)"
          strokeWidth="1"
        />
      </svg>

      {showCaptions && <Captions text={scene.text} />}
    </AbsoluteFill>
  );
};
