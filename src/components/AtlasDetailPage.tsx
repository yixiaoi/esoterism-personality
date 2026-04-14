import type { CSSProperties } from "react";

import type { ResourceBook, ResourceLink } from "../../resultText";
import { useViewport } from "../lib/useViewport";
import type { AtlasEntry } from "../lib/atlas";
import { BackToTopButton } from "./BackToTopButton";

interface AtlasDetailPageProps {
  entry: AtlasEntry;
  onBackAtlas: () => void;
  onStartQuiz: () => void;
  onViewAtlas: () => void;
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
    maxWidth: "1040px",
    margin: "0 auto",
    padding: "34px 24px 96px",
  },
  nav: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    gap: "16px",
  },
  backButton: {
    border: "none",
    background: "transparent",
    padding: 0,
    cursor: "pointer",
    color: "#9a9a9a",
    fontSize: "11px",
    letterSpacing: "0.22em",
    textTransform: "uppercase" as const,
    fontFamily: sansFont,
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
    padding: "72px 0 28px",
  },
  title: {
    margin: "22px 0 0",
    fontSize: "60px",
    fontWeight: 300,
    letterSpacing: "0.2em",
    lineHeight: 1.22,
  },
  era: {
    marginTop: "18px",
    color: "#777777",
    fontSize: "11px",
    letterSpacing: "0.3em",
    textTransform: "uppercase" as const,
    fontFamily: sansFont,
  },
  quote: {
    maxWidth: "760px",
    margin: "28px auto 0",
    color: "#525252",
    fontSize: "20px",
    lineHeight: 1.95,
    fontStyle: "italic",
    fontWeight: 300,
  },
  section: {
    marginTop: "54px",
  },
  sectionLabel: {
    color: "#b5b5b5",
    fontSize: "10px",
    letterSpacing: "0.32em",
    textTransform: "uppercase" as const,
    textAlign: "center" as const,
    fontFamily: sansFont,
  },
  body: {
    maxWidth: "760px",
    margin: "22px auto 0",
    color: "#4a4a4a",
    fontSize: "22px",
    lineHeight: 2,
  },
  resourcePanel: {
    maxWidth: "960px",
    margin: "26px auto 0",
    borderTop: "1px solid #e5e5e5",
    borderBottom: "1px solid #e5e5e5",
  },
  resourceRow: {
    display: "grid",
    gridTemplateColumns: "220px minmax(0, 1fr)",
    gap: "16px 28px",
    padding: "18px 0",
    alignItems: "start",
    borderTop: "1px solid #f1f1f1",
  },
  resourceHead: {
    color: "#b4aaa4",
    fontSize: "13px",
    letterSpacing: "0.08em",
    textTransform: "uppercase" as const,
    fontFamily: sansFont,
  },
  resourceText: {
    color: "#332f2c",
    fontSize: "15px",
    lineHeight: 1.86,
  },
  links: {
    display: "grid",
    gridTemplateColumns: "repeat(2, minmax(0, 1fr))",
    gap: "16px 26px",
  },
  link: {
    color: "#3f3a37",
    textDecoration: "none",
    fontSize: "14px",
    lineHeight: 1.5,
    borderBottom: "1px solid #d9d4d1",
    paddingBottom: "5px",
    width: "fit-content",
    fontFamily: sansFont,
    fontWeight: 500,
  },
  bookList: {
    listStyle: "none",
    margin: 0,
    padding: 0,
    display: "grid",
    gridTemplateColumns: "repeat(2, minmax(0, 1fr))",
    gap: "18px 28px",
  },
  bookItem: {
    borderLeft: "1px solid #eee8e3",
    paddingLeft: "16px",
  },
  bookAuthor: {
    color: "#d3cbc6",
    fontSize: "10px",
    letterSpacing: "0.12em",
    textTransform: "uppercase" as const,
    fontFamily: sansFont,
  },
  bookTitle: {
    marginTop: "6px",
    color: "#4a4744",
    fontSize: "15px",
    lineHeight: 1.5,
    fontWeight: 400,
  },
  footer: {
    marginTop: "70px",
    display: "flex",
    justifyContent: "center",
    gap: "14px",
    flexWrap: "wrap" as const,
  },
  startButton: {
    border: "1px solid #111111",
    backgroundColor: "#111111",
    color: "#ffffff",
    borderRadius: "999px",
    padding: "15px 24px",
    cursor: "pointer",
    fontSize: "11px",
    letterSpacing: "0.24em",
    textTransform: "uppercase" as const,
    fontFamily: sansFont,
  },
  atlasButton: {
    border: "1px solid #d8d3cc",
    backgroundColor: "#ffffff",
    color: "#9a9a9a",
    borderRadius: "999px",
    padding: "15px 24px",
    cursor: "pointer",
    fontSize: "10px",
    letterSpacing: "0.3em",
    textTransform: "uppercase" as const,
    fontFamily: sansFont,
  },
} satisfies Record<string, CSSProperties>;

function renderLinks(
  links: ResourceLink[] | undefined,
  isMobile: boolean,
) {
  if (!links?.length) {
    return null;
  }

  return (
    <div
      style={{
        ...styles.links,
        gridTemplateColumns: isMobile ? "1fr" : styles.links.gridTemplateColumns,
      }}
    >
      {links.map((link) => (
        <a
          key={`${link.label}-${link.url}`}
          href={link.url}
          target="_blank"
          rel="noreferrer"
          style={styles.link}
        >
          {link.label} ↗
        </a>
      ))}
    </div>
  );
}

export function AtlasDetailPage({
  entry,
  onBackAtlas,
  onStartQuiz,
  onViewAtlas,
  onReturnToSource,
  returnToSourceLabel,
}: AtlasDetailPageProps) {
  const { isMobile, isTablet } = useViewport();

  return (
    <div style={styles.page}>
      <div
        style={{
          ...styles.shell,
          padding: isMobile ? "24px 16px 64px" : styles.shell.padding,
        }}
      >
        <div style={styles.nav}>
          <button type="button" onClick={onBackAtlas} style={styles.navButton}>
            ← 返回图鉴
          </button>
          <button type="button" onClick={onReturnToSource} style={styles.navButton}>
            {returnToSourceLabel}
          </button>
        </div>

        <header
          style={{
            ...styles.header,
            padding: isMobile ? "44px 0 18px" : styles.header.padding,
          }}
        >
          <h1
            style={{
              ...styles.title,
              fontSize: isMobile ? "34px" : isTablet ? "46px" : "60px",
              letterSpacing: isMobile ? "0.1em" : "0.2em",
            }}
          >
            {entry.name}
          </h1>
          <div style={styles.era}>{entry.era}</div>
          <blockquote
            style={{
              ...styles.quote,
              fontSize: isMobile ? "17px" : "21px",
              marginTop: isMobile ? "22px" : "28px",
              lineHeight: isMobile ? 1.85 : styles.quote.lineHeight,
            }}
          >
            “{entry.introductionQuote}”
          </blockquote>
        </header>

        <section style={styles.section}>
          <div style={styles.sectionLabel}>Detailed Exposition</div>
          <div
            style={{
              ...styles.body,
              fontSize: isMobile ? "18px" : "22px",
              lineHeight: isMobile ? 1.9 : 2,
              textAlign: isMobile ? "left" : "center",
            }}
          >
            {entry.longDescription}
          </div>
        </section>

        {entry.resourceGuide ? (
          <section style={styles.section}>
            <div style={styles.sectionLabel}>Further Reading</div>
            <div style={styles.resourcePanel}>
              {entry.resourceGuide.wikipedia?.length ? (
                <div
                  style={{
                    ...styles.resourceRow,
                    borderTop: "none",
                    gridTemplateColumns: isMobile ? "1fr" : styles.resourceRow.gridTemplateColumns,
                  }}
                >
                  <div style={styles.resourceHead}>维基百科</div>
                  <div>{renderLinks(entry.resourceGuide.wikipedia, isMobile)}</div>
                </div>
              ) : null}

              <div
                style={{
                  ...styles.resourceRow,
                  borderTop:
                    entry.resourceGuide.wikipedia?.length ? styles.resourceRow.borderTop : "none",
                  gridTemplateColumns: isMobile ? "1fr" : styles.resourceRow.gridTemplateColumns,
                }}
              >
                <div style={styles.resourceHead}>文献手册</div>
                <div style={styles.resourceText}>
                  《剑桥西方神秘主义手册》原书章节：{entry.resourceGuide.handbookChapter}
                </div>
              </div>

              {entry.resourceGuide.officialSites?.length ? (
                <div
                  style={{
                    ...styles.resourceRow,
                    gridTemplateColumns: isMobile ? "1fr" : styles.resourceRow.gridTemplateColumns,
                  }}
                >
                  <div style={styles.resourceHead}>相关组织</div>
                  <div>{renderLinks(entry.resourceGuide.officialSites, isMobile)}</div>
                </div>
              ) : null}

              <div
                style={{
                  ...styles.resourceRow,
                  gridTemplateColumns: isMobile ? "1fr" : styles.resourceRow.gridTemplateColumns,
                }}
              >
                <div style={styles.resourceHead}>延伸书单</div>
                <ul
                  style={{
                    ...styles.bookList,
                    gridTemplateColumns: isMobile ? "1fr" : styles.bookList.gridTemplateColumns,
                  }}
                >
                  {entry.resourceGuide.books.map((book: ResourceBook) => (
                    <li key={`${book.author}-${book.title}`} style={styles.bookItem}>
                      {book.author ? (
                        <div style={styles.bookAuthor}>{book.author}</div>
                      ) : null}
                      <div style={styles.bookTitle}>{book.title}</div>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </section>
        ) : null}

        <div style={styles.footer}>
          <button
            type="button"
            onClick={onStartQuiz}
            style={{
              ...styles.startButton,
              width: isMobile ? "100%" : "auto",
            }}
          >
            开始测试
          </button>
          <button
            type="button"
            onClick={onBackAtlas}
            style={{
              ...styles.atlasButton,
              width: isMobile ? "100%" : "auto",
            }}
          >
            返回图鉴总览
          </button>
        </div>
      </div>
      <BackToTopButton />
    </div>
  );
}
