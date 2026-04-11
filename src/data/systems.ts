import type {
  FeatureKey,
  FilterRiskLevel,
  SystemData,
  SystemFilterRisks,
  SystemsMap,
  SystemTag,
} from "../lib/scoring";

export interface StructuredSystem {
  id: string;
  name: string;
  era: string;
  features: Record<FeatureKey, SystemTag>;
  filterRisks: SystemFilterRisks;
}

type RawDimensionValue = 0 | 1 | 2 | 3 | 4;

interface RawSystemInput {
  id: string;
  name: string;
  era: string;
  dimensions: Record<DimensionCode, RawDimensionValue>;
  rawFilterRisks: {
    anti_religion: RawDimensionValue;
    gender_sensitivity: RawDimensionValue;
    text_strictness: RawDimensionValue;
  };
}

type DimensionCode =
  | "D1"
  | "D2"
  | "D3"
  | "D4"
  | "D5"
  | "D6"
  | "D7"
  | "D8"
  | "D9"
  | "D10"
  | "D11"
  | "D12"
  | "D13"
  | "D14"
  | "D15"
  | "D16"
  | "D17"
  | "D18"
  | "D19"
  | "D20"
  | "D21"
  | "D22"
  | "D23"
  | "D24"
  | "D25"
  | "D26"
  | "D27"
  | "D28"
  | "D29"
  | "D30"
  | "D31"
  | "D32"
  | "D33"
  | "D34"
  | "D35"
  | "D36"
  | "D37"
  | "D38"
  | "D39"
  | "D40"
  | "D41"
  | "D42"
  | "D43";

// D 编号到 feature key 的映射关系：
// D1  -> ritual
// D2  -> divination
// D3  -> contemplation
// D4  -> discipline
// D5  -> living_nature
// D7  -> body_as_vessel
// D8  -> inner_direct_access
// D9  -> object_ritual_mediation
// D10 -> teacher_spirit_mediation
// D13 -> plural_divinity
// D15 -> reincarnation
// D16 -> beyond_single_life
// D17 -> ancient_authority
// D18 -> source_text
// D20 -> openness
// D21 -> symbolic_interpretation
// D23 -> solitary_path
// D25 -> boundary_preservation
// D26 -> rational_purification
// D27 -> cosmic_harmony
// D28 -> law_ritual_reliability
// D29 -> embodied_intensity
// D30 -> orthodox_container
// D31 -> transgressive_power
// D32 -> psychological_vs_ontological
// D34 -> layered_cosmos
// D35 -> historical_reconstruction
// D36 -> tradition_specificity
// D37 -> anti_toolbox
// D38 -> alchemical_transformation
// D39 -> silent_emptiness
// D40 -> mathematical_order
// D41 -> spirit_mediumship
// D42 -> everyday_virtue
// D43 -> hypnosis_magnetism
export const DIMENSION_TO_FEATURE: Partial<Record<DimensionCode, FeatureKey>> = {
  D1: "ritual",
  D2: "divination",
  D3: "contemplation",
  D4: "discipline",
  D5: "living_nature",
  D7: "body_as_vessel",
  D8: "inner_direct_access",
  D9: "object_ritual_mediation",
  D10: "teacher_spirit_mediation",
  D13: "plural_divinity",
  D15: "reincarnation",
  D16: "beyond_single_life",
  D17: "ancient_authority",
  D18: "source_text",
  D20: "openness",
  D21: "symbolic_interpretation",
  D23: "solitary_path",
  D25: "boundary_preservation",
  D26: "rational_purification",
  D27: "cosmic_harmony",
  D28: "law_ritual_reliability",
  D29: "embodied_intensity",
  D30: "orthodox_container",
  D31: "transgressive_power",
  D32: "psychological_vs_ontological",
  D34: "layered_cosmos",
  D35: "historical_reconstruction",
  D36: "tradition_specificity",
  D37: "anti_toolbox",
  D38: "alchemical_transformation",
  D39: "silent_emptiness",
  D40: "mathematical_order",
  D41: "spirit_mediumship",
  D42: "everyday_virtue",
  D43: "hypnosis_magnetism",
};

export function mapDimensionValueToSystemTag(
  value: RawDimensionValue,
): SystemTag {
  if (value === 0) {
    return "reverse";
  }
  if (value === 1) {
    return "absent";
  }
  if (value === 2) {
    return "minor";
  }
  if (value === 3) {
    return "strong";
  }
  return "core";
}

export function compressFilterRisk(
  value: RawDimensionValue,
): FilterRiskLevel {
  if (value <= 1) {
    return 0;
  }
  if (value <= 3) {
    return 1;
  }
  return 2;
}

export function buildFeatures(
  dimensions: Record<DimensionCode, RawDimensionValue>,
): Record<FeatureKey, SystemTag> {
  const features = {} as Record<FeatureKey, SystemTag>;

  for (const [dimensionCode, featureKey] of Object.entries(
    DIMENSION_TO_FEATURE,
  ) as [DimensionCode, FeatureKey][]) {
    features[featureKey] = mapDimensionValueToSystemTag(
      dimensions[dimensionCode],
    );
  }

  return features;
}

export function buildFilterRisks(
  rawFilterRisks: RawSystemInput["rawFilterRisks"],
): SystemFilterRisks {
  return {
    anti_religion_risk: compressFilterRisk(rawFilterRisks.anti_religion),
    gender_risk: compressFilterRisk(rawFilterRisks.gender_sensitivity),
    text_strictness_risk: compressFilterRisk(rawFilterRisks.text_strictness),
  };
}

export function buildStructuredSystem(input: RawSystemInput): StructuredSystem {
  return {
    id: input.id,
    name: input.name,
    era: input.era,
    features: buildFeatures(input.dimensions),
    filterRisks: buildFilterRisks(input.rawFilterRisks),
  };
}

const RAW_SYSTEMS: RawSystemInput[] = [
  {
    id: "pythagoreanism",
    name: "毕达哥拉斯主义",
    era: "古典古代",
    dimensions: { D1: 3, D2: 1, D3: 3, D4: 4, D5: 3, D6: 4, D7: 1, D8: 2, D9: 3, D10: 3, D11: 3, D12: 4, D13: 1, D14: 3, D15: 4, D16: 3, D17: 4, D18: 3, D19: 4, D20: 0, D21: 4, D22: 4, D23: 0, D24: 2, D25: 3, D26: 4, D27: 2, D28: 4, D29: 0, D30: 0, D31: 0, D32: 0, D33: 1, D34: 3, D35: 3, D36: 4, D37: 4, D38: 3, D39: 1, D40: 4, D41: 0, D42: 1, D43: 0 },
    rawFilterRisks: { anti_religion: 1, gender_sensitivity: 1, text_strictness: 2 },
  },
  {
    id: "neoplatonism",
    name: "新柏拉图主义",
    era: "晚期古代",
    dimensions: { D1: 3, D2: 1, D3: 4, D4: 4, D5: 4, D6: 4, D7: 1, D8: 3, D9: 3, D10: 2, D11: 4, D12: 2, D13: 1, D14: 4, D15: 1, D16: 4, D17: 4, D18: 4, D19: 4, D20: 1, D21: 3, D22: 3, D23: 2, D24: 4, D25: 1, D26: 4, D27: 2, D28: 2, D29: 0, D30: 0, D31: 0, D32: 0, D33: 0, D34: 4, D35: 2, D36: 2, D37: 4, D38: 2, D39: 4, D40: 1, D41: 0, D42: 1, D43: 0 },
    rawFilterRisks: { anti_religion: 1, gender_sensitivity: 2, text_strictness: 1 },
  },
  {
    id: "late_hermeticism",
    name: "晚古赫尔墨斯主义",
    era: "晚期古代",
    dimensions: { D1: 4, D2: 3, D3: 3, D4: 2, D5: 4, D6: 2, D7: 3, D8: 3, D9: 4, D10: 4, D11: 4, D12: 2, D13: 2, D14: 3, D15: 1, D16: 4, D17: 4, D18: 4, D19: 4, D20: 2, D21: 4, D22: 4, D23: 1, D24: 4, D25: 1, D26: 1, D27: 2, D28: 2, D29: 1, D30: 0, D31: 1, D32: 0, D33: 1, D34: 4, D35: 2, D36: 2, D37: 3, D38: 2, D39: 0, D40: 1, D41: 1, D42: 1, D43: 1 },
    rawFilterRisks: { anti_religion: 2, gender_sensitivity: 0, text_strictness: 2 },
  },
  {
    id: "gnosticism",
    name: "诺斯替主义",
    era: "晚期古代",
    dimensions: { D1: 2, D2: 0, D3: 4, D4: 4, D5: 0, D6: 4, D7: 0, D8: 4, D9: 1, D10: 4, D11: 1, D12: 4, D13: 2, D14: 4, D15: 1, D16: 4, D17: 3, D18: 3, D19: 4, D20: 0, D21: 4, D22: 3, D23: 1, D24: 1, D25: 4, D26: 0, D27: 4, D28: 1, D29: 0, D30: 0, D31: 0, D32: 0, D33: 0, D34: 4, D35: 1, D36: 1, D37: 3, D38: 1, D39: 0, D40: 0, D41: 0, D42: 0, D43: 0 },
    rawFilterRisks: { anti_religion: 3, gender_sensitivity: 1, text_strictness: 2 },
  },
  {
    id: "early_jewish_mysticism",
    name: "早期犹太冥契主义",
    era: "晚期古代",
    dimensions: { D1: 4, D2: 1, D3: 2, D4: 4, D5: 1, D6: 1, D7: 4, D8: 1, D9: 4, D10: 4, D11: 2, D12: 1, D13: 1, D14: 4, D15: 1, D16: 4, D17: 4, D18: 4, D19: 4, D20: 0, D21: 4, D22: 4, D23: 0, D24: 0, D25: 4, D26: 1, D27: 2, D28: 4, D29: 2, D30: 4, D31: 0, D32: 0, D33: 0, D34: 4, D35: 4, D36: 4, D37: 4, D38: 2, D39: 0, D40: 1, D41: 1, D42: 1, D43: 0 },
    rawFilterRisks: { anti_religion: 4, gender_sensitivity: 3, text_strictness: 1 },
  },
  {
    id: "early_christian_mysticism",
    name: "早期基督教冥契主义",
    era: "晚期古代",
    dimensions: { D1: 4, D2: 0, D3: 3, D4: 3, D5: 1, D6: 1, D7: 4, D8: 3, D9: 4, D10: 4, D11: 3, D12: 1, D13: 0, D14: 4, D15: 1, D16: 4, D17: 4, D18: 4, D19: 3, D20: 1, D21: 3, D22: 4, D23: 2, D24: 0, D25: 4, D26: 2, D27: 1, D28: 3, D29: 2, D30: 4, D31: 0, D32: 0, D33: 0, D34: 2, D35: 3, D36: 4, D37: 4, D38: 2, D39: 1, D40: 0, D41: 0, D42: 4, D43: 0 },
    rawFilterRisks: { anti_religion: 4, gender_sensitivity: 3, text_strictness: 1 },
  },
  {
    id: "sufism",
    name: "苏菲主义",
    era: "中世纪至近代",
    dimensions: { D1: 3, D2: 0, D3: 4, D4: 4, D5: 3, D6: 1, D7: 3, D8: 4, D9: 2, D10: 4, D11: 4, D12: 0, D13: 0, D14: 4, D15: 1, D16: 4, D17: 4, D18: 4, D19: 4, D20: 2, D21: 4, D22: 4, D23: 1, D24: 2, D25: 3, D26: 1, D27: 1, D28: 4, D29: 1, D30: 4, D31: 0, D32: 0, D33: 0, D34: 3, D35: 3, D36: 4, D37: 4, D38: 2, D39: 2, D40: 0, D41: 0, D42: 3, D43: 0 },
    rawFilterRisks: { anti_religion: 4, gender_sensitivity: 2, text_strictness: 0 },
  },
  {
    id: "kabbalah",
    name: "卡巴拉",
    era: "中世纪",
    dimensions: { D1: 4, D2: 1, D3: 3, D4: 4, D5: 3, D6: 1, D7: 4, D8: 2, D9: 4, D10: 4, D11: 4, D12: 1, D13: 2, D14: 3, D15: 1, D16: 4, D17: 4, D18: 4, D19: 4, D20: 1, D21: 4, D22: 4, D23: 0, D24: 1, D25: 4, D26: 2, D27: 0, D28: 4, D29: 2, D30: 4, D31: 0, D32: 0, D33: 1, D34: 4, D35: 3, D36: 4, D37: 4, D38: 2, D39: 0, D40: 3, D41: 0, D42: 3, D43: 0 },
    rawFilterRisks: { anti_religion: 4, gender_sensitivity: 2, text_strictness: 1 },
  },
  {
    id: "medieval_christian_mysticism",
    name: "中世纪基督教冥契主义",
    era: "中世纪",
    dimensions: { D1: 3, D2: 0, D3: 4, D4: 4, D5: 1, D6: 3, D7: 2, D8: 3, D9: 4, D10: 4, D11: 3, D12: 1, D13: 0, D14: 3, D15: 1, D16: 4, D17: 4, D18: 4, D19: 3, D20: 1, D21: 4, D22: 4, D23: 2, D24: 0, D25: 4, D26: 3, D27: 2, D28: 2, D29: 1, D30: 4, D31: 0, D32: 0, D33: 0, D34: 3, D35: 2, D36: 4, D37: 4, D38: 2, D39: 4, D40: 0, D41: 0, D42: 3, D43: 0 },
    rawFilterRisks: { anti_religion: 4, gender_sensitivity: 3, text_strictness: 1 },
  },
  {
    id: "female_mysticism",
    name: "女性冥契主义",
    era: "中世纪至近代",
    dimensions: { D1: 3, D2: 0, D3: 4, D4: 4, D5: 4, D6: 1, D7: 4, D8: 4, D9: 4, D10: 3, D11: 3, D12: 1, D13: 0, D14: 4, D15: 1, D16: 4, D17: 3, D18: 3, D19: 3, D20: 2, D21: 4, D22: 2, D23: 3, D24: 0, D25: 3, D26: 0, D27: 0, D28: 1, D29: 4, D30: 3, D31: 1, D32: 0, D33: 1, D34: 1, D35: 1, D36: 3, D37: 4, D38: 1, D39: 0, D40: 0, D41: 0, D42: 2, D43: 0 },
    rawFilterRisks: { anti_religion: 4, gender_sensitivity: 0, text_strictness: 1 },
  },
  {
    id: "renaissance_hermeticism",
    name: "文艺复兴赫尔墨斯主义",
    era: "文艺复兴",
    dimensions: { D1: 3, D2: 4, D3: 3, D4: 2, D5: 4, D6: 0, D7: 3, D8: 2, D9: 4, D10: 3, D11: 4, D12: 1, D13: 2, D14: 3, D15: 1, D16: 3, D17: 4, D18: 4, D19: 4, D20: 3, D21: 4, D22: 2, D23: 3, D24: 4, D25: 1, D26: 3, D27: 0, D28: 2, D29: 0, D30: 2, D31: 0, D32: 0, D33: 1, D34: 3, D35: 1, D36: 1, D37: 2, D38: 2, D39: 0, D40: 1, D41: 0, D42: 1, D43: 0 },
    rawFilterRisks: { anti_religion: 3, gender_sensitivity: 3, text_strictness: 4 },
  },
  {
    id: "christian_kabbalah",
    name: "基督教卡巴拉",
    era: "文艺复兴至近代早期",
    dimensions: { D1: 4, D2: 2, D3: 3, D4: 2, D5: 3, D6: 0, D7: 2, D8: 2, D9: 4, D10: 3, D11: 3, D12: 1, D13: 1, D14: 3, D15: 2, D16: 3, D17: 4, D18: 4, D19: 4, D20: 2, D21: 4, D22: 2, D23: 2, D24: 4, D25: 2, D26: 3, D27: 1, D28: 3, D29: 0, D30: 3, D31: 0, D32: 0, D33: 0, D34: 4, D35: 2, D36: 1, D37: 2, D38: 2, D39: 0, D40: 3, D41: 0, D42: 2, D43: 0 },
    rawFilterRisks: { anti_religion: 4, gender_sensitivity: 3, text_strictness: 3 },
  },
  {
    id: "paracelsianism",
    name: "帕拉塞尔苏斯主义",
    era: "近代早期",
    dimensions: { D1: 4, D2: 2, D3: 2, D4: 2, D5: 4, D6: 0, D7: 4, D8: 2, D9: 4, D10: 3, D11: 3, D12: 1, D13: 1, D14: 3, D15: 1, D16: 3, D17: 2, D18: 2, D19: 4, D20: 3, D21: 4, D22: 1, D23: 4, D24: 3, D25: 1, D26: 1, D27: 0, D28: 0, D29: 1, D30: 0, D31: 1, D32: 0, D33: 2, D34: 2, D35: 0, D36: 1, D37: 3, D38: 4, D39: 0, D40: 0, D41: 0, D42: 1, D43: 1 },
    rawFilterRisks: { anti_religion: 2, gender_sensitivity: 2, text_strictness: 3 },
  },
  {
    id: "rosicrucianism",
    name: "玫瑰十字会",
    era: "近代早期",
    dimensions: { D1: 4, D2: 2, D3: 2, D4: 3, D5: 3, D6: 0, D7: 4, D8: 2, D9: 4, D10: 4, D11: 3, D12: 1, D13: 1, D14: 3, D15: 1, D16: 4, D17: 4, D18: 3, D19: 4, D20: 2, D21: 4, D22: 4, D23: 1, D24: 4, D25: 2, D26: 2, D27: 1, D28: 2, D29: 0, D30: 1, D31: 0, D32: 0, D33: 0, D34: 2, D35: 1, D36: 1, D37: 4, D38: 4, D39: 0, D40: 1, D41: 0, D42: 1, D43: 1 },
    rawFilterRisks: { anti_religion: 2, gender_sensitivity: 2, text_strictness: 4 },
  },
  {
    id: "christian_theosophy",
    name: "基督教神智学",
    era: "近代早期",
    dimensions: { D1: 2, D2: 0, D3: 4, D4: 3, D5: 4, D6: 1, D7: 3, D8: 4, D9: 1, D10: 2, D11: 3, D12: 2, D13: 1, D14: 4, D15: 1, D16: 4, D17: 3, D18: 2, D19: 4, D20: 3, D21: 4, D22: 1, D23: 4, D24: 3, D25: 1, D26: 1, D27: 0, D28: 1, D29: 1, D30: 1, D31: 0, D32: 0, D33: 0, D34: 4, D35: 1, D36: 3, D37: 4, D38: 3, D39: 1, D40: 1, D41: 0, D42: 2, D43: 0 },
    rawFilterRisks: { anti_religion: 3, gender_sensitivity: 1, text_strictness: 1 },
  },
  {
    id: "freemasonry",
    name: "共济会",
    era: "近代",
    dimensions: { D1: 4, D2: 0, D3: 2, D4: 3, D5: 1, D6: 0, D7: 2, D8: 1, D9: 4, D10: 3, D11: 2, D12: 3, D13: 0, D14: 3, D15: 1, D16: 2, D17: 4, D18: 3, D19: 4, D20: 2, D21: 4, D22: 4, D23: 1, D24: 4, D25: 1, D26: 3, D27: 1, D28: 4, D29: 0, D30: 1, D31: 0, D32: 1, D33: 0, D34: 3, D35: 2, D36: 1, D37: 3, D38: 4, D39: 0, D40: 4, D41: 0, D42: 3, D43: 0 },
    rawFilterRisks: { anti_religion: 1, gender_sensitivity: 4, text_strictness: 3 },
  },
  {
    id: "swedenborgianism",
    name: "斯威登堡主义",
    era: "近代",
    dimensions: { D1: 1, D2: 0, D3: 4, D4: 2, D5: 4, D6: 0, D7: 4, D8: 4, D9: 1, D10: 4, D11: 3, D12: 2, D13: 0, D14: 3, D15: 1, D16: 4, D17: 3, D18: 4, D19: 4, D20: 3, D21: 4, D22: 1, D23: 4, D24: 4, D25: 1, D26: 1, D27: 0, D28: 2, D29: 1, D30: 0, D31: 1, D32: 0, D33: 2, D34: 4, D35: 1, D36: 3, D37: 4, D38: 1, D39: 0, D40: 0, D41: 2, D42: 4, D43: 1 },
    rawFilterRisks: { anti_religion: 3, gender_sensitivity: 1, text_strictness: 2 },
  },
  {
    id: "animal_magnetism",
    name: "动物磁气",
    era: "近代",
    dimensions: { D1: 4, D2: 2, D3: 1, D4: 1, D5: 4, D6: 0, D7: 4, D8: 1, D9: 4, D10: 3, D11: 3, D12: 1, D13: 0, D14: 4, D15: 1, D16: 2, D17: 1, D18: 1, D19: 3, D20: 4, D21: 2, D22: 2, D23: 4, D24: 3, D25: 0, D26: 2, D27: 0, D28: 1, D29: 3, D30: 0, D31: 0, D32: 3, D33: 0, D34: 1, D35: 0, D36: 0, D37: 1, D38: 0, D39: 0, D40: 0, D41: 3, D42: 1, D43: 4 },
    rawFilterRisks: { anti_religion: 0, gender_sensitivity: 1, text_strictness: 2 },
  },
  {
    id: "spiritualism",
    name: "唯灵论",
    era: "近代",
    dimensions: { D1: 4, D2: 2, D3: 1, D4: 1, D5: 3, D6: 0, D7: 3, D8: 1, D9: 4, D10: 4, D11: 3, D12: 1, D13: 1, D14: 3, D15: 1, D16: 2, D17: 1, D18: 1, D19: 2, D20: 4, D21: 2, D22: 3, D23: 4, D24: 4, D25: 0, D26: 0, D27: 0, D28: 0, D29: 1, D30: 0, D31: 0, D32: 0, D33: 0, D34: 4, D35: 0, D36: 0, D37: 1, D38: 0, D39: 0, D40: 0, D41: 4, D42: 2, D43: 3 },
    rawFilterRisks: { anti_religion: 0, gender_sensitivity: 0, text_strictness: 3 },
  },
  {
    id: "theosophy",
    name: "神智学",
    era: "近现代",
    dimensions: { D1: 2, D2: 1, D3: 4, D4: 3, D5: 3, D6: 2, D7: 2, D8: 4, D9: 2, D10: 4, D11: 4, D12: 1, D13: 2, D14: 2, D15: 4, D16: 4, D17: 4, D18: 3, D19: 4, D20: 4, D21: 4, D22: 3, D23: 3, D24: 4, D25: 1, D26: 1, D27: 2, D28: 2, D29: 0, D30: 0, D31: 0, D32: 0, D33: 0, D34: 4, D35: 1, D36: 0, D37: 3, D38: 1, D39: 0, D40: 1, D41: 1, D42: 1, D43: 2 },
    rawFilterRisks: { anti_religion: 1, gender_sensitivity: 0, text_strictness: 4 },
  },
  {
    id: "anthroposophy",
    name: "人智学",
    era: "近现代",
    dimensions: { D1: 1, D2: 0, D3: 4, D4: 4, D5: 4, D6: 1, D7: 3, D8: 4, D9: 1, D10: 2, D11: 3, D12: 1, D13: 1, D14: 3, D15: 4, D16: 4, D17: 2, D18: 2, D19: 4, D20: 3, D21: 4, D22: 2, D23: 4, D24: 4, D25: 1, D26: 3, D27: 1, D28: 2, D29: 0, D30: 0, D31: 0, D32: 0, D33: 2, D34: 4, D35: 0, D36: 0, D37: 4, D38: 3, D39: 0, D40: 1, D41: 0, D42: 3, D43: 1 },
    rawFilterRisks: { anti_religion: 1, gender_sensitivity: 1, text_strictness: 3 },
  },
  {
    id: "golden_dawn",
    name: "黄金黎明",
    era: "近现代",
    dimensions: { D1: 4, D2: 4, D3: 2, D4: 4, D5: 3, D6: 1, D7: 2, D8: 2, D9: 4, D10: 4, D11: 3, D12: 1, D13: 2, D14: 4, D15: 2, D16: 4, D17: 4, D18: 3, D19: 4, D20: 1, D21: 4, D22: 4, D23: 1, D24: 4, D25: 2, D26: 1, D27: 2, D28: 4, D29: 1, D30: 0, D31: 1, D32: 1, D33: 0, D34: 4, D35: 1, D36: 0, D37: 3, D38: 4, D39: 0, D40: 2, D41: 0, D42: 1, D43: 1 },
    rawFilterRisks: { anti_religion: 1, gender_sensitivity: 2, text_strictness: 4 },
  },
  {
    id: "oto",
    name: "O.T.O.",
    era: "近现代",
    dimensions: { D1: 4, D2: 2, D3: 2, D4: 2, D5: 2, D6: 0, D7: 4, D8: 3, D9: 4, D10: 4, D11: 3, D12: 1, D13: 2, D14: 4, D15: 1, D16: 4, D17: 3, D18: 2, D19: 4, D20: 3, D21: 4, D22: 4, D23: 1, D24: 4, D25: 2, D26: 0, D27: 1, D28: 2, D29: 4, D30: 0, D31: 4, D32: 1, D33: 0, D34: 3, D35: 0, D36: 0, D37: 3, D38: 2, D39: 0, D40: 0, D41: 0, D42: 0, D43: 1 },
    rawFilterRisks: { anti_religion: 1, gender_sensitivity: 3, text_strictness: 4 },
  },
  {
    id: "fourth_way",
    name: "第四道",
    era: "近现代",
    dimensions: { D1: 1, D2: 0, D3: 4, D4: 4, D5: 0, D6: 2, D7: 3, D8: 4, D9: 1, D10: 4, D11: 2, D12: 2, D13: 0, D14: 4, D15: 1, D16: 4, D17: 3, D18: 2, D19: 4, D20: 1, D21: 3, D22: 4, D23: 0, D24: 1, D25: 4, D26: 3, D27: 2, D28: 2, D29: 3, D30: 0, D31: 1, D32: 1, D33: 0, D34: 4, D35: 1, D36: 0, D37: 4, D38: 3, D39: 2, D40: 4, D41: 0, D42: 2, D43: 0 },
    rawFilterRisks: { anti_religion: 0, gender_sensitivity: 2, text_strictness: 3 },
  },
  {
    id: "jungian_school",
    name: "荣格学派",
    era: "现代",
    dimensions: { D1: 1, D2: 1, D3: 4, D4: 2, D5: 2, D6: 0, D7: 3, D8: 3, D9: 3, D10: 2, D11: 3, D12: 3, D13: 2, D14: 4, D15: 1, D16: 3, D17: 2, D18: 2, D19: 4, D20: 3, D21: 4, D22: 1, D23: 3, D24: 4, D25: 0, D26: 4, D27: 1, D28: 1, D29: 0, D30: 0, D31: 1, D32: 4, D33: 0, D34: 1, D35: 1, D36: 0, D37: 2, D38: 2, D39: 1, D40: 1, D41: 0, D42: 2, D43: 1 },
    rawFilterRisks: { anti_religion: 1, gender_sensitivity: 1, text_strictness: 1 },
  },
  {
    id: "traditionalism",
    name: "传统主义",
    era: "现代",
    dimensions: { D1: 2, D2: 0, D3: 4, D4: 4, D5: 1, D6: 2, D7: 1, D8: 2, D9: 2, D10: 4, D11: 4, D12: 2, D13: 1, D14: 2, D15: 1, D16: 4, D17: 4, D18: 4, D19: 4, D20: 0, D21: 3, D22: 4, D23: 0, D24: 4, D25: 4, D26: 3, D27: 2, D28: 4, D29: 0, D30: 4, D31: 0, D32: 0, D33: 0, D34: 2, D35: 4, D36: 4, D37: 4, D38: 1, D39: 1, D40: 1, D41: 0, D42: 2, D43: 0 },
    rawFilterRisks: { anti_religion: 4, gender_sensitivity: 3, text_strictness: 1 },
  },
  {
    id: "twentieth_century_apophatic_theology",
    name: "二十世纪否定神学",
    era: "现代",
    dimensions: { D1: 0, D2: 0, D3: 4, D4: 3, D5: 0, D6: 3, D7: 1, D8: 4, D9: 0, D10: 0, D11: 4, D12: 0, D13: 0, D14: 4, D15: 1, D16: 4, D17: 2, D18: 1, D19: 2, D20: 3, D21: 2, D22: 1, D23: 4, D24: 4, D25: 0, D26: 4, D27: 2, D28: 1, D29: 0, D30: 1, D31: 0, D32: 2, D33: 0, D34: 0, D35: 1, D36: 1, D37: 4, D38: 0, D39: 4, D40: 0, D41: 0, D42: 1, D43: 0 },
    rawFilterRisks: { anti_religion: 2, gender_sensitivity: 1, text_strictness: 1 },
  },
  {
    id: "wicca",
    name: "威卡",
    era: "现代",
    dimensions: { D1: 3, D2: 4, D3: 2, D4: 1, D5: 4, D6: 0, D7: 4, D8: 3, D9: 4, D10: 1, D11: 3, D12: 0, D13: 4, D14: 4, D15: 3, D16: 3, D17: 0, D18: 1, D19: 2, D20: 3, D21: 3, D22: 3, D23: 3, D24: 3, D25: 0, D26: 1, D27: 0, D28: 2, D29: 2, D30: 0, D31: 2, D32: 0, D33: 4, D34: 1, D35: 1, D36: 0, D37: 1, D38: 1, D39: 0, D40: 0, D41: 0, D42: 2, D43: 0 },
    rawFilterRisks: { anti_religion: 0, gender_sensitivity: 0, text_strictness: 4 },
  },
  {
    id: "reconstructionist_paganism",
    name: "重建派异教",
    era: "现代",
    dimensions: { D1: 4, D2: 2, D3: 2, D4: 2, D5: 4, D6: 0, D7: 3, D8: 2, D9: 4, D10: 2, D11: 0, D12: 1, D13: 4, D14: 4, D15: 1, D16: 2, D17: 4, D18: 4, D19: 4, D20: 1, D21: 3, D22: 3, D23: 3, D24: 0, D25: 4, D26: 3, D27: 0, D28: 4, D29: 1, D30: 0, D31: 1, D32: 0, D33: 4, D34: 2, D35: 4, D36: 4, D37: 4, D38: 1, D39: 0, D40: 0, D41: 2, D42: 2, D43: 0 },
    rawFilterRisks: { anti_religion: 0, gender_sensitivity: 2, text_strictness: 1 },
  },
  {
    id: "new_age",
    name: "新纪元",
    era: "现代",
    dimensions: { D1: 2, D2: 4, D3: 3, D4: 0, D5: 4, D6: 0, D7: 3, D8: 3, D9: 3, D10: 2, D11: 4, D12: 0, D13: 1, D14: 4, D15: 3, D16: 3, D17: 1, D18: 1, D19: 1, D20: 3, D21: 3, D22: 1, D23: 3, D24: 3, D25: 0, D26: 0, D27: 0, D28: 0, D29: 1, D30: 0, D31: 1, D32: 1, D33: 2, D34: 1, D35: 0, D36: 0, D37: 0, D38: 1, D39: 0, D40: 0, D41: 2, D42: 1, D43: 3 },
    rawFilterRisks: { anti_religion: 0, gender_sensitivity: 0, text_strictness: 4 },
  },
];

export const systems: StructuredSystem[] = RAW_SYSTEMS.map(buildStructuredSystem);

export const systemsMap: SystemsMap = Object.fromEntries(
  systems.map(
    (system): [string, SystemData] => [
      system.id,
      {
        features: system.features,
        filter_risks: system.filterRisks,
      },
    ],
  ),
);
