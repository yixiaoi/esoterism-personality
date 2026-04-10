import type { CSSProperties } from "react";

import { FILTER_QUESTIONS, FEATURE_QUESTIONS } from "../data/questions";
import { FEATURE_LABELS } from "../lib/featureMap";
import type { FeatureKey } from "../lib/scoring";
import { AnswerScale } from "./AnswerScale";
import { ProgressBar } from "./ProgressBar";

type ScaleValue = 0 | 1 | 2 | 3 | 4;

type FeatureAnswerMap = Partial<Record<FeatureKey, ScaleValue>>;
type FilterQuestionId = (typeof FILTER_QUESTIONS)[number]["id"];
type FilterAnswerMap = Partial<Record<FilterQuestionId, ScaleValue>>;

interface QuizPageProps {
  answeredCount: number;
  totalQuestionCount: number;
  featureAnswers: FeatureAnswerMap;
  filterAnswers: FilterAnswerMap;
  onFeatureAnswer: (featureId: FeatureKey, value: ScaleValue) => void;
  onFilterAnswer: (filterId: FilterQuestionId, value: ScaleValue) => void;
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
  sectionTitle: {
    fontSize: "10px",
    letterSpacing: "0.32em",
    textTransform: "uppercase" as const,
    color: "#b0b0b0",
    margin: "0 0 28px",
    textAlign: "center" as const,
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
  featureAnswers,
  filterAnswers,
  onFeatureAnswer,
  onFilterAnswer,
  onSubmit,
  showWarning,
}: QuizPageProps) {
  return (
    <div style={styles.page}>
      <div style={styles.container}>
        <header style={styles.header}>
          <div style={styles.eyebrow}>Mysticism System Match</div>
          <h1 style={styles.title}>神秘主义流派匹配测试</h1>
          <p style={styles.subtitle}>
            使用 0 到 4 的五点量表完成全部题目。
            <br />
            0 = 完全反对，1 = 比较反对，2 = 中立，3 = 比较支持，4 = 完全支持
          </p>
        </header>

        <ProgressBar
          answeredCount={answeredCount}
          totalQuestionCount={totalQuestionCount}
        />

        <section>
          <h2 style={styles.sectionTitle}>主匹配题</h2>
          {FEATURE_QUESTIONS.map((question, index) => (
            <div key={question.id} style={styles.questionCard}>
              <div
                style={{
                  color: "#b0b0b0",
                  fontSize: "10px",
                  marginBottom: "22px",
                  textAlign: "center",
                  letterSpacing: "0.22em",
                  textTransform: "uppercase",
                }}
              >
                {index + 1}. {FEATURE_LABELS[question.feature]}
              </div>
              <div style={styles.questionText}>{question.text}</div>
              <AnswerScale
                selectedValue={featureAnswers[question.feature]}
                onSelect={(value) => onFeatureAnswer(question.feature, value)}
              />
            </div>
          ))}
        </section>

        <section>
          <h2 style={styles.sectionTitle}>过滤题</h2>
          {FILTER_QUESTIONS.map((question, index) => (
            <div key={question.id} style={styles.questionCard}>
              <div
                style={{
                  color: "#b0b0b0",
                  fontSize: "10px",
                  marginBottom: "22px",
                  textAlign: "center",
                  letterSpacing: "0.22em",
                  textTransform: "uppercase",
                }}
              >
                F{index + 1}. {question.id}
              </div>
              <div style={styles.questionText}>{question.text}</div>
              <AnswerScale
                selectedValue={filterAnswers[question.id]}
                onSelect={(value) => onFilterAnswer(question.id, value)}
              />
            </div>
          ))}
        </section>

        <div style={styles.footer}>
          {showWarning ? (
            <div style={styles.warning}>请先完成所有题目。</div>
          ) : null}
          <button type="button" onClick={onSubmit} style={styles.submitButton}>
            提交并计算结果
          </button>
        </div>
      </div>
    </div>
  );
}
