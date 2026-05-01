import { useCurrentFrame, useVideoConfig } from "remotion";

interface CaptionsProps {
  text: string;
  /** When true, fade in/out at scene boundaries. */
  fade?: boolean;
}

/**
 * Simple bottom-third captions burned into the video.
 * Word-by-word reveal would require Whisper alignment — for v1 we paint the
 * whole caption with a subtle fade.
 */
export const Captions: React.FC<CaptionsProps> = ({ text, fade = true }) => {
  const frame = useCurrentFrame();
  const { durationInFrames, fps } = useVideoConfig();

  const fadeFrames = fps * 0.4;
  const opacity = fade
    ? Math.min(
        1,
        Math.min(frame, durationInFrames - frame) / fadeFrames
      )
    : 1;

  return (
    <div
      style={{
        position: "absolute",
        left: "10%",
        right: "10%",
        bottom: 64,
        display: "flex",
        justifyContent: "center",
        zIndex: 5,
        opacity,
      }}
    >
      <div
        style={{
          display: "flex",
          padding: "16px 28px",
          borderRadius: 12,
          background: "rgba(20, 30, 30, 0.85)",
          color: "rgba(245, 245, 240, 0.95)",
          fontSize: 32,
          lineHeight: 1.35,
          textAlign: "center",
          maxWidth: "100%",
          fontWeight: 500,
        }}
      >
        {text}
      </div>
    </div>
  );
};
