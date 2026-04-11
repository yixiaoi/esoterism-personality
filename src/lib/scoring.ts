export const FEATURES_HIGH_WEIGHT = [
  "body_as_vessel",
  "plural_divinity",
  "reincarnation",
  "beyond_single_life",
  "solitary_path",
  "boundary_preservation",
  "ancient_authority",
  "source_text",
] as const;

export const FEATURES_MEDIUM_WEIGHT = [
  "ritual",
  "divination",
  "contemplation",
  "discipline",
  "living_nature",
  "inner_direct_access",
  "object_ritual_mediation",
  "teacher_spirit_mediation",
  "spirit_mediumship",
  "everyday_virtue",
  "hypnosis_magnetism",
  "openness",
  "symbolic_interpretation",
  "rational_purification",
  "cosmic_harmony",
  "law_ritual_reliability",
  "embodied_intensity",
  "orthodox_container",
  "transgressive_power",
  "psychological_vs_ontological",
  "layered_cosmos",
  "historical_reconstruction",
  "tradition_specificity",
  "anti_toolbox",
  "alchemical_transformation",
  "silent_emptiness",
  "mathematical_order",
] as const;

export const ALL_FEATURES = [
  ...FEATURES_HIGH_WEIGHT,
  ...FEATURES_MEDIUM_WEIGHT,
] as const;

export type FeatureKey = (typeof ALL_FEATURES)[number];

export type SystemTag = "core" | "strong" | "minor" | "absent" | "reverse";
export type UserAnswer = 0 | 1 | 2 | 3 | 4;
export type UserAttitude = "like" | "neutral" | "dislike";

export type RelationType =
  | "strong_resonance"
  | "medium_resonance"
  | "weak_resonance"
  | "weak_positive"
  | "light_positive"
  | "neutral"
  | "no_relation"
  | "low_friction"
  | "light_negative"
  | "light_conflict"
  | "medium_conflict"
  | "strong_conflict";

export type FilterRiskLevel = 0 | 1 | 2;

export type UserFeatureAnswers = Record<FeatureKey, UserAnswer>;

export interface UserFilters {
  anti_religion: UserAnswer;
  gender_sensitivity: UserAnswer;
  text_strictness: UserAnswer;
}

export interface SystemFilterRisks {
  anti_religion_risk: FilterRiskLevel;
  gender_risk: FilterRiskLevel;
  text_strictness_risk: FilterRiskLevel;
}

export interface SystemData {
  features: Record<FeatureKey, SystemTag>;
  filter_risks: SystemFilterRisks;
}

export type SystemsMap = Record<string, SystemData>;
export type FeatureScores = Record<FeatureKey, number>;

export interface SystemScoreResult {
  raw_total: number;
  normalized_total: number;
  multiplier: number;
  final_total: number;
  feature_scores: FeatureScores;
}

export interface RankedSystemResult extends SystemScoreResult {
  system: string;
}

export interface FeatureImpactSummaryItem {
  feature: FeatureKey;
  score: number;
}

export interface FeatureImpactSummary {
  top_positive: FeatureImpactSummaryItem[];
  top_negative: FeatureImpactSummaryItem[];
}

export interface FeatureContributionExplanation {
  userAttitude: UserAttitude;
  intensity: number;
  relationType: RelationType;
  baseScore: number;
  featureWeight: number;
  finalScore: number;
}

export interface RunningSystemScore extends RankedSystemResult {
  rank: number;
}

export interface RawScoreBounds {
  min_possible: number;
  max_possible: number;
}

export interface NormalizedRunningSystemScore extends RunningSystemScore {
  min_possible: number;
  max_possible: number;
  normalized_raw_total: number;
}

export type QuestionWeightMap = Record<FeatureKey, number>;

export interface WeightedFeatureContributionExplanation
  extends FeatureContributionExplanation {
  questionWeight: number;
  weightedFinalScore: number;
}

export const RELATION_MATRIX: Record<
  UserAttitude,
  Record<SystemTag, RelationType>
> = {
  like: {
    core: "strong_resonance",
    strong: "medium_resonance",
    minor: "weak_resonance",
    absent: "no_relation",
    reverse: "strong_conflict",
  },
  neutral: {
    core: "weak_positive",
    strong: "light_positive",
    minor: "neutral",
    absent: "neutral",
    reverse: "light_negative",
  },
  dislike: {
    core: "strong_conflict",
    strong: "medium_conflict",
    minor: "light_conflict",
    absent: "low_friction",
    reverse: "weak_resonance",
  },
};

export const RELATION_SCORES: Record<RelationType, number> = {
  strong_resonance: 6,
  medium_resonance: 4,
  weak_resonance: 2,
  weak_positive: 1,
  light_positive: 1,
  neutral: 0,
  no_relation: 0,
  low_friction: 1,
  light_negative: -1,
  light_conflict: -2,
  medium_conflict: -4,
  strong_conflict: -6,
};

export function getUserAttitude(answer: UserAnswer): UserAttitude {
  if (answer === 3 || answer === 4) {
    return "like";
  }

  if (answer === 2) {
    return "neutral";
  }

  return "dislike";
}

export function getUserIntensity(answer: UserAnswer): number {
  if (answer === 0 || answer === 4) {
    return 1.25;
  }

  return 1.0;
}

export function getFeatureWeight(featureName: FeatureKey): number {
  if ((FEATURES_HIGH_WEIGHT as readonly string[]).includes(featureName)) {
    return 1.4;
  }

  return 1.0;
}

export function scoreFeature(
  userAnswer: UserAnswer,
  systemTag: SystemTag,
  featureName: FeatureKey,
): number {
  const userAttitude = getUserAttitude(userAnswer);
  const intensity = getUserIntensity(userAnswer);
  const relationType = RELATION_MATRIX[userAttitude][systemTag];
  const baseScore = RELATION_SCORES[relationType];
  const weight = getFeatureWeight(featureName);

  return baseScore * intensity * weight;
}

export function explainFeatureContribution(
  answer: UserAnswer,
  systemTag: SystemTag,
  featureName: FeatureKey,
): FeatureContributionExplanation {
  const userAttitude = getUserAttitude(answer);
  const intensity = getUserIntensity(answer);
  const relationType = RELATION_MATRIX[userAttitude][systemTag];
  const baseScore = RELATION_SCORES[relationType];
  const featureWeight = getFeatureWeight(featureName);
  const finalScore = baseScore * intensity * featureWeight;

  return {
    userAttitude,
    intensity,
    relationType,
    baseScore,
    featureWeight,
    finalScore,
  };
}

export function explainWeightedFeatureContribution(
  answer: UserAnswer,
  systemTag: SystemTag,
  featureName: FeatureKey,
  questionWeight: number,
): WeightedFeatureContributionExplanation {
  const explanation = explainFeatureContribution(answer, systemTag, featureName);
  const weightedFinalScore = explanation.finalScore * questionWeight;

  return {
    ...explanation,
    questionWeight,
    weightedFinalScore,
  };
}

export function convertTextStrictness(
  rawAnswerAcceptReconstruction: UserAnswer,
): UserAnswer {
  return (4 - rawAnswerAcceptReconstruction) as UserAnswer;
}

export function shouldTriggerFilter(userFilterAnswer: UserAnswer): boolean {
  return userFilterAnswer === 4;
}

export function getFilterMultiplier(
  userFilters: UserFilters,
  systemFilterRisks: SystemFilterRisks,
): number {
  let penalty = 0;

  if (shouldTriggerFilter(userFilters.anti_religion)) {
    const risk = systemFilterRisks.anti_religion_risk;
    if (risk === 1) {
      penalty += 0.08;
    } else if (risk === 2) {
      penalty += 0.18;
    }
  }

  if (shouldTriggerFilter(userFilters.gender_sensitivity)) {
    const risk = systemFilterRisks.gender_risk;
    if (risk === 1) {
      penalty += 0.05;
    } else if (risk === 2) {
      penalty += 0.12;
    }
  }

  if (shouldTriggerFilter(userFilters.text_strictness)) {
    const risk = systemFilterRisks.text_strictness_risk;
    if (risk === 1) {
      penalty += 0.08;
    } else if (risk === 2) {
      penalty += 0.18;
    }
  }

  return Math.max(0.65, 1 - penalty);
}

export function scoreSystem(
  userFeatureAnswers: UserFeatureAnswers,
  userFilters: UserFilters,
  systemData: SystemData,
): SystemScoreResult {
  const featureScores = {} as FeatureScores;
  let rawTotal = 0;
  const answeredFeatures = Object.keys(userFeatureAnswers) as FeatureKey[];

  for (const [featureName, userAnswer] of Object.entries(userFeatureAnswers) as [
    FeatureKey,
    UserAnswer,
  ][]) {
    const systemTag = systemData.features[featureName];
    const score = scoreFeature(userAnswer, systemTag, featureName);
    featureScores[featureName] = score;
    rawTotal += score;
  }

  const unitQuestionWeights = Object.fromEntries(
    answeredFeatures.map((featureName) => [featureName, 1]),
  ) as QuestionWeightMap;
  const bounds = getRawScoreBounds(
    systemData,
    answeredFeatures,
    unitQuestionWeights,
  );
  const normalizedTotal = normalizeRawScore(
    rawTotal,
    bounds.min_possible,
    bounds.max_possible,
  );
  const multiplier = getFilterMultiplier(userFilters, systemData.filter_risks);
  const finalTotal = normalizedTotal * multiplier;

  return {
    raw_total: rawTotal,
    normalized_total: normalizedTotal,
    multiplier,
    final_total: finalTotal,
    feature_scores: featureScores,
  };
}

export function rankSystems(
  userFeatureAnswers: UserFeatureAnswers,
  userFilters: UserFilters,
  systems: SystemsMap,
): RankedSystemResult[] {
  const results: RankedSystemResult[] = [];

  for (const [systemName, systemData] of Object.entries(systems)) {
    const scored = scoreSystem(userFeatureAnswers, userFilters, systemData);
    results.push({
      system: systemName,
      raw_total: scored.raw_total,
      normalized_total: scored.normalized_total,
      multiplier: scored.multiplier,
      final_total: scored.final_total,
      feature_scores: scored.feature_scores,
    });
  }

  results.sort((a, b) => b.final_total - a.final_total);
  return results;
}

export function getTop3(results: RankedSystemResult[]): RankedSystemResult[] {
  return results.slice(0, 3);
}

export function getRunningScores(
  userFeatureAnswers: Partial<UserFeatureAnswers>,
  userFilters: UserFilters,
  systems: SystemsMap,
): RunningSystemScore[] {
  const normalizedFeatureAnswers = userFeatureAnswers as UserFeatureAnswers;

  return rankSystems(normalizedFeatureAnswers, userFilters, systems).map(
    (result, index) => ({
      ...result,
      rank: index + 1,
    }),
  );
}

export function getWeightedRunningScores(
  userFeatureAnswers: Partial<UserFeatureAnswers>,
  userFilters: UserFilters,
  systems: SystemsMap,
  questionWeights: QuestionWeightMap,
): RunningSystemScore[] {
  const results: RunningSystemScore[] = [];

  for (const [systemName, systemData] of Object.entries(systems)) {
    const featureScores = {} as FeatureScores;
    let rawTotal = 0;
    const answeredFeatures = Object.keys(userFeatureAnswers) as FeatureKey[];

    for (const [featureName, userAnswer] of Object.entries(userFeatureAnswers) as [
      FeatureKey,
      UserAnswer,
    ][]) {
      const questionWeight = questionWeights[featureName];
      const explained = explainWeightedFeatureContribution(
        userAnswer,
        systemData.features[featureName],
        featureName,
        questionWeight,
      );
      featureScores[featureName] = explained.weightedFinalScore;
      rawTotal += explained.weightedFinalScore;
    }

    const bounds = getRawScoreBounds(
      systemData,
      answeredFeatures,
      questionWeights,
    );
    const normalizedTotal = normalizeRawScore(
      rawTotal,
      bounds.min_possible,
      bounds.max_possible,
    );
    const multiplier = getFilterMultiplier(userFilters, systemData.filter_risks);
    results.push({
      system: systemName,
      raw_total: rawTotal,
      normalized_total: normalizedTotal,
      multiplier,
      final_total: normalizedTotal * multiplier,
      feature_scores: featureScores,
      rank: 0,
    });
  }

  results.sort((a, b) => b.final_total - a.final_total);
  return results.map((result, index) => ({
    ...result,
    rank: index + 1,
  }));
}

export function getRawScoreBounds(
  systemData: SystemData,
  answeredFeatures: FeatureKey[],
  questionWeights: QuestionWeightMap,
): RawScoreBounds {
  let minPossible = 0;
  let maxPossible = 0;

  for (const featureName of answeredFeatures) {
    const systemTag = systemData.features[featureName];
    const questionWeight = questionWeights[featureName];
    const possibleScores: number[] = [0, 1, 2, 3, 4].map((answer) =>
      explainWeightedFeatureContribution(
        answer as UserAnswer,
        systemTag,
        featureName,
        questionWeight,
      ).weightedFinalScore,
    );

    minPossible += Math.min(...possibleScores);
    maxPossible += Math.max(...possibleScores);
  }

  return {
    min_possible: minPossible,
    max_possible: maxPossible,
  };
}

export function normalizeRawScore(
  rawTotal: number,
  _minPossible: number,
  maxPossible: number,
): number {
  if (maxPossible <= 0) {
    return 1;
  }

  return rawTotal / maxPossible;
}

export function getNormalizedWeightedRunningScores(
  userFeatureAnswers: Partial<UserFeatureAnswers>,
  userFilters: UserFilters,
  systems: SystemsMap,
  questionWeights: QuestionWeightMap,
): NormalizedRunningSystemScore[] {
  const answeredFeatures = Object.keys(userFeatureAnswers) as FeatureKey[];
  const weightedScores = getWeightedRunningScores(
    userFeatureAnswers,
    userFilters,
    systems,
    questionWeights,
  );

  const normalized = weightedScores.map((result) => {
    const systemData = systems[result.system];
    const bounds = getRawScoreBounds(systemData, answeredFeatures, questionWeights);

    return {
      ...result,
      min_possible: bounds.min_possible,
      max_possible: bounds.max_possible,
      normalized_raw_total: normalizeRawScore(
        result.raw_total,
        bounds.min_possible,
        bounds.max_possible,
      ),
    };
  });

  normalized.sort((a, b) => b.normalized_raw_total - a.normalized_raw_total);
  return normalized.map((result, index) => ({
    ...result,
    rank: index + 1,
  }));
}

export function summarizeFeatureImpacts(
  featureScores: FeatureScores,
  topN = 5,
): FeatureImpactSummary {
  const sortedItems = (Object.entries(featureScores) as [FeatureKey, number][])
    .sort((a, b) => b[1] - a[1]);

  const topPositive = sortedItems
    .slice(0, topN)
    .map(([feature, score]) => ({ feature, score }));

  const topNegative = [...sortedItems]
    .sort((a, b) => a[1] - b[1])
    .slice(0, topN)
    .map(([feature, score]) => ({ feature, score }));

  return {
    top_positive: topPositive,
    top_negative: topNegative,
  };
}
