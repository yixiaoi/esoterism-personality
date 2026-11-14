import type { FeatureKey, UserFeatureAnswers } from "./scoring";

const axes: ReadonlyArray<{
  label: string;
  features: readonly FeatureKey[];
  reverseFeature?: FeatureKey;
}> = [
  { label: "仪式", features: ["ritual", "object_ritual_mediation"] },
  { label: "术法", features: ["divination", "hypnosis_magnetism", "spirit_mediumship"] },
  { label: "内修", features: ["contemplation", "inner_direct_access", "silent_emptiness"] },
  { label: "转化", features: ["alchemical_transformation", "psychological_vs_ontological"] },
  { label: "身体", features: ["body_as_vessel", "embodied_intensity"] },
  { label: "自然", features: ["living_nature"] },
  {
    label: "灵性",
    features: ["rational_purification", "spirit_mediumship", "hypnosis_magnetism"],
    reverseFeature: "rational_purification",
  },
  { label: "多元神性", features: ["plural_divinity"] },
  { label: "层级宇宙", features: ["layered_cosmos"] },
  {
    label: "传统",
    features: [
      "law_ritual_reliability",
      "orthodox_container",
      "tradition_specificity",
      "boundary_preservation",
    ],
  },
  { label: "古老", features: ["ancient_authority"] },
  { label: "自主修行", features: ["solitary_path"] },
  { label: "开放", features: ["openness"] },
];

export interface PreferenceScore {
  label: string;
  score: number;
}

export function getPreferenceScores(answers: UserFeatureAnswers): PreferenceScore[] {
  return axes.map(({ label, features, reverseFeature }) => {
    const sum = features.reduce((total, feature) => {
      const answer = answers[feature];
      return total + (feature === reverseFeature ? 4 - answer : answer);
    }, 0);
    return { label, score: Math.round((sum / features.length) * 25) };
  });
}
