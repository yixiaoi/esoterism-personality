import type { CSSProperties } from "react";

import { useViewport } from "../lib/useViewport";

interface HomePageProps {
  onStart: () => void;
  onViewAtlas: () => void;
}

const WECHAT_QR_PATH = `${import.meta.env.BASE_URL}images/qrcodes/wechat-qr.JPG`;
const QQ_QR_PATH = `${import.meta.env.BASE_URL}images/qrcodes/qq-qr.JPG`;
const XIAOHONGSHU_URL = "https://xhslink.com/m/2WLebFwaGSF";

const styles = {
  page: {
    minHeight: "100vh",
    backgroundColor: "#ffffff",
    color: "#111111",
    fontFamily:
      '-apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif',
  },
  container: {
    maxWidth: "980px",
    margin: "0 auto",
    padding: "104px 24px 96px",
    textAlign: "center" as const,
  },
  eyebrow: {
    fontSize: "10px",
    letterSpacing: "0.3em",
    color: "#b0b0b0",
    marginBottom: "18px",
  },
  title: {
    margin: 0,
    fontSize: "42px",
    fontWeight: 300,
    letterSpacing: "0.28em",
    textTransform: "uppercase" as const,
    color: "#171717",
  },
  subtitle: {
    margin: "18px auto 0",
    maxWidth: "560px",
    fontSize: "13px",
    lineHeight: 1.9,
    color: "#777777",
  },
  intro: {
    maxWidth: "520px",
    margin: "0 auto",
    fontSize: "18px",
    lineHeight: 1.95,
    color: "#3e3e39",
  },
  socialBlock: {
    marginTop: "32px",
  },
  socialLink: {
    display: "inline-block",
    color: "#111111",
    fontSize: "14px",
    letterSpacing: "0.08em",
    textDecoration: "none",
    borderBottom: "1px solid #d9d9d9",
    paddingBottom: "6px",
  },
  qrGrid: {
    margin: "52px auto 0",
    display: "grid",
    gridTemplateColumns: "repeat(2, minmax(0, 210px))",
    justifyContent: "center",
    gap: "18px",
  },
  qrCard: {
    padding: "8px",
    border: "1px solid #f0f0f0",
    borderRadius: "14px",
    backgroundColor: "rgba(255,255,255,0.9)",
  },
  qrImageWrap: {
    width: "100%",
    aspectRatio: "0.72 / 1",
    borderRadius: "10px",
    overflow: "hidden",
    backgroundColor: "#f8f8f8",
    border: "1px solid #eeeeee",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
  },
  qrImage: {
    width: "100%",
    height: "100%",
    objectFit: "contain" as const,
    display: "block",
  },
  qrHint: {
    marginTop: "28px",
    fontSize: "12px",
    color: "#9a9a9a",
  },
  actionWrap: {
    marginTop: "64px",
  },
  actionButtons: {
    display: "flex",
    flexDirection: "column" as const,
    alignItems: "center",
    gap: "10px",
  },
  startButton: {
    border: "1px solid #111111",
    borderRadius: "999px",
    backgroundColor: "#111111",
    color: "#ffffff",
    padding: "16px 24px",
    cursor: "pointer",
    fontSize: "10px",
    letterSpacing: "0.3em",
    textTransform: "uppercase" as const,
  },
  atlasButton: {
    border: "1px solid #d8d3cc",
    borderRadius: "999px",
    backgroundColor: "#ffffff",
    color: "#9a9a9a",
    padding: "16px 24px",
    cursor: "pointer",
    fontSize: "10px",
    letterSpacing: "0.3em",
    textTransform: "uppercase" as const,
  },
} satisfies Record<string, CSSProperties>;

function QrCard({
  imagePath,
  fit = "contain",
  position = "center",
}: {
  imagePath: string;
  fit?: "contain" | "cover";
  position?: string;
}) {
  return (
    <div style={styles.qrCard}>
      <div style={styles.qrImageWrap}>
        <img
          src={imagePath}
          alt="二维码"
          style={{
            ...styles.qrImage,
            objectFit: fit,
            objectPosition: position,
          }}
        />
      </div>
    </div>
  );
}

export function HomePage({ onStart, onViewAtlas }: HomePageProps) {
  const { isMobile } = useViewport();

  return (
    <div style={styles.page}>
      <div
        style={{
          ...styles.container,
          padding: isMobile ? "72px 18px 56px" : styles.container.padding,
        }}
      >
        <div
          style={{
            ...styles.eyebrow,
            fontSize: isMobile ? "9px" : "10px",
            letterSpacing: isMobile ? "0.18em" : "0.3em",
            marginBottom: isMobile ? "12px" : "18px",
          }}
        >
          MYSTICISM &amp; esoterism MATCH
        </div>
        <h1
          style={{
            ...styles.title,
            fontSize: isMobile ? "28px" : "42px",
            letterSpacing: isMobile ? "0.12em" : "0.28em",
            lineHeight: isMobile ? 1.4 : 1.2,
          }}
        >
          神秘主义流派匹配测试
        </h1>
        <p
          style={{
            ...styles.subtitle,
            marginTop: isMobile ? "14px" : "18px",
            fontSize: isMobile ? "12px" : "13px",
            lineHeight: isMobile ? 1.8 : 1.9,
          }}
        >
          参考《剑桥西方冥契主义与神秘主义手册》，感谢符诤的中文翻译和给我建议的神秘学好友们
        </p>

        <div
          style={{
            ...styles.socialBlock,
            marginTop: isMobile ? "26px" : "32px",
          }}
        >
          <a
            href={XIAOHONGSHU_URL}
            target="_blank"
            rel="noreferrer"
            style={{
              ...styles.socialLink,
              fontSize: isMobile ? "13px" : "14px",
            }}
          >
            小红书：UMchinnn🦋
          </a>

          <div
            style={{
              ...styles.qrGrid,
              marginTop: isMobile ? "32px" : "52px",
              gridTemplateColumns: isMobile
                ? "repeat(2, minmax(0, 148px))"
                : "repeat(2, minmax(0, 210px))",
              gap: isMobile ? "12px" : "18px",
            }}
          >
            <QrCard imagePath={WECHAT_QR_PATH} />
            <QrCard imagePath={QQ_QR_PATH} fit="cover" position="top center" />
          </div>

          <div
            style={{
              ...styles.qrHint,
              marginTop: isMobile ? "20px" : "28px",
            }}
          >
            欢迎反馈或扩列
          </div>
        </div>

        <div
          style={{
            ...styles.actionWrap,
            marginTop: isMobile ? "42px" : "20px",
          }}
        >
          <div style={styles.actionButtons}>
            <button
              type="button"
              onClick={onStart}
              style={{
                ...styles.startButton,
                width: isMobile ? "100%" : "auto",
                maxWidth: isMobile ? "320px" : undefined,
                minWidth: isMobile ? undefined : "240px",
                padding: isMobile ? "16px 20px" : "16px 24px",
                fontSize: isMobile ? "11px" : "10px",
                letterSpacing: isMobile ? "0.24em" : "0.3em",
              }}
            >
              开始测试
            </button>
            <button
              type="button"
              onClick={onViewAtlas}
              style={{
                ...styles.atlasButton,
                width: isMobile ? "100%" : "auto",
                maxWidth: isMobile ? "320px" : undefined,
                minWidth: isMobile ? undefined : "240px",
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
