import type { CSSProperties } from "react";

import { useViewport } from "../lib/useViewport";
import type { ResultViewModel } from "../lib/resultHelpers";
import type { ResourceBook, ResourceLink } from "../../resultText";

interface ResultPageProps {
  results: ResultViewModel[];
  activeViewId: string | null;
  systemNameMap: Record<string, string>;
  onSwitchView: (id: string) => void;
  onRestart: () => void;
  onViewAtlas: () => void;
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
  resourcePanel: {
    maxWidth: "1060px",
    margin: "0 auto",
    color: "#3d3d3d",
    lineHeight: 1.9,
  },
  resourceLead: {
    fontSize: "15px",
    marginBottom: "0",
    color: "#d0cbc8",
    textAlign: "center" as const,
    letterSpacing: "0.14em",
  },
  resourceSection: {
    display: "grid",
    gridTemplateColumns: "220px minmax(0, 1fr)",
    gap: "14px 32px",
    padding: "12px 0 14px",
    alignItems: "start",
  },
  resourceSidebar: {
    display: "flex",
    alignItems: "center",
    gap: "14px",
    color: "#b4aaa4",
    fontSize: "13px",
    letterSpacing: "0.08em",
  },
  resourceIcon: {
    fontSize: "20px",
    lineHeight: 1,
    width: "24px",
    textAlign: "center" as const,
    opacity: 0.9,
  },
  resourceText: {
    fontSize: "14px",
    marginBottom: "0",
    color: "#332f2c",
  },
  resourceLinks: {
    display: "grid",
    gridTemplateColumns: "repeat(2, minmax(0, 1fr))",
    gap: "18px 40px",
  },
  resourceLink: {
    color: "#3f3a37",
    textDecoration: "none",
    fontSize: "14px",
    fontFamily:
      '-apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif',
    fontWeight: 500,
    display: "inline-flex",
    alignItems: "center",
    gap: "8px",
    alignSelf: "start",
  },
  resourceLinkText: {
    borderBottom: "1px solid #d9d4d1",
    lineHeight: 1.25,
  },
  resourceLinkMark: {
    color: "#d9d4d1",
    fontSize: "14px",
    lineHeight: 1,
  },
  resourceList: {
    listStyle: "none",
    margin: 0,
    padding: 0,
    display: "grid",
    gridTemplateColumns: "repeat(2, minmax(0, 1fr))",
    gap: "20px 38px",
  },
  resourceBookItem: {
    borderLeft: "1px solid #eee8e3",
    paddingLeft: "18px",
  },
  resourceBookAuthor: {
    fontSize: "10px",
    color: "#d3cbc6",
    letterSpacing: "0.04em",
    fontWeight: 700,
    textTransform: "uppercase" as const,
    lineHeight: 1.3,
    marginBottom: "4px",
  },
  resourceBookTitle: {
    fontSize: "15px",
    lineHeight: 1.28,
    color: "#4a4744",
    fontFamily:
      '-apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif',
    fontStyle: "normal" as const,
    fontWeight: 400,
  },
  resourceNote: {
    fontSize: "11px",
    color: "#8a8a8a",
    lineHeight: 1.8,
    marginTop: "18px",
    textAlign: "left" as const,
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
  footerActions: {
    display: "flex",
    justifyContent: "center",
    gap: "14px",
    flexWrap: "wrap" as const,
  },
  primaryButton: {
    backgroundColor: "#111111",
    color: "#ffffff",
    border: "1px solid #111111",
    borderRadius: "999px",
    padding: "16px 24px",
    cursor: "pointer",
    fontSize: "10px",
    letterSpacing: "0.3em",
    textTransform: "uppercase" as const,
  },
  button: {
    backgroundColor: "transparent",
    color: "#9a9a9a",
    border: "1px solid #d8d3cc",
    borderRadius: "999px",
    padding: "16px 24px",
    cursor: "pointer",
    fontSize: "10px",
    letterSpacing: "0.3em",
    textTransform: "uppercase" as const,
  },
} satisfies Record<string, CSSProperties>;

function renderLinks(
  links: ResourceLink[] | undefined,
  layout?: CSSProperties,
) {
  if (!links?.length) {
    return null;
  }

  return (
    <div style={{ ...styles.resourceLinks, ...layout }}>
      {links.map((link) => (
        <a
          key={`${link.label}-${link.url}`}
          href={link.url}
          target="_blank"
          rel="noreferrer"
          style={styles.resourceLink}
        >
          <span style={styles.resourceLinkText}>{link.label}</span>
          <span style={styles.resourceLinkMark}>↗</span>
        </a>
      ))}
    </div>
  );
}

export function ResultPage({
  results,
  activeViewId,
  systemNameMap,
  onSwitchView,
  onRestart,
  onViewAtlas,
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

          {mainResult.resourceGuide ? (
            <section style={styles.section}>
              <div style={styles.sectionTitle}>如果你想了解</div>
              <div
                style={{
                  ...styles.resourcePanel,
                  fontSize: isMobile ? "13px" : "14px",
                }}
              >
                {mainResult.resourceGuide.wikipedia?.length ? (
                  <div
                    style={{
                      ...styles.resourceSection,
                      gridTemplateColumns: isMobile ? "1fr" : styles.resourceSection.gridTemplateColumns,
                      gap: isMobile ? "10px" : "20px 32px",
                    }}
                  >
                    <div style={styles.resourceSidebar}>
                      <span style={styles.resourceIcon}>◍</span>
                      <span>维基百科</span>
                    </div>
                    {renderLinks(mainResult.resourceGuide.wikipedia, {
                      gridTemplateColumns:
                        isMobile
                          ? "1fr"
                          : mainResult.resourceGuide.wikipedia.length > 1
                            ? "repeat(2, minmax(0, 1fr))"
                            : "1fr",
                    })}
                  </div>
                ) : null}

                <div
                  style={{
                    ...styles.resourceSection,
                    gridTemplateColumns: isMobile ? "1fr" : styles.resourceSection.gridTemplateColumns,
                    gap: isMobile ? "10px" : "20px 32px",
                  }}
                >
                  <div style={styles.resourceSidebar}>
                    <span style={styles.resourceIcon}>⌑</span>
                    <span>文献手册</span>
                  </div>
                  <div style={styles.resourceText}>
                    《剑桥西方神秘主义手册》原书章节：{mainResult.resourceGuide.handbookChapter}
                  </div>
                </div>

                {mainResult.resourceGuide.officialSites?.length ? (
                  <div
                    style={{
                      ...styles.resourceSection,
                      gridTemplateColumns: isMobile ? "1fr" : styles.resourceSection.gridTemplateColumns,
                      gap: isMobile ? "10px" : "20px 32px",
                    }}
                  >
                    <div style={styles.resourceSidebar}>
                      <span style={styles.resourceIcon}>⌘</span>
                      <span>相关组织</span>
                    </div>
                    {renderLinks(mainResult.resourceGuide.officialSites, {
                      gridTemplateColumns: isMobile ? "1fr" : "repeat(2, minmax(0, 1fr))",
                    })}
                  </div>
                ) : null}

                <div
                  style={{
                    ...styles.resourceSection,
                    gridTemplateColumns: isMobile ? "1fr" : styles.resourceSection.gridTemplateColumns,
                    gap: isMobile ? "10px" : "20px 32px",
                  }}
                >
                  <div style={styles.resourceSidebar}>
                    <span style={styles.resourceIcon}>☰</span>
                    <span>延伸书单</span>
                  </div>
                  <div>
                    <ul
                      style={{
                        ...styles.resourceList,
                        gridTemplateColumns: isMobile ? "1fr" : "repeat(2, minmax(0, 1fr))",
                      }}
                    >
                      {mainResult.resourceGuide.books.map((book: ResourceBook) => (
                        <li key={`${book.author}-${book.title}`} style={styles.resourceBookItem}>
                          {book.author ? (
                            <div style={styles.resourceBookAuthor}>{book.author}</div>
                          ) : null}
                          <div style={styles.resourceBookTitle}>{book.title}</div>
                        </li>
                      ))}
                    </ul>

                    <div style={styles.resourceNote}>
                      以上内容仅作为入门资料整理与阅读导航，侧重帮助建立初步认识，不代表对各流派的权威定义。其中收录的网站主要作为现代参考网页或相关组织页面，用于帮助继续了解，不代表其具有权威性，请自行注意甄别。
                    </div>
                  </div>
                </div>
              </div>
            </section>
          ) : null}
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
          <div
            style={{
              ...styles.footerActions,
              flexDirection: isMobile ? "column" : "row",
            }}
          >
            <button
              type="button"
              onClick={onRestart}
              style={{
                ...styles.primaryButton,
                width: isMobile ? "100%" : "auto",
              }}
            >
              再测试一次
            </button>
            <button
              type="button"
              onClick={onViewAtlas}
              style={{
                ...styles.button,
                width: isMobile ? "100%" : "auto",
              }}
            >
              查看完整图鉴
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
