import type { CSSProperties } from "react";

import { useViewport } from "../lib/useViewport";
import type { ResultViewModel } from "../lib/resultHelpers";

interface ResultPageProps {
  results: ResultViewModel[];
  activeViewId: string | null;
  systemNameMap: Record<string, string>;
  onSwitchView: (id: string) => void;
  onRestart: () => void;
}

const styles = {
  page: {
    minHeight: "100vh",
    backgroundColor: "#ffffff",
    color: "#000000",
    fontFamily:
      '-apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif',
  },
  container: {
    maxWidth: "1120px",
    margin: "0 auto",
    padding: "128px 24px 160px",
  },
  header: {
    textAlign: "center" as const,
    marginBottom: "64px",
  },
  eyebrow: {
    fontSize: "10px",
    letterSpacing: "0.5em",
    textTransform: "uppercase" as const,
    color: "#a8a8a8",
    marginBottom: "12px",
  },
  title: {
    fontSize: "40px",
    fontWeight: 300,
    margin: 0,
    letterSpacing: "0.2em",
    textTransform: "uppercase" as const,
  },
  subtitle: {
    marginTop: "16px",
    color: "#8a8a8a",
    lineHeight: 1.7,
    fontSize: "13px",
  },
  hero: {
    marginBottom: "128px",
  },
  heroTop: {
    textAlign: "center" as const,
  },
  heroRank: {
    display: "inline-block",
    border: "1px solid #000000",
    padding: "6px 12px",
    fontSize: "10px",
    letterSpacing: "0.5em",
    textTransform: "uppercase" as const,
    marginBottom: "34px",
  },
  heroName: {
    fontSize: "52px",
    fontWeight: 300,
    letterSpacing: "0.22em",
    textTransform: "uppercase" as const,
    margin: "0 0 10px",
  },
  heroEra: {
    fontSize: "11px",
    letterSpacing: "0.3em",
    textTransform: "uppercase" as const,
    color: "#777777",
    marginBottom: "24px",
  },
  heroScore: {
    fontSize: "34px",
    fontWeight: 400,
    marginBottom: "28px",
  },
  heroScoreMeta: {
    fontSize: "11px",
    letterSpacing: "0.24em",
    textTransform: "uppercase" as const,
    color: "#777777",
    marginLeft: "8px",
  },
  summary: {
    fontSize: "20px",
    lineHeight: 1.95,
    color: "#525252",
    maxWidth: "760px",
    margin: "0 auto",
    fontStyle: "italic",
  },
  resonanceRow: {
    display: "flex",
    justifyContent: "center",
    gap: "24px",
    margin: "64px 0",
    padding: "36px 0",
    borderTop: "1px solid #f7f7f7",
    borderBottom: "1px solid #f7f7f7",
  },
  resonanceItem: {
    textAlign: "center" as const,
    minWidth: "140px",
  },
  resonanceLabel: {
    fontSize: "8px",
    letterSpacing: "0.3em",
    textTransform: "uppercase" as const,
    color: "#c0c0c0",
    marginBottom: "12px",
  },
  resonanceWord: {
    fontSize: "20px",
    letterSpacing: "0.18em",
    color: "#222222",
  },
  section: {
    marginTop: "56px",
  },
  sectionTitle: {
    fontSize: "10px",
    letterSpacing: "0.3em",
    textTransform: "uppercase" as const,
    color: "#b5b5b5",
    marginBottom: "20px",
    textAlign: "center" as const,
  },
  body: {
    fontSize: "22px",
    lineHeight: 2,
    color: "#4a4a4a",
    maxWidth: "760px",
    margin: "0 auto",
    textAlign: "center" as const,
  },
  resourceList: {
    margin: "0 auto",
    paddingLeft: "20px",
    color: "#333333",
    lineHeight: 1.9,
    fontSize: "15px",
    maxWidth: "720px",
  },
  cardGrid: {
    display: "grid",
    gridTemplateColumns: "repeat(3, minmax(0, 1fr))",
    gap: "16px",
    marginTop: "24px",
  },
  cardButton: {
    border: "1px solid #f3f3f3",
    backgroundColor: "#fafafa",
    padding: "28px",
    textAlign: "left" as const,
    cursor: "pointer",
    minHeight: "288px",
    display: "flex",
    flexDirection: "column" as const,
    justifyContent: "space-between",
    transition: "border-color 180ms ease, background-color 180ms ease",
    borderRadius: "32px",
  },
  cardRank: {
    fontSize: "9px",
    letterSpacing: "0.24em",
    textTransform: "uppercase" as const,
    color: "#777777",
  },
  cardScore: {
    fontSize: "24px",
    marginTop: "12px",
    opacity: 0.7,
  },
  cardName: {
    fontSize: "20px",
    fontWeight: 300,
    lineHeight: 1.5,
    margin: "18px 0 12px",
    letterSpacing: "0.14em",
    textTransform: "uppercase" as const,
  },
  tagRow: {
    display: "flex",
    flexWrap: "wrap" as const,
    gap: "8px",
  },
  tag: {
    border: "1px solid #e5e5e5",
    padding: "6px 10px",
    fontSize: "11px",
    color: "#555555",
  },
  footer: {
    marginTop: "88px",
    textAlign: "center" as const,
  },
  button: {
    backgroundColor: "transparent",
    color: "#9a9a9a",
    border: "none",
    padding: "0",
    cursor: "pointer",
    fontSize: "10px",
    letterSpacing: "0.3em",
    textTransform: "uppercase" as const,
  },
} satisfies Record<string, CSSProperties>;

export function ResultPage({
  results,
  activeViewId,
  systemNameMap,
  onSwitchView,
  onRestart,
}: ResultPageProps) {
  const { isMobile, isTablet } = useViewport();
  const mainResult =
    results.find((result) => result.id === activeViewId) ?? results[0];
  const secondaryResults = results.filter((result) => result.id !== mainResult?.id);

  if (!mainResult) {
    return null;
  }

  return (
    <div style={styles.page}>
      <div
        style={{
          ...styles.container,
          padding: isMobile ? "72px 18px 96px" : isTablet ? "96px 20px 120px" : "128px 24px 160px",
        }}
      >
        <header
          style={{
            ...styles.header,
            marginBottom: isMobile ? "44px" : "64px",
          }}
        >
          <div style={styles.eyebrow}>Top 4 Systems</div>
          <h1
            style={{
              ...styles.title,
              fontSize: isMobile ? "28px" : "40px",
              letterSpacing: isMobile ? "0.1em" : "0.2em",
            }}
          >
            匹配结果
          </h1>
        </header>

        <section
          style={{
            ...styles.hero,
            marginBottom: isMobile ? "72px" : "128px",
          }}
        >
          <div style={styles.heroTop}>
            <div
              style={{
                ...styles.heroRank,
                marginBottom: isMobile ? "22px" : "34px",
                letterSpacing: isMobile ? "0.22em" : "0.5em",
              }}
            >
              No.0{mainResult.rank} 主导契合
            </div>
            <div
              style={{
                ...styles.heroScore,
                fontSize: isMobile ? "28px" : "34px",
                marginBottom: isMobile ? "20px" : "28px",
              }}
            >
              {mainResult.matchScore}
              <span style={styles.heroScoreMeta}>Match</span>
            </div>
            <h2
              style={{
                ...styles.heroName,
                fontSize: isMobile ? "32px" : "52px",
                letterSpacing: isMobile ? "0.08em" : "0.22em",
                lineHeight: isMobile ? 1.35 : 1.2,
              }}
            >
              {systemNameMap[mainResult.id] ?? mainResult.title}
            </h2>
            {mainResult.subtitle ? (
              <div
                style={{
                  ...styles.heroEra,
                  marginBottom: isMobile ? "18px" : "24px",
                }}
              >
                {mainResult.subtitle}
              </div>
            ) : null}
            <div
              style={{
                ...styles.summary,
                fontSize: isMobile ? "17px" : "20px",
                lineHeight: isMobile ? 1.85 : 1.95,
              }}
            >
              “{mainResult.introductionQuote}”
            </div>
          </div>

          <div
            style={{
              ...styles.resonanceRow,
              flexDirection: isMobile ? "column" : "row",
              gap: isMobile ? "18px" : "24px",
              margin: isMobile ? "40px 0" : "64px 0",
              padding: isMobile ? "24px 0" : "36px 0",
            }}
          >
            {mainResult.resonanceWords.map((word, index) => (
              <div
                key={word}
                style={{
                  ...styles.resonanceItem,
                  minWidth: isMobile ? "auto" : "140px",
                }}
              >
                <div style={styles.resonanceLabel}>Resonance 0{index + 1}</div>
                <div style={styles.resonanceWord}>{word}</div>
              </div>
            ))}
          </div>

          <section style={styles.section}>
            <div style={styles.sectionTitle}>流派详细解释</div>
            <div
              style={{
                ...styles.body,
                fontSize: isMobile ? "18px" : "22px",
                lineHeight: isMobile ? 1.9 : 2,
                textAlign: isMobile ? "left" : "center",
              }}
            >
              {mainResult.longDescription}
            </div>
          </section>

          <section style={styles.section}>
            <div style={styles.sectionTitle}>推荐资源</div>
            <ul style={styles.resourceList}>
              {mainResult.resources.map((resource) => (
                <li key={resource}>{resource}</li>
              ))}
            </ul>
          </section>
        </section>

        <section>
          <div style={{ ...styles.sectionTitle, marginBottom: "26px" }}>
            查看其他灵魂路径 / Explore Other Profiles
          </div>
          <div
            style={{
              ...styles.cardGrid,
              gridTemplateColumns: isMobile
                ? "1fr"
                : isTablet
                  ? "repeat(2, minmax(0, 1fr))"
                  : "repeat(3, minmax(0, 1fr))",
            }}
          >
            {secondaryResults.map((result) => (
              <button
                key={result.id}
                type="button"
                onClick={() => onSwitchView(result.id)}
                style={{
                  ...styles.cardButton,
                  minHeight: isMobile ? "220px" : "288px",
                  padding: isMobile ? "22px" : "28px",
                  borderColor: result.id === activeViewId ? "#000000" : "#f3f3f3",
                }}
              >
                <div>
                  <div style={styles.cardRank}>No.0{result.rank}</div>
                  <div style={styles.cardScore}>{result.matchScore}</div>
                  <div
                    style={{
                      ...styles.cardName,
                      fontSize: isMobile ? "17px" : "20px",
                      letterSpacing: isMobile ? "0.08em" : "0.14em",
                    }}
                  >
                    {result.title}
                  </div>
                </div>
                <div style={styles.tagRow}>
                  {result.resonanceWords.map((word) => (
                    <span key={`${result.id}-${word}`} style={styles.tag}>
                      {word}
                    </span>
                  ))}
                </div>
              </button>
            ))}
          </div>
        </section>

        <div style={styles.footer}>
          <button type="button" onClick={onRestart} style={styles.button}>
            重新开始测试
          </button>
        </div>
      </div>
    </div>
  );
}
