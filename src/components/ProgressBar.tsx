import type { CSSProperties } from "react";

import { useViewport } from "../lib/useViewport";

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
  const { isMobile } = useViewport();

  return (
    <div
      style={{
        ...styles.sticky,
        padding: isMobile ? "12px 0" : "16px 0",
        marginBottom: isMobile ? "36px" : "56px",
      }}
    >
      <div
        style={{
          ...styles.progressMeta,
          fontSize: isMobile ? "9px" : "10px",
          letterSpacing: isMobile ? "0.16em" : "0.24em",
        }}
      >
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
