import { RESULT_DETAILS_BY_NAME } from "../../resultText";
import type { ResourceGuide } from "../../resultText";
import { systems } from "../data/systems";
import { FEATURE_LABELS } from "./featureMap";
import type { FeatureKey, FeatureScores, RankedSystemResult } from "./scoring";

export type ResultViewModel = {
  id: string;
  title: string;
  subtitle?: string;
  image?: string;
  matchScore: number;
  rank: number;
  introductionQuote: string;
  highlightedQuote: string;
  shortSummary: string;
  longDescription: string;
  resources: string[];
  resourceGuide?: ResourceGuide;
  resonanceWords: string[];
};

export function getTopResonanceWords(
  featureScores: FeatureScores,
  topN = 3,
): string[] {
  return (Object.entries(featureScores) as [FeatureKey, number][])
    .sort((a, b) => b[1] - a[1])
    .slice(0, topN)
    .map(([feature]) => FEATURE_LABELS[feature]);
}

function getMatchScore(
  result: RankedSystemResult,
  allResults: RankedSystemResult[],
): number {
  const totals = allResults.map((item) => item.final_total);
  const min = Math.min(...totals);
  const max = Math.max(...totals);
  const ceiling = getScoreCeiling(allResults);

  if (max === min) {
    return ceiling;
  }

  return Math.round(((result.final_total - min) / (max - min)) * ceiling);
}

function getScoreCeiling(allResults: RankedSystemResult[]): number {
  const seed = allResults.reduce((acc, item, index) => {
    const scaled = Math.round(item.final_total * 100);
    return acc + scaled * (index + 1) + item.system.length;
  }, 0);

  return 95 + (Math.abs(seed) % 4);
}

export function buildResultViewModels(
  rankedResults: RankedSystemResult[],
  topN = 4,
): ResultViewModel[] {
  const topResults = rankedResults.slice(0, topN);

  return topResults.map((result, index) => {
    const system = systems.find((item) => item.id === result.system);
    const detail = system ? RESULT_DETAILS_BY_NAME[system.name] : undefined;

    return {
      id: result.system,
      title: system?.name ?? result.system,
      subtitle: system?.era,
      image: detail?.image,
      matchScore: getMatchScore(result, rankedResults),
      rank: index + 1,
      introductionQuote:
        detail?.introductionQuote ??
        `${system?.name ?? result.system} 与你的当前画像存在明显共鸣。`,
      highlightedQuote:
        detail?.highlightedQuote ??
        `${system?.name ?? result.system} 与你的当前画像存在明显共鸣。`,
      shortSummary:
        detail?.shortSummary ?? `${system?.name ?? result.system} 与你的当前画像存在明显共鸣。`,
      longDescription:
        detail?.longDescription ?? detail?.shortSummary ?? "",
      resources: detail?.resources ?? [],
      resourceGuide: detail?.resourceGuide,
      resonanceWords: getTopResonanceWords(result.feature_scores, 3),
    };
  });
}
