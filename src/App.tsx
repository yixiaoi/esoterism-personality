import { useEffect, useMemo, useRef, useState } from "react";

import {
  FILTER_QUESTIONS,
  FEATURE_QUESTIONS,
  type Question,
} from "./data/questions";
import { systems } from "./data/systems";
import { HomePage } from "./components/HomePage";
import { QuizPage } from "./components/QuizPage";
import { ResultPage } from "./components/ResultPage";
import {
  buildResultViewModels,
  type ResultViewModel,
} from "./lib/resultHelpers";
import {
  convertTextStrictness,
  rankSystems,
  type FeatureKey,
  type UserFeatureAnswers,
  type UserFilters,
} from "./lib/scoring";
import { systemsMap } from "./data/systems";
import {
  initializeAnalytics,
  trackLandingPageVisit,
  trackQuizCompleted,
} from "./lib/analytics";

type PageState = "home" | "quiz" | "loading" | "result";
type FeatureAnswerState = Partial<UserFeatureAnswers>;
type FilterQuestionId = (typeof FILTER_QUESTIONS)[number]["id"];
type FilterAnswerState = Partial<Record<FilterQuestionId, 0 | 1 | 2 | 3 | 4>>;

function shuffleArray<T>(items: T[]): T[] {
  const next = [...items];

  for (let index = next.length - 1; index > 0; index -= 1) {
    const swapIndex = Math.floor(Math.random() * (index + 1));
    [next[index], next[swapIndex]] = [next[swapIndex], next[index]];
  }

  return next;
}

export default function App() {
  const hasTrackedVisitRef = useRef(false);
  const [page, setPage] = useState<PageState>("home");
  const [featureAnswers, setFeatureAnswers] = useState<FeatureAnswerState>({});
  const [filterAnswers, setFilterAnswers] = useState<FilterAnswerState>({});
  const [questions, setQuestions] = useState<Question[]>(() =>
    shuffleArray([...FEATURE_QUESTIONS, ...FILTER_QUESTIONS]),
  );
  const [showWarning, setShowWarning] = useState(false);
  const [results, setResults] = useState<ResultViewModel[]>([]);
  const [activeViewId, setActiveViewId] = useState<string | null>(null);

  const totalQuestionCount = FEATURE_QUESTIONS.length + FILTER_QUESTIONS.length;
  const answeredCount =
    Object.keys(featureAnswers).length + Object.keys(filterAnswers).length;

  const systemNameMap = useMemo(
    () => Object.fromEntries(systems.map((system) => [system.id, system.name])),
    [],
  );

  useEffect(() => {
    initializeAnalytics();

    if (!hasTrackedVisitRef.current) {
      trackLandingPageVisit();
      hasTrackedVisitRef.current = true;
    }
  }, []);

  const handleFeatureAnswer = (
    featureId: FeatureKey,
    value: 0 | 1 | 2 | 3 | 4,
  ) => {
    setFeatureAnswers((prev) => ({
      ...prev,
      [featureId]: value,
    }));
    setShowWarning(false);
  };

  const handleFilterAnswer = (
    filterId: FilterQuestionId,
    value: 0 | 1 | 2 | 3 | 4,
  ) => {
    setFilterAnswers((prev) => ({
      ...prev,
      [filterId]: value,
    }));
    setShowWarning(false);
  };

  const handleSubmit = () => {
    if (answeredCount !== totalQuestionCount) {
      setShowWarning(true);
      return;
    }

    setPage("loading");

    window.setTimeout(() => {
      const normalizedFeatureAnswers = featureAnswers as UserFeatureAnswers;
      const normalizedFilterAnswers: UserFilters = {
        anti_religion: filterAnswers.anti_religion as 0 | 1 | 2 | 3 | 4,
        gender_sensitivity: filterAnswers.gender_sensitivity as 0 | 1 | 2 | 3 | 4,
        text_strictness: convertTextStrictness(
          filterAnswers.accept_reconstruction as 0 | 1 | 2 | 3 | 4,
        ),
      };

      const ranked = rankSystems(
        normalizedFeatureAnswers,
        normalizedFilterAnswers,
        systemsMap,
      );
      const viewModels = buildResultViewModels(ranked, 4);

      setResults(viewModels);
      setActiveViewId(viewModels[0]?.id ?? null);
      setPage("result");
      trackQuizCompleted();
      window.scrollTo({ top: 0, behavior: "smooth" });
    }, 1200);
  };

  const handleSwitchView = (id: string) => {
    setActiveViewId(id);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const resetQuizState = () => {
    setFeatureAnswers({});
    setFilterAnswers({});
    setQuestions(shuffleArray([...FEATURE_QUESTIONS, ...FILTER_QUESTIONS]));
    setShowWarning(false);
    setResults([]);
    setActiveViewId(null);
  };

  const handleStart = () => {
    resetQuizState();
    setPage("quiz");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleBackHome = () => {
    resetQuizState();
    setPage("home");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleRestart = () => {
    handleStart();
  };

  if (page === "loading") {
    return (
      <div
        style={{
          minHeight: "100vh",
          backgroundColor: "#ffffff",
          color: "#000000",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          fontFamily:
            '-apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif',
        }}
      >
        <style>{`@keyframes spin { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }`}</style>
        <div
          style={{
            width: "32px",
            height: "32px",
            border: "1px solid #e5e5e5",
            borderTopColor: "#000000",
            borderRadius: "999px",
            animation: "spin 0.9s linear infinite",
            marginBottom: "16px",
          }}
        />
        <p
          style={{
            fontSize: "11px",
            letterSpacing: "0.4em",
            textTransform: "uppercase",
            color: "#666666",
          }}
        >
          正在解析流派共鸣...
        </p>
      </div>
    );
  }

  if (page === "result") {
    return (
      <ResultPage
        results={results}
        activeViewId={activeViewId}
        systemNameMap={systemNameMap}
        onSwitchView={handleSwitchView}
        onRestart={handleRestart}
      />
    );
  }

  if (page === "home") {
    return <HomePage onStart={handleStart} />;
  }

  return (
    <QuizPage
      answeredCount={answeredCount}
      totalQuestionCount={totalQuestionCount}
      questions={questions}
      featureAnswers={featureAnswers}
      filterAnswers={filterAnswers}
      onFeatureAnswer={handleFeatureAnswer}
      onFilterAnswer={handleFilterAnswer}
      onBackHome={handleBackHome}
      onSubmit={handleSubmit}
      showWarning={showWarning}
    />
  );
}
