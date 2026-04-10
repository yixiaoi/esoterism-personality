import type { FeatureKey } from "../lib/scoring";

export interface FeatureQuestion {
  id: FeatureKey;
  text: string;
  feature: FeatureKey;
  type: "feature";
}

export interface FilterQuestion {
  id: "anti_religion" | "gender_sensitivity" | "accept_reconstruction";
  text: string;
  type: "filter";
}

export type Question = FeatureQuestion | FilterQuestion;

export const FEATURE_QUESTIONS: FeatureQuestion[] = [
  {
    id: "ritual",
    feature: "ritual",
    type: "feature",
    text: "我非常希望神秘主义学习中包含仪式、召请、炼金术或类似的操作性实践。",
  },
  {
    id: "divination",
    feature: "divination",
    type: "feature",
    text: "我非常希望神秘主义学习中包含占星、占卜或其他预测艺术。",
  },
  {
    id: "contemplation",
    feature: "contemplation",
    type: "feature",
    text: "在神秘主义学习中，我更偏好安静的沉思、祈祷或阅读。",
  },
  {
    id: "discipline",
    feature: "discipline",
    type: "feature",
    text: "严格的纪律、禁欲或长期训练不会让我退缩。",
  },
  {
    id: "living_nature",
    feature: "living_nature",
    type: "feature",
    text: "我倾向把大自然看作有生命力和神圣意义的存在，这能帮助我理解神圣。",
  },
  {
    id: "body_limitation",
    feature: "body_limitation",
    type: "feature",
    text: "我更容易把身体看作灵性道路上的限制。",
  },
  {
    id: "body_as_vessel",
    feature: "body_as_vessel",
    type: "feature",
    text: "我认为身体和物质世界也可能成为神圣经验的重要载体。",
  },
  {
    id: "inner_direct_access",
    feature: "inner_direct_access",
    type: "feature",
    text: "我认为神性可以在人的内在直接被体验到，不用特别多的媒介。",
  },
  {
    id: "object_ritual_mediation",
    feature: "object_ritual_mediation",
    type: "feature",
    text: "仪式、物品和特定空间会帮助我更强烈地接近神圣。",
  },
  {
    id: "teacher_spirit_mediation",
    feature: "teacher_spirit_mediation",
    type: "feature",
    text: "导师、圣者、天使或其他中介对接近神圣很重要。",
  },
  {
    id: "monism",
    feature: "monism",
    type: "feature",
    text: "我更容易被“万物源于一个终极本源”的宇宙图景吸引。",
  },
  {
    id: "dualism",
    feature: "dualism",
    type: "feature",
    text: "我认同宇宙里的存在更多是二分式的，例如善与恶、光明与黑暗等。",
  },
  {
    id: "plural_divinity",
    feature: "plural_divinity",
    type: "feature",
    text: "我认为多重神灵、力量或存在共同构成神性世界。",
  },
  {
    id: "present_experience",
    feature: "present_experience",
    type: "feature",
    text: "对我来说，当下的直接体验比遥远的宇宙历史更重要。",
  },
  {
    id: "reincarnation",
    feature: "reincarnation",
    type: "feature",
    text: "我会被轮回、前世今生、业力或灵魂延续这样的观念吸引。",
  },
  {
    id: "beyond_single_life",
    feature: "beyond_single_life",
    type: "feature",
    text: "我会被神化、合一、超越性体验这种观念吸引。",
  },
  {
    id: "ancient_authority",
    feature: "ancient_authority",
    type: "feature",
    text: "我天然会觉得更古老的传统更有权威感。",
  },
  {
    id: "source_text",
    feature: "source_text",
    type: "feature",
    text: "即使资料残缺，只要更接近源头，我也愿意优先学习。",
  },
  {
    id: "structured_learning",
    feature: "structured_learning",
    type: "feature",
    text: "复杂的结构、术语和分层体系会帮助我进入一个传统。",
  },
  {
    id: "openness",
    feature: "openness",
    type: "feature",
    text: "我希望学习和体悟保留较大的开放性与自由度，哪怕有时会感到迷茫也没有关系。",
  },
  {
    id: "symbolic_interpretation",
    feature: "symbolic_interpretation",
    type: "feature",
    text: "我喜欢自己去解释和思考象征、图像与符号。",
  },
  {
    id: "group_path",
    feature: "group_path",
    type: "feature",
    text: "与自己独立摸索相比，我更信任有明确传承或团体支持的学习路径。",
  },
  {
    id: "solitary_path",
    feature: "solitary_path",
    type: "feature",
    text: "我更愿意自己独立摸索，而不是依赖团体、导师或固定传承。",
  },
  {
    id: "integration",
    feature: "integration",
    type: "feature",
    text: "我倾向认为不同传统背后可能共享某种共同真理。",
  },
  {
    id: "boundary_preservation",
    feature: "boundary_preservation",
    type: "feature",
    text: "我更看重不同传统保持自身边界，而不是把它们融合成一个体系。",
  },
  {
    id: "rational_purification",
    feature: "rational_purification",
    type: "feature",
    text: "我更相信神圣真理主要通过理智训练、哲学思辨与自我净化获得，而不是通过启示、异象或神秘传授获得。",
  },
  {
    id: "cosmic_harmony",
    feature: "cosmic_harmony",
    type: "feature",
    text: "我更容易把世界理解为有序、和谐、能够通达神圣的整体，而不是一个需要被突破或逃离的囚笼。",
  },
  {
    id: "law_ritual_reliability",
    feature: "law_ritual_reliability",
    type: "feature",
    text: "比起自由生长的内在体验，我更信任通过经典、律法、固定礼仪去接近神圣。",
  },
  {
    id: "embodied_intensity",
    feature: "embodied_intensity",
    type: "feature",
    text: "强烈的感受感受波动，例如疼痛、疾病、狂喜，是灵性道路的重要部分。",
  },
  {
    id: "orthodox_container",
    feature: "orthodox_container",
    type: "feature",
    text: "一条真正有效的道路，应当依附在某种正统宗教传统之内，而不是作为独立的现代修炼体系存在。",
  },
  {
    id: "transgressive_power",
    feature: "transgressive_power",
    type: "feature",
    text: "我可以接受性、禁忌、越界甚至道德冒犯，被理解为灵性力量或魔法力量的一部分来源。",
  },
  {
    id: "psychological_vs_ontological",
    feature: "psychological_vs_ontological",
    type: "feature",
    text: "我更愿意把神秘经验理解为心理现实与象征结构，而不是外在客观存在的物理或者灵体事实。",
  },
  {
    id: "nature_religion_over_energy_tools",
    feature: "nature_religion_over_energy_tools",
    type: "feature",
    text: "比起通灵、疗愈、能量技术，我更想要一种围绕季节、土地、神祇与自然循环展开的道路。",
  },
];

export const FILTER_QUESTIONS: FilterQuestion[] = [
  {
    id: "anti_religion",
    type: "filter",
    text: "如果一个传统明显带有宗教框架，我会本能地抗拒。",
  },
  {
    id: "gender_sensitivity",
    type: "filter",
    text: "如果一个体系中存在明显的性别本质主义或性别等级倾向，我会很难接受。",
  },
  {
    id: "accept_reconstruction",
    type: "filter",
    text: "即使某个体系并不完全符合历史原貌，只要它确实有效，我也可以接受。",
  },
];

export const ALL_QUESTIONS: Question[] = [
  ...FEATURE_QUESTIONS,
  ...FILTER_QUESTIONS,
];
