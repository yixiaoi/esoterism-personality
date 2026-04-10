import type { CSSProperties } from "react";

type ScaleValue = 0 | 1 | 2 | 3 | 4;

interface AnswerScaleProps {
  selectedValue: ScaleValue | undefined;
  onSelect: (value: ScaleValue) => void;
}

const SCALE_OPTIONS: Array<{ value: ScaleValue; label: string }> = [
  { value: 0, label: "完全反对" },
  { value: 1, label: "比较反对" },
  { value: 2, label: "中立" },
  { value: 3, label: "比较支持" },
  { value: 4, label: "完全支持" },
];

const styles = {
  wrapper: {
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    gap: "16px",
    flexWrap: "nowrap" as const,
  },
  sideLabel: {
    width: "72px",
    fontSize: "10px",
    letterSpacing: "0.18em",
    textTransform: "uppercase" as const,
    color: "#c0c0c0",
    lineHeight: 1.7,
  },
  scaleRow: {
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    gap: "16px",
  },
  optionButton: {
    border: "1px solid #d9d9d9",
    backgroundColor: "#ffffff",
    color: "#111111",
    cursor: "pointer",
    borderRadius: "999px",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    transition: "transform 160ms ease, border-color 160ms ease, background-color 160ms ease",
    flexShrink: 0,
  },
  buttonWrap: {
    display: "flex",
    flexDirection: "column" as const,
    alignItems: "center",
    gap: "8px",
  },
} satisfies Record<string, CSSProperties>;

export function AnswerScale({
  selectedValue,
  onSelect,
}: AnswerScaleProps) {
  return (
    <div style={styles.wrapper}>
      <span style={{ ...styles.sideLabel, textAlign: "right" }}>完全反对</span>
      <div style={styles.scaleRow}>
        {SCALE_OPTIONS.map((option) => {
          const isSelected = selectedValue === option.value;
          const distanceFromCenter = Math.abs(option.value - 2);
          const size = 20 + distanceFromCenter * 10;

          return (
            <div key={option.value} style={styles.buttonWrap}>
              <button
                type="button"
                onClick={() => onSelect(option.value)}
                aria-label={`${option.value}: ${option.label}`}
                style={{
                  ...styles.optionButton,
                  width: `${size}px`,
                  height: `${size}px`,
                  backgroundColor: isSelected ? "#000000" : "#ffffff",
                  borderColor: isSelected ? "#000000" : "#d9d9d9",
                  transform: isSelected ? "scale(1.08)" : "scale(1)",
                }}
              />
            </div>
          );
        })}
      </div>
      <span style={{ ...styles.sideLabel, textAlign: "left" }}>完全支持</span>
    </div>
  );
}
