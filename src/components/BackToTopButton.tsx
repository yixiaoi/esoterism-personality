import type { CSSProperties } from "react";

import { useViewport } from "../lib/useViewport";

const styles = {
  button: {
    position: "fixed" as const,
    right: "24px",
    bottom: "28px",
    border: "1px solid #e5e5e5",
    backgroundColor: "rgba(255, 255, 255, 0.92)",
    color: "#777777",
    borderRadius: "999px",
    padding: "12px 16px",
    cursor: "pointer",
    fontSize: "10px",
    letterSpacing: "0.18em",
    textTransform: "uppercase" as const,
    fontFamily:
      '-apple-system, BlinkMacSystemFont, "Segoe UI", "Helvetica Neue", sans-serif',
    backdropFilter: "blur(10px)",
    WebkitBackdropFilter: "blur(10px)",
    zIndex: 20,
  },
} satisfies Record<string, CSSProperties>;

export function BackToTopButton() {
  const { isMobile } = useViewport();

  return (
    <button
      type="button"
      onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
      style={{
        ...styles.button,
        right: isMobile ? "14px" : "24px",
        bottom: isMobile ? "18px" : "28px",
        padding: isMobile ? "11px 14px" : "12px 16px",
      }}
    >
      ↑ Top
    </button>
  );
}
