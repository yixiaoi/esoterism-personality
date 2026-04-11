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
    id: "hypnosis_magnetism",
    feature: "hypnosis_magnetism",
    type: "feature",
    text: "我会被催眠、磁化、感应场这类术语和实践吸引。",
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
    text: "有时需要遵守严格的纪律、禁欲不会让我退缩。",
  },
  {
    id: "everyday_virtue",
    feature: "everyday_virtue",
    type: "feature",
    text: "我会认为在现实生活中行善、履行职责，本身就是灵性道路。",
  },
  {
    id: "living_nature",
    feature: "living_nature",
    type: "feature",
    text: "我倾向把大自然看作神秘学学习中重要的研究对象。",
  },
  {
    id: "body_as_vessel",
    feature: "body_as_vessel",
    type: "feature",
    text: "我认为身体和物质世界是一切神秘体验的重要载体。",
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
    text: "仪式、物品和特定空间会帮助我进入神秘体验。",
  },
  {
    id: "teacher_spirit_mediation",
    feature: "teacher_spirit_mediation",
    type: "feature",
    text: "导师、圣者、天使等中介能帮助我更强烈地接近神圣体验。",
  },
  {
    id: "spirit_mediumship",
    feature: "spirit_mediumship",
    type: "feature",
    text: "把自己作为一个安静、中性的通道，让灵体或亡者借此发声，这样的灵媒实践让我觉得非常有趣。",
  },
  {
    id: "plural_divinity",
    feature: "plural_divinity",
    type: "feature",
    text: "我认为世界是由多重神灵、力量共同构成的，而不是只有一个来源。",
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
    text: "即使某个体系因年代久远而资料残缺，我也愿意继续学习和理解它。",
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
    id: "solitary_path",
    feature: "solitary_path",
    type: "feature",
    text: "我更愿意自己独立摸索，而不是依赖团体、导师或固定传承。",
  },
  {
    id: "boundary_preservation",
    feature: "boundary_preservation",
    type: "feature",
    text: "我更看重不同传统保持自身边界，而不是寻找体系之间的共通之处。",
  },
  {
    id: "rational_purification",
    feature: "rational_purification",
    type: "feature",
    text: "我更相信真理主要通过理智训练、哲学思辨获得，而不是通过启示、顿悟或神秘传授。",
  },
  {
    id: "cosmic_harmony",
    feature: "cosmic_harmony",
    type: "feature",
    text: "真正的灵性道路在于超越这个世界的限制，而不是与这个世界达成和谐。",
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
    text: "强烈的感受，例如疼痛、疾病、狂喜，有助于获得灵性体验。",
  },
  {
    id: "orthodox_container",
    feature: "orthodox_container",
    type: "feature",
    text: "如果一个体系依附在某种正统宗教传统之内，我会更容易相信它是一条有效的道路。",
  },
  {
    id: "transgressive_power",
    feature: "transgressive_power",
    type: "feature",
    text: "我认为性、禁忌、越界甚至道德冒犯，是魔法力量的一部分来源。",
  },
  {
    id: "psychological_vs_ontological",
    feature: "psychological_vs_ontological",
    type: "feature",
    text: "我更愿意把魔法实践的目的理解为引发内在心理转变，而不是直接作用于外在世界。",
  },
  {
    id: "layered_cosmos",
    feature: "layered_cosmos",
    type: "feature",
    text: "如果一个传统把世界描述成层层递进的层级结构，我会更容易被吸引。",
  },
  {
    id: "historical_reconstruction",
    feature: "historical_reconstruction",
    type: "feature",
    text: "比起现代为了实践重组出一条道路，我更在意忠于某个特定古代传统本来的样子。",
  },
  {
    id: "tradition_specificity",
    feature: "tradition_specificity",
    type: "feature",
    text: "如果我要进入一条道路，我更希望它明确属于某个特定神话与文化传统，而不是一种跨体系的综合性实践。",
  },
  {
    id: "anti_toolbox",
    feature: "anti_toolbox",
    type: "feature",
    text: "如果一个体系像是把很多元素自由拼装成个人成长工具箱，我会怀疑它缺少真正的根基。",
  },
  {
    id: "alchemical_transformation",
    feature: "alchemical_transformation",
    type: "feature",
    text: "我认为神秘主义学习是对自我一步步的打磨、提炼、变形与炼成。",
  },
  {
    id: "silent_emptiness",
    feature: "silent_emptiness",
    type: "feature",
    text: "我希望在神秘主义学习中不断放下概念、语言和想象，最后趋向安静与觉悟。",
  },
  {
    id: "mathematical_order",
    feature: "mathematical_order",
    type: "feature",
    text: "我会被数字、比例和几何揭示的宇宙秩序打动。",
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
    text: "如果一个体系中存在明显的性别本质主义或者性别等级倾向，我会很难接受。",
  },
  {
    id: "accept_reconstruction",
    type: "filter",
    text: "即使某个体系不太符合客观历史，只要它确实有道理，我也可以接受。",
  },
];

export const ALL_QUESTIONS: Question[] = [
  ...FEATURE_QUESTIONS,
  ...FILTER_QUESTIONS,
];
