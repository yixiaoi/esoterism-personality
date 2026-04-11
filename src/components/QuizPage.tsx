import type { CSSProperties } from "react";

import type { Question } from "../data/questions";
import { useViewport } from "../lib/useViewport";
import type { FeatureKey } from "../lib/scoring";
import { AnswerScale } from "./AnswerScale";
import { ProgressBar } from "./ProgressBar";

type ScaleValue = 0 | 1 | 2 | 3 | 4;

type FeatureAnswerMap = Partial<Record<FeatureKey, ScaleValue>>;
type FilterQuestionId = Extract<Question, { type: "filter" }>["id"];
type FilterAnswerMap = Partial<Record<FilterQuestionId, ScaleValue>>;

interface QuizPageProps {
  answeredCount: number;
  totalQuestionCount: number;
  questions: Question[];
  featureAnswers: FeatureAnswerMap;
  filterAnswers: FilterAnswerMap;
  onFeatureAnswer: (featureId: FeatureKey, value: ScaleValue) => void;
  onFilterAnswer: (filterId: FilterQuestionId, value: ScaleValue) => void;
  onBackHome: () => void;
  onSubmit: () => void;
  showWarning: boolean;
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
    maxWidth: "920px",
    margin: "0 auto",
    padding: "96px 24px 128px",
  },
  header: {
    textAlign: "center" as const,
    marginBottom: "88px",
  },
  backButton: {
    backgroundColor: "transparent",
    border: "none",
    padding: 0,
    marginBottom: "28px",
    cursor: "pointer",
    fontSize: "10px",
    letterSpacing: "0.3em",
    textTransform: "uppercase" as const,
    color: "#b0b0b0",
  },
  eyebrow: {
    fontSize: "10px",
    letterSpacing: "0.4em",
    textTransform: "uppercase" as const,
    color: "#b0b0b0",
    marginBottom: "12px",
  },
  title: {
    fontSize: "34px",
    fontWeight: 300,
    letterSpacing: "0.18em",
    textTransform: "uppercase" as const,
    margin: 0,
  },
  subtitle: {
    fontSize: "13px",
    color: "#777777",
    marginTop: "16px",
    lineHeight: 1.7,
  },
  questionCard: {
    padding: "0 0 72px",
    marginBottom: "72px",
  },
  questionText: {
    fontSize: "24px",
    lineHeight: 1.7,
    marginBottom: "28px",
    textAlign: "center" as const,
    fontWeight: 300,
    color: "#262626",
  },
  footer: {
    marginTop: "120px",
    borderTop: "1px solid #e5e5e5",
    paddingTop: "56px",
    textAlign: "center" as const,
  },
  warning: {
    color: "#b00020",
    fontSize: "11px",
    marginBottom: "20px",
    letterSpacing: "0.2em",
    textTransform: "uppercase" as const,
  },
  submitButton: {
    backgroundColor: "#000000",
    color: "#ffffff",
    border: "none",
    padding: "16px 40px",
    cursor: "pointer",
    fontSize: "11px",
    letterSpacing: "0.3em",
    textTransform: "uppercase" as const,
  },
} satisfies Record<string, CSSProperties>;

export function QuizPage({
  answeredCount,
  totalQuestionCount,
  questions,
  featureAnswers,
  filterAnswers,
  onFeatureAnswer,
  onFilterAnswer,
  onBackHome,
  onSubmit,
  showWarning,
}: QuizPageProps) {
  const { isMobile } = useViewport();

  return (
    <div style={styles.page}>
      <div
        style={{
          ...styles.container,
          padding: isMobile ? "64px 18px 88px" : "96px 24px 128px",
        }}
      >
        <header
          style={{
            ...styles.header,
            marginBottom: isMobile ? "56px" : "88px",
          }}
        >
          <button
            type="button"
            onClick={onBackHome}
            style={{
              ...styles.backButton,
              marginBottom: isMobile ? "18px" : "28px",
              fontSize: isMobile ? "11px" : "10px",
              letterSpacing: isMobile ? "0.18em" : "0.3em",
            }}
          >
            ← 返回首页
          </button>
          <div
            style={{
              ...styles.eyebrow,
              fontSize: isMobile ? "9px" : "10px",
              letterSpacing: isMobile ? "0.18em" : "0.4em",
            }}
          >
            MYSTICISM &amp; esoterism MATCH
          </div>
          <h1
            style={{
              ...styles.title,
              fontSize: isMobile ? "26px" : "34px",
              letterSpacing: isMobile ? "0.1em" : "0.18em",
              lineHeight: isMobile ? 1.4 : 1.2,
            }}
          >
            神秘主义流派匹配测试
          </h1>
          <p
            style={{
              ...styles.subtitle,
              fontSize: isMobile ? "12px" : "13px",
              marginTop: isMobile ? "14px" : "16px",
            }}
          >
            0 = 完全反对，1 = 比较反对，2 = 中立，3 = 比较支持，4 = 完全支持
          </p>
        </header>

        <ProgressBar
          answeredCount={answeredCount}
          totalQuestionCount={totalQuestionCount}
        />

        <section>
          {questions.map((question) => (
            <div
              key={question.id}
              style={{
                ...styles.questionCard,
                padding: isMobile ? "0 0 48px" : "0 0 72px",
                marginBottom: isMobile ? "48px" : "72px",
              }}
            >
              <div
                style={{
                  ...styles.questionText,
                  fontSize: isMobile ? "20px" : "24px",
                  marginBottom: isMobile ? "24px" : "28px",
                }}
              >
                {question.text}
              </div>
              <AnswerScale
                selectedValue={
                  question.type === "feature"
                    ? featureAnswers[question.feature]
                    : filterAnswers[question.id]
                }
                onSelect={(value) =>
                  question.type === "feature"
                    ? onFeatureAnswer(question.feature, value)
                    : onFilterAnswer(question.id, value)
                }
              />
            </div>
          ))}
        </section>

        <div
          style={{
            ...styles.footer,
            marginTop: isMobile ? "72px" : "120px",
            paddingTop: isMobile ? "36px" : "56px",
          }}
        >
          {showWarning ? (
            <div style={styles.warning}>请先完成所有题目。</div>
          ) : null}
          <button
            type="button"
            onClick={onSubmit}
            style={{
              ...styles.submitButton,
              width: isMobile ? "100%" : "auto",
              maxWidth: isMobile ? "320px" : undefined,
              padding: isMobile ? "16px 20px" : "16px 40px",
            }}
          >
            提交并计算结果
          </button>
        </div>
      </div>
    </div>
  );
}
