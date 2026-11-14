import { useId } from "react";

import type { PreferenceScore } from "../lib/preferenceScores";

interface PreferenceRadarProps {
  scores: PreferenceScore[];
  compact: boolean;
}

const gridLevels = [25, 50, 75, 100];

export function PreferenceRadar({ scores, compact }: PreferenceRadarProps) {
  const headingId = useId();
  const descriptionId = useId();
  const width = compact ? 320 : 540;
  const radius = compact ? 84 : 192;
  const height = radius * 2 + 104;
  const centerX = width / 2;
  const centerY = height / 2;

  function pointAt(index: number, distance: number) {
    const angle = (index * 2 * Math.PI) / scores.length - Math.PI / 2;
    return {
      x: centerX + Math.cos(angle) * distance,
      y: centerY + Math.sin(angle) * distance,
    };
  }

  const axes = scores.map(({ label, score }, index) => ({
    label,
    score,
    edge: pointAt(index, radius),
    valuePoint: pointAt(index, (radius * score) / 100),
    labelPoint: pointAt(index, radius + 19),
  }));
  const profilePoints = axes.map(({ valuePoint: { x, y } }) => `${x},${y}`).join(" ");

  return (
    <section
      aria-labelledby={headingId}
      style={{
        borderTop: "1px solid #eeeae7",
        padding: compact ? "32px 0 0" : "48px 0 0",
        marginTop: compact ? "40px" : "64px",
        textAlign: "center",
      }}
    >
      <h2
        id={headingId}
        style={{ margin: "0 0 8px", fontSize: "20px", fontWeight: 400, letterSpacing: "0.14em" }}
      >
        你的神秘学偏好
      </h2>
      <svg
        role="img"
        aria-labelledby={headingId}
        aria-describedby={descriptionId}
        viewBox={`0 0 ${width} ${height}`}
        style={{ display: "block", width: "100%", maxWidth: compact ? 400 : width, margin: "0 auto" }}
      >
        <desc id={descriptionId}>
          {scores.map(({ label, score }) => `${label} ${score} 分`).join("，")}
        </desc>
        <g aria-hidden="true" fill="none" stroke="#e2dedb">
          {axes.map(({ label, edge }) => (
            <line key={label} x1={centerX} y1={centerY} x2={edge.x} y2={edge.y} />
          ))}
          {gridLevels.map((level) => (
            <polygon
              key={level}
              points={scores.map((_, index) => {
                const { x, y } = pointAt(index, (radius * level) / 100);
                return `${x},${y}`;
              }).join(" ")}
              stroke={level === 50 ? "#aaa29c" : undefined}
            />
          ))}
        </g>
        <g aria-hidden="true">
          <polygon
            points={profilePoints}
            fill="#74645a"
            fillOpacity={0.13}
            stroke="#51463f"
            strokeWidth={1.6}
            strokeLinejoin="round"
          />
          {axes.map(({ label, valuePoint: { x, y } }) => (
            <circle key={label} cx={x} cy={y} r={compact ? 2.4 : 3} fill="#51463f" />
          ))}
          {axes.map(({ label, score, labelPoint: { x, y } }, index) => {
            const textAnchor = index === 0 ? "middle" : x > centerX ? "start" : "end";
            // Give the two bottom labels room below the adjacent diagonal labels on phones.
            const baseline = y + (index === 0 ? -8 : compact && (index === 6 || index === 7) ? 12 : -3);
            return (
              <text key={label} x={x} y={baseline} textAnchor={textAnchor} fontSize={14} fill="#222222">
                {label}
                <tspan x={x} dy={16} fill="#666666" fontSize={compact ? 13 : 12}>
                  {score}
                </tspan>
              </text>
            );
          })}
        </g>
      </svg>
    </section>
  );
}
