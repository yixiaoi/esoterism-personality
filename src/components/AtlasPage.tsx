import { useMemo, useState, type CSSProperties } from "react";

import { useViewport } from "../lib/useViewport";
import {
  ATLAS_CATEGORY_LABELS,
  type AtlasCategory,
  type AtlasEntry,
} from "../lib/atlas";
import { BackToTopButton } from "./BackToTopButton";

interface AtlasPageProps {
  entries: AtlasEntry[];
  onSelectEntry: (id: string) => void;
  onStartQuiz: () => void;
  onReturnToSource: () => void;
  returnToSourceLabel: string;
}

const sansFont =
  '-apple-system, BlinkMacSystemFont, "Segoe UI", "Helvetica Neue", sans-serif';

const styles = {
  page: {
    minHeight: "100vh",
    backgroundColor: "#ffffff",
    color: "#111111",
    fontFamily: sansFont,
  },
  shell: {
    maxWidth: "1260px",
    margin: "0 auto",
    padding: "34px 24px 96px",
  },
  nav: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    gap: "16px",
    marginTop: "44px",
  },
  navButton: {
    border: "none",
    background: "transparent",
    padding: 0,
    cursor: "pointer",
    color: "#9a9a9a",
    fontSize: "10px",
    letterSpacing: "0.18em",
    lineHeight: 1.4,
    fontFamily: sansFont,
    whiteSpace: "nowrap" as const,
    fontWeight: 400,
  },
  header: {
    textAlign: "center" as const,
    padding: "12px 0 52px",
  },
  title: {
    margin: "18px 0 0",
    fontSize: "56px",
    fontWeight: 300,
    letterSpacing: "0.2em",
    lineHeight: 1.2,
  },
  lead: {
    maxWidth: "620px",
    margin: "22px auto 0",
    color: "#77776f",
    fontSize: "13px",
    lineHeight: 1.9,
  },
  filterBar: {
    marginBottom: "48px",
    borderBottom: "1px solid #eaeaea",
    display: "flex",
    justifyContent: "space-between",
    alignItems: "flex-end",
    gap: "20px",
  },
  filterTabs: {
    display: "flex",
    gap: "22px",
    overflowX: "auto" as const,
    whiteSpace: "nowrap" as const,
    scrollbarWidth: "none" as const,
  },
  filterTab: {
    border: "none",
    background: "transparent",
    padding: "0 0 24px",
    cursor: "pointer",
    color: "#b0b0b0",
    fontSize: "10px",
    letterSpacing: "0.18em",
    fontFamily: sansFont,
    borderBottom: "3px solid transparent",
    flexShrink: 0,
  },
  filterTools: {
    display: "flex",
    alignItems: "center",
    gap: "12px",
    paddingBottom: "22px",
    color: "#d4d4d4",
  },
  searchInput: {
    width: "220px",
    border: "none",
    borderBottom: "1px solid #e5e5e5",
    backgroundColor: "transparent",
    color: "#555555",
    padding: "0 0 8px",
    fontSize: "11px",
    letterSpacing: "0.08em",
    outline: "none",
    fontFamily: sansFont,
  },
  searchButton: {
    border: "none",
    background: "transparent",
    padding: 0,
    cursor: "pointer",
    color: "inherit",
  },
  toolIcon: {
    width: "18px",
    height: "18px",
    display: "inline-flex",
    alignItems: "center",
    justifyContent: "center",
  },
  grid: {
    display: "grid",
    gridTemplateColumns: "repeat(4, minmax(0, 1fr))",
    gap: "1px",
    backgroundColor: "#e5e5e5",
    border: "1px solid #e5e5e5",
  },
  card: {
    backgroundColor: "#fafafa",
    padding: "22px 22px 24px",
    minHeight: "260px",
    display: "flex",
    flexDirection: "column" as const,
    justifyContent: "space-between",
    textAlign: "left" as const,
    border: "none",
    cursor: "pointer",
    transition: "background-color 180ms ease, transform 180ms ease",
  },
  cardMeta: {
    display: "flex",
    justifyContent: "space-between",
    gap: "12px",
    alignItems: "baseline",
    color: "#b0b0b0",
    fontSize: "9px",
    letterSpacing: "0.16em",
    textTransform: "uppercase" as const,
    fontFamily: sansFont,
  },
  cardCode: {
    opacity: 0.72,
    flexShrink: 1,
  },
  cardEra: {
    opacity: 0.92,
    flexShrink: 0,
  },
  cardName: {
    margin: "18px 0 0",
    fontSize: "22px",
    lineHeight: 1.4,
    fontWeight: 300,
    letterSpacing: "0.12em",
  },
  cardSummary: {
    margin: "18px 0 0",
    color: "#777777",
    fontSize: "11px",
    lineHeight: 1.7,
  },
  cardFooter: {
    marginTop: "24px",
    color: "#b0b0b0",
    fontSize: "10px",
    letterSpacing: "0.22em",
    textTransform: "uppercase" as const,
    fontFamily: sansFont,
  },
} satisfies Record<string, CSSProperties>;

export function AtlasPage({
  entries,
  onSelectEntry,
  onStartQuiz,
  onReturnToSource,
  returnToSourceLabel,
}: AtlasPageProps) {
  const { isMobile, isTablet, width } = useViewport();
  const [activeCategory, setActiveCategory] = useState<AtlasCategory>("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [showSearch, setShowSearch] = useState(false);

  const filteredEntries = useMemo(() => {
    const normalizedQuery = searchQuery.trim().toLowerCase();

    return entries.filter((entry) => {
      const categoryMatches =
        activeCategory === "all" || entry.category === activeCategory;

      if (!categoryMatches) {
        return false;
      }

      if (!normalizedQuery) {
        return true;
      }

      const searchableText = [
        entry.name,
        entry.era,
        entry.shortSummary,
        entry.archiveCode,
      ]
        .join(" ")
        .toLowerCase();

      return searchableText.includes(normalizedQuery);
    });
  }, [activeCategory, entries, searchQuery]);

  return (
    <div style={styles.page}>
      <div
        style={{
          ...styles.shell,
          padding: isMobile ? "24px 16px 64px" : styles.shell.padding,
        }}
      >
        <div style={styles.nav}>
          <button type="button" onClick={onReturnToSource} style={styles.navButton}>
            {returnToSourceLabel}
          </button>
          <button type="button" onClick={onStartQuiz} style={styles.navButton}>
            开始测试
          </button>
        </div>

        <header
          style={{
            ...styles.header,
            padding: isMobile ? "10px 0 34px" : styles.header.padding,
          }}
        >
          <h1
            style={{
              ...styles.title,
              fontSize: isMobile ? "32px" : isTablet ? "42px" : "56px",
              letterSpacing: isMobile ? "0.1em" : "0.2em",
            }}
          >
            流派全图鉴
          </h1>
          <p
            style={{
              ...styles.lead,
              fontSize: isMobile ? "12px" : "13px",
              marginTop: isMobile ? "18px" : "22px",
            }}
          >
            收录了《剑桥西方冥契主义与神秘主义手册》中的三十个主要流派。
          </p>
        </header>

        <div
          style={{
            ...styles.filterBar,
            marginBottom: isMobile ? "28px" : "48px",
            alignItems: isMobile ? "center" : "flex-end",
          }}
        >
          <div style={styles.filterTabs}>
            {(Object.entries(ATLAS_CATEGORY_LABELS) as [
              AtlasCategory,
              { label: string },
            ][]).map(([category, config]) => {
              const isActive = activeCategory === category;

              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => setActiveCategory(category)}
                  style={{
                    ...styles.filterTab,
                    color: isActive ? "#111111" : "#b0b0b0",
                    borderBottomColor: isActive ? "#111111" : "transparent",
                  }}
                >
                  {config.label}
                </button>
              );
            })}
          </div>

          <div style={styles.filterTools}>
            {showSearch ? (
              <input
                type="text"
                value={searchQuery}
                onChange={(event) => setSearchQuery(event.target.value)}
                placeholder="搜索标题、时期、描述"
                style={{
                  ...styles.searchInput,
                  width: isMobile ? "136px" : styles.searchInput.width,
                }}
                aria-label="搜索图鉴"
              />
            ) : null}
            <button
              type="button"
              onClick={() => {
                if (showSearch && searchQuery.trim()) {
                  setSearchQuery("");
                  return;
                }

                setShowSearch((prev) => !prev);
              }}
              style={styles.searchButton}
              aria-label={showSearch ? "关闭搜索" : "打开搜索"}
            >
              <span style={styles.toolIcon}>
                <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
                  <circle cx="8" cy="8" r="5.5" stroke="currentColor" strokeWidth="1.5" />
                  <path d="M12 12L16 16" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
                </svg>
              </span>
            </button>
          </div>
        </div>

        <main
          style={{
            ...styles.grid,
            gridTemplateColumns:
              width < 860
                ? "repeat(2, minmax(0, 1fr))"
                : "repeat(4, minmax(0, 1fr))",
          }}
        >
          {filteredEntries.map((entry) => (
            <button
              key={entry.id}
              type="button"
              onClick={() => onSelectEntry(entry.id)}
              style={{
                ...styles.card,
                minHeight: isMobile ? "220px" : styles.card.minHeight,
              }}
              onMouseEnter={(event) => {
                event.currentTarget.style.backgroundColor = "#f5f5f5";
                event.currentTarget.style.transform = "translateY(-1px)";
              }}
              onMouseLeave={(event) => {
                event.currentTarget.style.backgroundColor = "#fafafa";
                event.currentTarget.style.transform = "translateY(0)";
              }}
            >
              <div>
                <div
                  style={{
                    ...styles.cardMeta,
                    gap: isMobile ? "6px" : styles.cardMeta.gap,
                    fontSize: isMobile ? "7px" : styles.cardMeta.fontSize,
                    letterSpacing: isMobile ? "0.08em" : styles.cardMeta.letterSpacing,
                    alignItems: isMobile ? "flex-start" : styles.cardMeta.alignItems,
                  }}
                >
                  <span
                    style={{
                      ...styles.cardCode,
                      flexShrink: 0,
                    }}
                  >
                    {entry.archiveCode}
                  </span>
                  <span
                    style={{
                      ...styles.cardEra,
                      maxWidth: isMobile ? "58%" : undefined,
                      textAlign: "right",
                      whiteSpace: isMobile ? "normal" : "nowrap",
                      lineHeight: isMobile ? 1.35 : 1.4,
                      overflowWrap: "anywhere",
                    }}
                  >
                    {entry.era}
                  </span>
                </div>
                <h2
                  style={{
                    ...styles.cardName,
                    fontSize: isMobile ? "18px" : "22px",
                    letterSpacing: isMobile ? "0.08em" : "0.12em",
                  }}
                >
                  {entry.name}
                </h2>
                <p
                  style={{
                    ...styles.cardSummary,
                    fontSize: isMobile ? "10px" : "11px",
                    lineHeight: isMobile ? 1.65 : 1.72,
                  }}
                >
                  {entry.shortSummary}
                </p>
              </div>

              <div style={styles.cardFooter}>进入条目</div>
            </button>
          ))}
        </main>
      </div>
      <BackToTopButton />
    </div>
  );
}
