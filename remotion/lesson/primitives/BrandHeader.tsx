interface BrandHeaderProps {
  trackTitle: string;
  moduleTitle: string;
  lessonTitle: string;
  sceneIndex: number;
  totalScenes: number;
}

export const BrandHeader: React.FC<BrandHeaderProps> = ({
  trackTitle,
  moduleTitle,
  sceneIndex,
  totalScenes,
}) => {
  return (
    <div
      style={{
        position: "absolute",
        top: 36,
        left: 56,
        right: 56,
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        fontSize: 16,
        letterSpacing: "0.22em",
        textTransform: "uppercase",
        color: "rgba(40, 50, 50, 0.55)",
        zIndex: 10,
      }}
    >
      <span style={{ display: "flex", gap: 14 }}>
        <span style={{ display: "flex" }}>Studio Schema · Academy</span>
        <span style={{ display: "flex", color: "rgba(40, 50, 50, 0.3)" }}>·</span>
        <span style={{ display: "flex" }}>{trackTitle}</span>
      </span>
      <span style={{ display: "flex" }}>
        {String(sceneIndex + 1).padStart(2, "0")} / {String(totalScenes).padStart(2, "0")}
      </span>
    </div>
  );
};
