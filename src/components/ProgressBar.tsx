import type { CSSProperties } from "react";

interface ProgressBarProps {
  answeredCount: number;
  totalQuestionCount: number;
}

const styles = {
  sticky: {
    position: "sticky" as const,
    top: 0,
    backgroundColor: "rgba(255, 255, 255, 0.96)",
    padding: "16px 0",
    borderBottom: "1px solid #f3f3f3",
    marginBottom: "56px",
    zIndex: 20,
  },
  progressMeta: {
    display: "flex",
    justifyContent: "space-between",
    fontSize: "10px",
    color: "#b0b0b0",
    letterSpacing: "0.24em",
    textTransform: "uppercase" as const,
    marginBottom: "8px",
  },
  progressTrack: {
    height: "1px",
    backgroundColor: "#f0f0f0",
  },
} satisfies Record<string, CSSProperties>;

export function ProgressBar({
  answeredCount,
  totalQuestionCount,
}: ProgressBarProps) {
  return (
    <div style={styles.sticky}>
      <div style={styles.progressMeta}>
        <span>完成进度</span>
        <span>
          {answeredCount} / {totalQuestionCount}
        </span>
      </div>
      <div style={styles.progressTrack}>
        <div
          style={{
            height: "100%",
            width: `${(answeredCount / totalQuestionCount) * 100}%`,
            backgroundColor: "#000000",
            transition: "width 160ms ease",
          }}
        />
      </div>
    </div>
  );
}
