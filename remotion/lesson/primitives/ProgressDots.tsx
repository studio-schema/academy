interface ProgressDotsProps {
  total: number;
  active: number;
}

export const ProgressDots: React.FC<ProgressDotsProps> = ({ total, active }) => {
  return (
    <div
      style={{
        position: "absolute",
        bottom: 36,
        left: 56,
        display: "flex",
        gap: 8,
        zIndex: 10,
      }}
    >
      {Array.from({ length: total }).map((_, i) => (
        <span
          key={i}
          style={{
            display: "block",
            width: i === active ? 28 : 8,
            height: 4,
            borderRadius: 2,
            background:
              i === active
                ? "oklch(0.55 0.08 155)"
                : i < active
                  ? "rgba(40, 50, 50, 0.35)"
                  : "rgba(40, 50, 50, 0.15)",
            transition: "all 0.2s",
          }}
        />
      ))}
    </div>
  );
};
