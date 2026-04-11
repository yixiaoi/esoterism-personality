export type ResultCard = {
  systemName: string;
  image: string;
  shortSummary: string;
  topReasons: string[];
};

export type ResultCardStatic = Omit<ResultCard, "topReasons">;

export type ResultDetailStatic = {
  systemName: string;
  image?: string;
  introductionQuote: string;
  highlightedQuote: string;
  shortSummary: string;
  longDescription: string;
  resources: string[];
  resourceGuide?: ResourceGuide;
};

export type ResourceLink = {
  label: string;
  url: string;
};

export type ResourceBook = {
  author: string;
  title: string;
};

export type ResourceGuide = {
  wikipedia?: ResourceLink[];
  handbookChapter: string;
  officialSites?: ResourceLink[];
  books: ResourceBook[];
};

const book = (author: string, title: string): ResourceBook => ({
  author,
  title,
});

const IMAGE_BASE_PATH = "/images/systems";

export const RESULT_CARDS: ResultCardStatic[] = [
  {
    systemName: "毕达哥拉斯主义",
    image: `${IMAGE_BASE_PATH}/pythagoreanism.jpg`,
    shortSummary:
      "毕达哥拉斯主义是一种将数字、比例和音乐和谐视为宇宙终极实在的古代哲学与宗教流派。它主张宏观宇宙与微观个体之间存在精确的数学联应。信徒通过严格的数学研究、音乐治愈、男女同校的公社生活以及禁欲戒律来净化灵魂。其终极目标是摆脱生死轮回，实现与宇宙数学及音乐和谐法则的完美契合。",
  },
  {
    systemName: "新柏拉图主义",
    image: `${IMAGE_BASE_PATH}/neoplatonism.jpg`,
    shortSummary:
      "新柏拉图主义是古代晚期极具影响力的哲学与神秘流派，其核心目标是实现灵魂与宇宙终极本源“太一”的完全融合。在发展前期，以普罗提诺为代表，主张通过严苛的理智思辨与道德净化，脱离肉体羁绊以在当下实现内在的狂喜合一。而在后期，扬布利柯等人则推动了“神术转向”。他们认为人类无法仅靠自身理智抵达神性，必须依靠仪式魔法和召唤神明力量作为中介来实现神圣结合。",
  },
  {
    systemName: "晚古赫尔墨斯主义",
    image: `${IMAGE_BASE_PATH}/late_hermeticism.jpg`,
    shortSummary:
      "晚古赫尔墨斯主义是公元初世纪活跃于希腊-罗马世界的一种宗教哲学与秘传思潮，托名于远古智者“三重伟大的赫尔墨斯”。该流派主张宇宙、神与人之间存在紧密的联应关系，并同时包容了高深的哲学灵知体悟与实用的占星、炼金及魔法实践。其核心目标是通过神圣导师的启示获取救赎知识（灵知）。借此，修行者能够使灵魂从物质情欲中解脱，在生前或死后实现与神圣的融合乃至神化。",
  },
  {
    systemName: "诺斯替主义",
    image: `${IMAGE_BASE_PATH}/gnosticism.jpg`,
    shortSummary:
      "诺斯替主义是晚古时期一种追求特殊救赎知识（灵知）的宗教思潮，呈现出极端的二元论宇宙观。它认为人类的神圣火花被蒙昧地囚禁在由低级造物主所创造的物质世界与肉体枷锁中。信徒极度贬低物质与情欲，主张唯有通过神圣使者传达的灵知才能揭开蒙昧的面纱。获得这种“认识自我即认识上帝”的灵知后，神圣火花便能彻底摆脱物质纠缠，回归并重新融入原初的光明之源。",
  },
  {
    systemName: "早期犹太冥契主义",
    image: `${IMAGE_BASE_PATH}/early_jewish_mysticism.jpg`,
    shortSummary:
      "早期犹太冥契主义以《宫殿书》与“默卡巴”传统为核心代表，聚焦于人类在世时跨越人神鸿沟的实践。该流派的修行者通过严格的禁食、吟诵赞美诗以及运用魔法符印和神名作为中介，克服天界守卫的阻挠。其终极目标是主动升入天界的七重宫殿，参与天使的祭司礼拜，并瞻仰上帝的战车宝座异象。部分文献甚至构想修行者在升天后能经历物理性的神化或转化为至高天使。",
  },
  {
    systemName: "早期基督教冥契主义",
    image: `${IMAGE_BASE_PATH}/early_christian_mysticism.jpg`,
    shortSummary:
      "早期基督教冥契主义将宏大的末世论期待内化为了信徒当下的个人神秘体验。它主张天国早已通过圣灵降临在尘世，人神相遇在现世即可成为现实。信徒通过洗礼、圣餐等圣礼仪式以及圣灵的内住，在生前便能经历深度的灵性转化。其核心目标是恢复亚当堕落前失去的神之形象，效法基督，并最终在当下体验与上帝的可见化身的直接相遇。",
  },
  {
    systemName: "苏菲主义",
    image: `${IMAGE_BASE_PATH}/sufism.jpg`,
    shortSummary:
      "苏菲主义是伊斯兰教的内在灵性维度，它立足于《古兰经》，旨在超越僵化的外在教条。修行者绝对依赖精神导师的指引，通过不断念诵等核心实践来唤醒灵魂深处对真主的记忆。该流派认为宇宙是神圣属性的自我揭示，万物既是祂又非祂。其终极目标是实现灵魂的彻底内在转化，放弃自我意志，最终领悟神圣实在并达成与真主合一的认主独一境界。",
  },
  {
    systemName: "卡巴拉",
    image: `${IMAGE_BASE_PATH}/kabbalah.jpg`,
    shortSummary:
      "卡巴拉是中世纪犹太教的核心神秘传统，它依赖极其严格的精英内部师徒传承。其宇宙观建立在绝对不可知的无限者流溢出十个神圣位格的十重结构之上。修行者通过对《托拉》进行深度的神秘诠释、严格遵守犹太律法以及执行神圣的夫妻性结合来进行修行。其核心目标是协助修复并重聚神圣躯体中分裂的男女两面，实现有限与无限的宇宙合一。",
  },
  {
    systemName: "中世纪基督教冥契主义",
    image: `${IMAGE_BASE_PATH}/medieval_christian_mysticism.jpg`,
    shortSummary:
      "中世纪基督教冥契主义深深植根于修道院的礼仪生活与对《圣经》的深度默想之中。它主张通过对受难基督的沉思、遵循爱的阶梯或智性的超脱，在此生获得天国的预尝。该流派的代表人物既有追求与上帝在爱中联结的伯纳德，也有主张灵魂最深处与上帝完全无差别融合的埃克哈特大师。其核心在于克服以自我为中心的意志，在充满悖论的否定神学语境中实现灵魂的净化与蜕变。",
  },
  {
    systemName: "女性冥契主义",
    image: `${IMAGE_BASE_PATH}/female_mysticism.jpg`,
    shortSummary:
      "女性冥契主义以宾根的希尔德加德与贝居安信女为代表，成功突破了当时父权制教会的话语限制。她们不仅将肉体极度神圣化，更将疾病和剧烈痛苦视为神圣力量穿透自身的完美载体。信女们常借用世俗宫廷爱情的情色隐喻和充满爆发力的修辞，表达对上帝的狂热迷恋乃至征服欲。通过直接接收神圣启示和情感异象，她们绕过了男权神职阶层的阻碍，追求与神圣存在的亲密联姻或灵魂边界的彻底消解。",
  },
  {
    systemName: "文艺复兴赫尔墨斯主义",
    image: `${IMAGE_BASE_PATH}/renaissance_hermeticism.jpg`,
    shortSummary:
      "文艺复兴时期的赫尔墨斯主义是一场由菲奇诺等知识分子发起的学术与精神运动。他们将重新发现的《赫尔墨斯秘文集》翻译并融入基督教神学框架，坚信宏观宇宙与微观世界存在着极高的交感与对应。该流派学者致力于通过哲学沉思、占星术与自然魔法，获取关于上帝智慧的知识以实现精神升华。其核心抱负是发掘源自远古的古老神学，并以此建立一种超越当时教派纷争的永恒哲学。",
  },
  {
    systemName: "基督教卡巴拉",
    image: `${IMAGE_BASE_PATH}/christian_kabbalah.jpg`,
    shortSummary:
      "基督教卡巴拉是由皮科、罗伊希林等文艺复兴知识分子发起的一场试图融合犹太传统与基督教信仰的学术运动。他们借用犹太教卡巴拉的文本、十个源质概念以及希伯来字母的数秘术操作技术。其核心目的是通过发掘希伯来文献的奥秘，来印证基督教的三位一体与基督神性等核心教义。这不仅促成了卡巴拉、魔法与神学的新联盟，更在无意中推动了犹太神秘主义在非犹太读者中的广泛传播。",
  },
  {
    systemName: "帕拉塞尔苏斯主义",
    image: `${IMAGE_BASE_PATH}/paracelsianism.jpg`,
    shortSummary:
      "帕拉塞尔苏斯主义是由瑞士医生帕拉塞尔苏斯创立的一种融合了炼金术、自然魔法与医学的宇宙哲学。它猛烈抨击了传统学院派医学，主张医者必须是能读懂自然签名的魔法师。该流派认为宇宙是一个充满能量的活体，人体与宏观宇宙高度同构。其实践核心在于通过炼金实验分离与提纯自然界的星体精神和化学三原初，以此提炼万能药来治愈疾病和延年益寿。",
  },
  {
    systemName: "玫瑰十字会",
    image: `${IMAGE_BASE_PATH}/rosicrucianism.jpg`,
    shortSummary:
      "玫瑰十字会是17世纪初在德国通过匿名宣言宣告诞生的一个极具影响力的秘密兄弟会。它深度融合了炼金术、卡巴拉和新柏拉图主义，承诺通过神学与科学的全面改革为欧洲开启新纪元。其核心目标并非逃避物质，而是通过实验室或精神炼金术的变形，将人类肉体转化为精神身体，使启蒙者获得准神性的能力。该组织高度依赖一套隐秘的金字塔式等级制度，并坚信存在一群秘密首领在暗中引导着世界历史。",
  },
  {
    systemName: "基督教神智学",
    image: `${IMAGE_BASE_PATH}/christian_theosophy.jpg`,
    shortSummary:
      "基督教神智学是近代早期兴起于德国新教环境中的神秘主义运动，以雅各布·波墨为核心代表。该流派主张上帝在无根基中既是虚无又是万有，通过内部黑暗愤怒与光明之爱的剧烈冲突辩证法来实现自我显现。信徒致力于克服极端自私的自我意志，向神圣之光臣服，从而在灵魂中诞生基督。波墨用怪异而复杂的日常意象构建了庞大的七大源灵体系，以类比灵魂的转变，深刻影响了后世的德国唯心主义。",
  },
  {
    systemName: "共济会",
    image: `${IMAGE_BASE_PATH}/freemasonry.jpg`,
    shortSummary:
      "共济会是一个源于中世纪石匠行会传统的兄弟会组织，它超越了单一的宗教派别，奉行极度包容的普遍主义。该组织以所罗门圣殿为核心象征，大量运用建筑工具和光暗对比的几何学符号体系。候选人需在会所中经历逐级晋升的严格启蒙仪式，体验象征性的死亡与重生。随着历史演进，共济会从最初对神秘维度的探索，逐渐转变为倡导资产阶级道德教育、手足情谊以及启蒙宽容价值观的世俗与精神同盟。",
  },
  {
    systemName: "斯威登堡主义",
    image: `${IMAGE_BASE_PATH}/swedenborgianism.jpg`,
    shortSummary:
      "斯威登堡主义基于伊曼纽尔·斯威登堡晚年所经历的清晰灵界异象启示而创立。其核心教义是对应论，主张自然界的所有事物及《圣经》的字面都是灵性现实的精确映射。斯威登堡用极其严密的逻辑详细描绘了天堂与地狱的动态结构，并认为最后的审判已在精神世界完成。该流派绝对排斥禁欲，不仅强调在现世履行仁爱与社会功用，更极度推崇夫妻之爱，认为只有男女在精神与肉体上的深层融合才能构成永恒的完整存在。",
  },
  {
    systemName: "动物磁气",
    image: `${IMAGE_BASE_PATH}/animal_magnetism.jpg`,
    shortSummary:
      "动物磁气学说由18世纪末的弗朗茨·梅斯默创立，起初被视为一种通过引导宇宙物理磁性流体来治愈人体疾病的医疗理论。梅斯默本人强烈排斥神秘学，但其追随者很快将焦点转向了磁气睡眠或恍惚状态。这一心理学转向不仅催生了探索人类潜意识和超常感知的实践，更使其成为通灵和与死者灵魂沟通的核心技术。尽管遭到正统医学界排斥，动物磁气却成为唯灵论、神智学以及现代心理动力学的共同基石。",
  },
  {
    systemName: "唯灵论",
    image: `${IMAGE_BASE_PATH}/spiritualism.jpg`,
    shortSummary:
      "唯灵论是十九世纪中叶兴起于美国并迅速风靡的宗教与社会运动，它坚信生者能够通过灵媒与死者进行直接沟通。信徒们在公开的降神会上使用字母敲击、转桌术等手段获取来自来世的知识。该流派彻底摒弃了传统的基督教地狱诅咒与排他性，将天堂描绘为一个充满科学进步、持续学习与普世包容的分层民主世界。它带有极强的世俗进步色彩，其支持者积极投身于废奴、女权以及社会改革等政治事业中。",
  },
  {
    systemName: "神智学",
    image: `${IMAGE_BASE_PATH}/theosophy.jpg`,
    shortSummary:
      "神智学是由H·P·布拉瓦茨基夫人于1875年创立的现代秘传运动，它成功实现了西方神秘主义与东方哲学的首次大规模融合。该流派高度依赖东方隐秘大师传授的古老智慧，构建了包含宇宙周期、业力轮回以及人类根种族演化的宏大进化体系。修行者摒弃了唯灵论的降神会，转而通过研读文本、冥想观想等内化技术来实现意识的升华。神智学试图打破文化壁垒，将科学、宗教与哲学熔于一炉以寻找宇宙同源的真理。",
  },
  {
    systemName: "人智学",
    image: `${IMAGE_BASE_PATH}/anthroposophy.jpg`,
    shortSummary:
      "人智学是由鲁道夫·施泰纳创立的现代神秘主义体系，旨在通过系统严谨的精神科学训练，培养人类高阶的直觉与精神能力。它融合了漫长的业力转世论与进化观，并将宇宙基督的道成肉身视为赋予人类精神自由动力的历史核心事件。施泰纳坚信矿物、植物与动物世界中都运作着强烈的精神力量。与其他流于冥思的秘术家不同，人智学极具实干精神，将其灵界洞见转化为了华德福教育、生物动力农业以及人智学医学等现实实践。",
  },
  {
    systemName: "黄金黎明",
    image: `${IMAGE_BASE_PATH}/golden_dawn.jpg`,
    shortSummary:
      "黄金黎明是19世纪末活跃于英国的核心神秘教团，它在西方神秘学史上具有大一统的里程碑意义。该组织将卡巴拉生命之树、炼金术、占星术、塔罗牌以及以诺魔法等极其繁复的符号体系，整合入严密阶层化的会所启蒙制度中。魔法师们通过凝视术、星体旅行以及复杂的仪式魔法操作，致力于净化物质并掌控星界力量。其终极目标是引导成员通过魔法的逐步攀升，最终接近并实现自身的神化境界。",
  },
  {
    systemName: "O.T.O.",
    image: `${IMAGE_BASE_PATH}/oto.jpg`,
    shortSummary:
      "东方圣殿骑士团是20世纪初兴起并在阿莱斯特·克劳利改造下声名大噪的神秘教团。它以反叛的泰勒玛法则为核心纲领，鼓励信徒发掘并无条件追随个体的真意。该教团基于太阳阳具主义的对应论，极其罕见地将道德与性的越轨作为释放人类原始创造力、获取终极魔法能量的绝对源泉。带着强烈的反基督教和反资产阶级色彩，O.T.O. 试图摧毁旧有的压抑道德世界，宣告并开启自由个人主义的荷鲁斯新纪元。",
  },
  {
    systemName: "第四道",
    image: `${IMAGE_BASE_PATH}/fourth_way.jpg`,
    shortSummary:
      "第四道是由格奥尔基·葛吉夫创立的一套极其严酷的心理与精神修炼体系。它毫不妥协地断言现代人类只是毫无真正意识、陷入幻象中沉睡的机械人。该流派不要求信徒出家隐居，而是将充斥着摩擦与痛苦的日常世俗生活作为自我修炼的道场。修行者必须在导师与学校的引领下，进行残忍客观的自我观察和自我回忆等被称为工作的实践。其终极目标是对抗机械性的睡眠状态，在当下觉醒并在自身内部锻造出真正的高阶灵魂。",
  },
  {
    systemName: "荣格学派",
    image: `${IMAGE_BASE_PATH}/jungian_school.jpg`,
    shortSummary:
      "荣格学派是由卡尔·荣格创立的分析心理学流派，它巧妙地为古老灵知发掘了现代的心理学价值。该学派将人类心灵的成熟过程称为个体化，旨在通过整合意识与无意识、接纳自身的阴暗面来实现精神的整体性。荣格广泛借用诺斯替主义、神话以及炼金术的古老象征，将它们视为映射人类集体无意识和深层原型的诠释工具。其实践核心包括梦境分析、绘制曼荼罗以及积极想象，让潜意识的意象自行显现以指引自性的完善。",
  },
  {
    systemName: "传统主义",
    image: `${IMAGE_BASE_PATH}/traditionalism.jpg`,
    shortSummary:
      "传统主义是以勒内·盖农等人为代表的一股具有强烈反现代主义色彩的思想流派。它认为现代性是纯粹的堕落与黑暗时代，主张所有伟大的正统宗教都共享着一个同源的古老精神智慧核心。该流派呼吁少数精英群体必须严格皈依并依附于某一种正统宗教的外在戒律与框架。唯有在这种正统容器的保护下，修行者才能通过其内部的隐秘渠道获取真正的高度灵知体悟与神秘启蒙。",
  },
  {
    systemName: "二十世纪否定神学",
    image: `${IMAGE_BASE_PATH}/twentieth_century_apophatic_theology.jpg`,
    shortSummary:
      "二十世纪否定神学是一个在现代西方相对边缘化、主张通过绝对的否定途径来体验神圣的流派。以别尔嘉耶夫、梅雷尔-沃尔夫和罗伯茨等人为代表，该流派主张彻底剥离一切概念、感官意象甚至自我意识。它坚决排斥二元对立的描述和符号隐喻，追求一种无对象的意识或无我的极致静默体验。在实践中，它常以高度个体化和自传式的顿悟呈现，并呈现出西方古典超越思想与亚洲宗教深度交汇融合的特征。",
  },
  {
    systemName: "威卡",
    image: `${IMAGE_BASE_PATH}/wicca.jpg`,
    shortSummary:
      "威卡教起源于20世纪中叶的英国，是当代异教中规模最大、极具女性主义与环保色彩的世界性分支。它大胆融合了民间巫术的浪漫想象、高阶仪式魔法以及将地球视为神圣有机体的盖亚自然宗教理念。信徒们严格遵循以季节更迭为标志的八节年轮进行户外庆典与魔法施展，崇拜大女神及其男神伴侣。威卡教极度肯定自然与肉身存在的价值，绝对排斥禁欲观，主张通过掌控自身性欢愉和魔法仪式来实现个人的蜕变与自主赋权。",
  },
  {
    systemName: "重建派异教",
    image: `${IMAGE_BASE_PATH}/reconstructionist_paganism.jpg`,
    shortSummary:
      "重建派异教是当代异教中硬多神论的主要实践形式，带有强烈的民族认同甚至排他色彩。与包容融合的威卡不同，它坚信不同神系的神灵是完全独立且具独特个性的客观实体。该流派的信徒高度依赖严谨的学术门槛，通过研读古文献、学习古语言以及复原民间习俗与民歌，试图跨越基督教时代。其核心目标是原汁原味地复原特定民族前基督教时代的古代宗教体系，恢复与祖先神明之间的直接祭祀互动。",
  },
  {
    systemName: "新纪元",
    image: `${IMAGE_BASE_PATH}/new_age.jpg`,
    shortSummary:
      "新纪元是一场极度多元、折衷且高度商业化的现代另类灵性思潮。它彻底摒弃了制度化宗教的阶层与教条，主张宇宙的根本基质是相互联结的能量或意识。信仰者坚信神性内在于人体，提倡我们创造自己的现实，极度偏向通过通灵、水晶、灵气等各类替代性疗法来释放潜能和消除能量阻塞。作为一个无监管的精神消费市场，它将东西方古老神秘学元素与现代通俗心理学重新打包，服务于现代人追求身心健康与世俗成功的自我提升需求。",
  },
];

export const RESULT_DETAILS: ResultDetailStatic[] = RESULT_CARDS.map((card) => ({
  systemName: card.systemName,
  image: card.image,
  introductionQuote: card.shortSummary.split("。")[0]
    ? `${card.shortSummary.split("。")[0]}。`
    : card.shortSummary,
  highlightedQuote: card.shortSummary.split("。")[0]
    ? `${card.shortSummary.split("。")[0]}。`
    : card.shortSummary,
  shortSummary: card.shortSummary.split("。")[0]
    ? `${card.shortSummary.split("。")[0]}。`
    : card.shortSummary,
  longDescription: card.shortSummary,
  resources: [
    `${card.systemName} 入门导读`,
    `${card.systemName} 代表文本`,
    `${card.systemName} 延伸研究`,
  ],
}));

export const RESULT_DETAILS_BY_NAME: Record<string, ResultDetailStatic> =
  Object.fromEntries(
    RESULT_DETAILS.map((detail) => [detail.systemName, detail]),
  );

const RESOURCE_GUIDES_BY_NAME: Record<string, ResourceGuide> = {
  "毕达哥拉斯主义": {
    wikipedia: [
      { label: "Pythagoras", url: "https://en.wikipedia.org/wiki/Pythagoras" },
      { label: "Pythagoreanism", url: "https://en.wikipedia.org/wiki/Pythagoreanism" },
    ],
    handbookChapter: "第一部分 —— 毕达哥拉斯与毕达哥拉斯主义",
    books: [
      book("Burkert, Walter.", "Lore and Science in Ancient Pythagoreanism."),
      book("Gorman, Peter.", "Pythagoras: A Life."),
      book("Guthrie, Kenneth Sylvan.", "The Pythagorean Sourcebook and Library."),
      book("Riedweg, Christoph.", "Pythagoras: His Life, Teaching, and Influence."),
    ],
  },
  "新柏拉图主义": {
    wikipedia: [
      { label: "Neoplatonism", url: "https://en.wikipedia.org/wiki/Neoplatonism" },
      { label: "Plotinus", url: "https://en.wikipedia.org/wiki/Plotinus" },
    ],
    handbookChapter: "第一部分 —— 柏拉图、普罗提诺与新柏拉图主义",
    books: [
      book("Brisson, Luc.", "How Philosophers Saved Myths."),
      book("Dodds, Eric Robertson.", "The Greeks and the Irrational."),
      book("Hadot, Pierre.", "Philosophy as a Way of Life / Plotinus, or the Simplicity of Vision."),
    ],
  },
  "晚古赫尔墨斯主义": {
    wikipedia: [
      { label: "Hermeticism", url: "https://en.wikipedia.org/wiki/Hermeticism" },
      { label: "Hermetica", url: "https://en.wikipedia.org/wiki/Hermetica" },
      { label: "Corpus Hermeticum", url: "https://en.wikipedia.org/wiki/Corpus_Hermeticum" },
    ],
    handbookChapter: "第一部分 —— 赫尔墨斯主义与诺斯替主义",
    books: [
      book("Broek, Roelof van den.", "Gnostic Religion in Antiquity."),
      book("Copenhaver, Brian.", "Hermetica."),
      book("Fowden, Garth.", "The Egyptian Hermes."),
    ],
  },
  "诺斯替主义": {
    wikipedia: [
      { label: "Gnosticism", url: "https://en.wikipedia.org/wiki/Gnosticism" },
      { label: "Nag Hammadi library", url: "https://en.wikipedia.org/wiki/Nag_Hammadi_library" },
    ],
    handbookChapter: "第一部分 —— 赫尔墨斯主义与诺斯替主义",
    books: [
      book("Filoramo, Giovanni.", "A History of Gnosticism."),
      book("Meyer, Marvin W. (ed.).", "The Nag Hammadi Scriptures: The International Edition."),
      book("Rudolph, Kurt.", "Gnosis: The Nature and History of Gnosticism."),
    ],
  },
  "早期犹太冥契主义": {
    wikipedia: [
      { label: "Merkabah mysticism", url: "https://en.wikipedia.org/wiki/Merkabah_mysticism" },
      { label: "Hekhalot literature", url: "https://en.wikipedia.org/wiki/Hekhalot_literature" },
    ],
    handbookChapter: "第一部分 —— 早期犹太冥契主义",
    books: [
      book("Arbel, Vita Daphna.", "Beholders of Divine Secrets: Mysticism and Myth in the Hekhalot and Merkavah Literature."),
      book("Dan, Joseph.", "The Ancient Jewish Mysticism."),
      book("Halperin, David J.", "The Faces of the Chariot."),
      book("Scholem, Gershom.", "Major Trends in Jewish Mysticism."),
      book("Wolfson, Elliot R.", "Through a Speculum That Shines."),
    ],
  },
  "早期基督教冥契主义": {
    wikipedia: [
      { label: "Christian mysticism", url: "https://en.wikipedia.org/wiki/Christian_mysticism" },
    ],
    handbookChapter: "第一部分 —— 早期基督教冥契主义",
    books: [
      book("Cohn-Sherbok, Dan & Lavinia.", "Jewish and Christian Mysticism: An Introduction."),
      book("DeConick, April D.", "Voices of the Mystics."),
      book("Egan, Harvey D.", "An Anthology of Christian Mysticism."),
      book("Louth, Andrew.", "The Origins of the Christian Mystical Tradition from Plato to Denys."),
      book("Schweitzer, Albert.", "The Mysticism of Paul the Apostle."),
    ],
  },
  "苏菲主义": {
    wikipedia: [{ label: "Sufism", url: "https://en.wikipedia.org/wiki/Sufism" }],
    handbookChapter: "第二部分 —— 苏菲主义",
    books: [
      book("Chittick, William C.", "Sufism: A Short Introduction."),
      book("Corbin, Henry.", "Spiritual Body and Celestial Earth."),
      book("Ernst, Carl.", "The Shambhala Guide to Sufism."),
      book("Nasr, Seyyed Hossein.", "The Garden of Truth."),
      book("Schimmel, Annemarie.", "Mystical Dimensions of Islam."),
    ],
  },
  "卡巴拉": {
    wikipedia: [
      { label: "Kabbalah", url: "https://en.wikipedia.org/wiki/Kabbalah" },
      { label: "Zohar", url: "https://en.wikipedia.org/wiki/Zohar" },
    ],
    handbookChapter: "第二部分 —— 卡巴拉",
    books: [
      book("Dan, Joseph.", "Kabbalah: A Very Short Introduction."),
      book("Idel, Moshe.", "Kabbalah: New Perspectives."),
      book("Matt, Daniel C.", "The Essential Kabbalah: The Heart of Jewish Mysticism."),
      book("Scholem, Gershom.", "Origins of the Kabbalah."),
      book("Wolfson, Elliot R.", "Language, Eros, Being: Kabbalistic Hermeneutics and Poetic Imagination."),
    ],
  },
  "中世纪基督教冥契主义": {
    wikipedia: [
      { label: "Christian mysticism", url: "https://en.wikipedia.org/wiki/Christian_mysticism" },
      { label: "Meister Eckhart", url: "https://en.wikipedia.org/wiki/Meister_Eckhart" },
    ],
    handbookChapter: "第二部分 —— 中世纪基督教冥契主义",
    books: [
      book("Augustine.", "Confessions."),
      book("Bernard of Clairvaux.", "Selected Works."),
      book("Bonaventure.", "The Mind's Journey to God."),
      book("Eckhart, Meister.", "The Essential Sermons, Commentaries, Treatises, and Defense."),
      book("McGinn, Bernard.", "The Presence of God: A History of Western Christian Mysticism."),
    ],
  },
  "女性冥契主义": {
    wikipedia: [
      { label: "Hildegard of Bingen", url: "https://en.wikipedia.org/wiki/Hildegard_of_Bingen" },
      { label: "Marguerite Porete", url: "https://en.wikipedia.org/wiki/Marguerite_Porete" },
      { label: "Beguines and Beghards", url: "https://en.wikipedia.org/wiki/Beguines_and_Beghards" },
    ],
    handbookChapter: "第二部分 —— 宾根的希尔德加德与女性冥契主义",
    books: [
      book("Bynum, Caroline Walker.", "Fragmentation and Redemption."),
      book("Hildegard of Bingen.", "Scivias / Symphonia."),
      book("Hollywood, Amy.", "The Soul as Virgin Wife."),
      book("Newman, Barbara.", "St. Hildegard's Theology of the Feminine."),
      book("Porete, Marguerite.", "The Mirror of Simple Souls."),
    ],
  },
  "文艺复兴赫尔墨斯主义": {
    wikipedia: [
      { label: "Hermeticism", url: "https://en.wikipedia.org/wiki/Hermeticism" },
      { label: "Marsilio Ficino", url: "https://en.wikipedia.org/wiki/Marsilio_Ficino" },
      { label: "Giovanni Pico della Mirandola", url: "https://en.wikipedia.org/wiki/Giovanni_Pico_della_Mirandola" },
    ],
    handbookChapter: "第三部分 —— 文艺复兴时期的赫尔墨斯主义",
    books: [
      book("Faivre, Antoine.", "The Eternal Hermes."),
      book("Godwin, Joscelyn.", "The Pagan Dream of the Renaissance."),
      book("Merkel, Ingrid and Allen G. Debus (eds.).", "Hermeticism and the Renaissance."),
      book("Walker, D. P.", "The Ancient Theology."),
      book("Yates, Frances.", "Giordano Bruno and the Hermetic Tradition."),
    ],
  },
  "基督教卡巴拉": {
    wikipedia: [
      { label: "Christian Kabbalah", url: "https://en.wikipedia.org/wiki/Christian_Kabbalah" },
    ],
    handbookChapter: "第三部分 —— 基督教卡巴拉",
    books: [
      book("Beitchman, Philip.", "Alchemy of the Word: Cabala of the Renaissance."),
      book("Benz, Ernst.", "Christian Kabbalah: Neglected Child of Theology."),
      book("Blau, Joseph Leon.", "The Christian Interpretation of the Cabala in the Renaissance."),
      book("Coudert, Allison P.", "The Impact of the Kabbalah in the Seventeenth Century."),
      book("Reuchlin, Johann.", "On the Art of the Kabbalah."),
    ],
  },
  "帕拉塞尔苏斯主义": {
    wikipedia: [
      { label: "Paracelsus", url: "https://en.wikipedia.org/wiki/Paracelsus" },
      { label: "Paracelsianism", url: "https://en.wikipedia.org/wiki/Paracelsianism" },
    ],
    handbookChapter: "第三部分 —— 帕拉塞尔苏斯主义",
    books: [
      book("Ball, Philip.", "The Devil's Doctor: Paracelsus and the World of Renaissance Magic and Science."),
      book("Debus, Allen.", "The Chemical Philosophy."),
      book("Moran, Bruce T.", "Andreas Libavius and the Transformation of Alchemy."),
      book("Webster, Charles.", "Paracelsus: Medicine, Magic and Mission at the End of Time."),
      book("Weeks, Andrew.", "Paracelsus: Speculative Theory and the Crisis of the Early Reformation."),
    ],
  },
  "玫瑰十字会": {
    wikipedia: [
      { label: "Rosicrucianism", url: "https://en.wikipedia.org/wiki/Rosicrucianism" },
    ],
    handbookChapter: "第三部分 —— 玫瑰十字会",
    officialSites: [
      { label: "Rosicrucian Order, AMORC", url: "https://www.rosicrucian.org/" },
      { label: "Rosicrucian Fellowship", url: "https://www.rosicrucianfellowship.org/" },
    ],
    books: [
      book("McIntosh, Christopher.", "The Rosicrucians: The History, Mythology, and Rituals of an Esoteric Order."),
      book("Tilton, Hereward.", "The Quest for the Phoenix: Spiritual Alchemy and Rosicrucianism..."),
    ],
  },
  "基督教神智学": {
    wikipedia: [
      { label: "Christian theosophy", url: "https://en.wikipedia.org/wiki/Christian_theosophy" },
      { label: "Jakob Böhme", url: "https://en.wikipedia.org/wiki/Jakob_B%C3%B6hme" },
    ],
    handbookChapter: "第三部分 —— 雅各布·波墨与基督教神智学",
    books: [
      book("Boehme, Jacob.", "Aurora / Mysterium Magnum."),
      book("Faivre, Antoine.", "Theosophy, Imagination, Tradition."),
      book("Hessayon, Ariel and Sarah Apetrei (eds.).", "An Introduction to Jacob Boehme."),
      book("Versluis, Arthur.", "Wisdom's Children: A Christian Esoteric Tradition."),
      book("Weeks, Andrew.", "Boehme: An Intellectual Biography..."),
    ],
  },
  "共济会": {
    wikipedia: [
      { label: "Freemasonry", url: "https://en.wikipedia.org/wiki/Freemasonry" },
    ],
    handbookChapter: "第三部分 —— 共济会",
    officialSites: [
      { label: "United Grand Lodge of England (UGLE)", url: "https://www.ugle.org.uk/" },
    ],
    books: [
      book("Bogdan, Henrik and Jan A. M. Snoek (eds.).", "Handbook of Freemasonry."),
      book("Hamill, John.", "The Craft: A History of English Freemasonry."),
      book("Snoek, Joannes A. M.", "Initiating Women in Freemasonry."),
      book("Stevenson, David.", "The Origins of Freemasonry: Scotland's Century, 1590–1710."),
    ],
  },
  "斯威登堡主义": {
    wikipedia: [
      { label: "Swedenborgianism", url: "https://en.wikipedia.org/wiki/Swedenborgianism" },
      { label: "Swedenborgian Church of North America", url: "https://en.wikipedia.org/wiki/Swedenborgian_Church_of_North_America" },
    ],
    handbookChapter: "第三部分 —— 斯威登堡与斯威登堡主义",
    officialSites: [
      { label: "Swedenborgian Church of North America", url: "https://swedenborg.org/" },
      { label: "Swedenborg Foundation", url: "https://swedenborg.com/" },
    ],
    books: [
      book("Block, Marguerite Beck.", "The New Church in the New World."),
      book("Rose, Jonathan, S. et al. (eds.).", "Emanuel Swedenborg: Essays..."),
      book("Sigstedt, Cyriel O.", "The Swedenborg Epic."),
      book("Swedenborg, Emanuel.", "The Letters and Memorials of Emanuel Swedenborg."),
      book("Synnestvedt, Dan (ed.).", "The World Transformed: Swedenborg and the Last Judgment."),
    ],
  },
  "动物磁气": {
    wikipedia: [
      { label: "Animal magnetism", url: "https://en.wikipedia.org/wiki/Animal_magnetism" },
      { label: "Franz Mesmer", url: "https://en.wikipedia.org/wiki/Franz_Mesmer" },
    ],
    handbookChapter: "第三部分 —— 梅斯默与动物磁气",
    books: [
      book("Crabtree, Adam.", "From Mesmer to Freud: Magnetic Sleep and the Roots of Psychological Healing."),
      book("Darnton, Robert.", "Mesmerism and the End of the Enlightenment in France."),
      book("Ellenberger, Henri.", "The Discovery of the Unconscious."),
      book("Mesmer, Franz Anton.", "Mesmerism, a Translation of the Original..."),
      book("Winter, Alison.", "Mesmerized: Powers of Mind in Victorian Britain."),
    ],
  },
  "唯灵论": {
    wikipedia: [
      { label: "Spiritualism", url: "https://en.wikipedia.org/wiki/Spiritualism" },
    ],
    handbookChapter: "第四部分 —— 唯灵论",
    officialSites: [
      { label: "National Spiritualist Association of Churches", url: "https://nsac.org/" },
      { label: "Spiritualists' National Union", url: "https://snu.org.uk/" },
    ],
    books: [
      book("Braude, Ann.", "Radical Spirits: Spiritualism and Women's Rights in Nineteenth-Century America."),
      book("Chéroux, Clémént and Andreas Fischer (eds.).", "The Perfect Medium: Photography and the Occult."),
      book("Cox, Robert S.", "Body and Soul: A Sympathetic History of American Spiritualism."),
      book("Hardinge, Emma.", "Modern American Spiritualism."),
      book("Hare, Robert.", "Experimental Investigations of the Spirit Manifestations."),
    ],
  },
  "神智学": {
    wikipedia: [
      { label: "Theosophy", url: "https://en.wikipedia.org/wiki/Theosophy" },
      { label: "Theosophical Society", url: "https://en.wikipedia.org/wiki/Theosophical_Society" },
    ],
    handbookChapter: "第四部分 —— H·P·布拉瓦茨基与神智学",
    officialSites: [
      { label: "The Theosophical Society, Adyar", url: "https://www.ts-adyar.org/" },
      { label: "Theosophical Society in America", url: "https://www.theosophical.org/" },
    ],
    books: [
      book("Barker, A. Trevor (ed.).", "The Mahatma Letters to A. P. Sinnett."),
      book("Blavatsky, H. P.", "The Key to Theosophy / The Secret Doctrine."),
      book("Campbell, Bruce F.", "Ancient Wisdom Revived: A History of the Theosophical Movement."),
      book("Gomes, Michael.", "The Dawning of the Theosophical Movement."),
      book("Kuhn, Alvin Boyd.", "Theosophy: A Revival of Ancient Wisdom."),
    ],
  },
  "人智学": {
    wikipedia: [
      { label: "Anthroposophy", url: "https://en.wikipedia.org/wiki/Anthroposophy" },
      { label: "Anthroposophical Society", url: "https://en.wikipedia.org/wiki/Anthroposophical_Society" },
    ],
    handbookChapter: "第四部分 —— 鲁道夫·施泰纳与人智学",
    officialSites: [
      { label: "Goetheanum", url: "https://goetheanum.ch/en" },
      { label: "Anthroposophical Society in America", url: "https://www.anthroposophy.org/" },
    ],
    books: [
      book("Barnes, Henry.", "A Life for the Spirit."),
      book("Lachman, Gary.", "Rudolf Steiner: An Introduction to His Life and Work."),
      book("Lindenberg, Christoph.", "Rudolf Steiner: A Biography."),
      book("McDermott, Robert (ed.).", "The New Essential Steiner."),
      book("Steiner, Rudolf.", "How to Know Higher Worlds / Intuitive Thinking as a Spiritual Path."),
    ],
  },
  "黄金黎明": {
    wikipedia: [
      { label: "Hermetic Order of the Golden Dawn", url: "https://en.wikipedia.org/wiki/Hermetic_Order_of_the_Golden_Dawn" },
    ],
    handbookChapter: "第四部分 —— 黄金黎明与东方圣殿骑士团",
    officialSites: [
      { label: "The Hermetic Order of the Golden Dawn", url: "https://hermeticgoldendawn.org/" },
      { label: "Hermetic Order of the Golden Dawn in Britain", url: "https://hogd.org.uk/" },
    ],
    books: [
      book("Howe, Ellic.", "The Magicians of the Golden Dawn."),
      book("Godwin, Joscelyn.", "The Theosophical Enlightenment."),
      book("Owen, Alex.", "The Place of Enchantment: British Occultism and the Culture of the Modern."),
    ],
  },
  "O.T.O.": {
    wikipedia: [
      { label: "Ordo Templi Orientis", url: "https://en.wikipedia.org/wiki/Ordo_Templi_Orientis" },
    ],
    handbookChapter: "第四部分 —— 黄金黎明与东方圣殿骑士团",
    officialSites: [
      { label: "Ordo Templi Orientis", url: "https://oto.org/" },
      { label: "O.T.O. U.S. Grand Lodge", url: "https://oto-usa.org/" },
    ],
    books: [
      book("Crowley, Aleister.", "The Confessions of Aleister Crowley."),
      book("King, Francis (ed.).", "The Secret Rituals of the O.T.O.."),
      book("Owen, Alex.", "The Place of Enchantment: British Occultism and the Culture of the Modern."),
    ],
  },
  "第四道": {
    wikipedia: [
      { label: "Fourth Way", url: "https://en.wikipedia.org/wiki/Fourth_Way" },
      { label: "George Gurdjieff", url: "https://en.wikipedia.org/wiki/George_Gurdjieff" },
    ],
    handbookChapter: "第四部分 —— 格奥尔基·伊万诺维奇·葛吉夫与第四道",
    officialSites: [
      { label: "International Gurdjieff Foundations", url: "https://www.gurdjieff-foundation.org/Home/" },
      { label: "The Gurdjieff Foundation", url: "https://www.gurdjieff.org/foundation.htm" },
    ],
    books: [
      book("Gurdjieff, G. I.", "Meetings with Remarkable Men / Beelzebub's Tales to His Grandson."),
      book("Moore, James.", "Gurdjieff: The Anatomy of a Myth."),
      book("Needleman, Jacob and George Baker (eds.).", "Gurdjieff: Essays and Reflections..."),
      book("Ouspensky, P. D.", "In Search of the Miraculous."),
      book("Salzmann, Jeanne de.", "The Reality of Being."),
    ],
  },
  "荣格学派": {
    wikipedia: [
      { label: "Analytical psychology", url: "https://en.wikipedia.org/wiki/Analytical_psychology" },
      { label: "Carl Jung", url: "https://en.wikipedia.org/wiki/Carl_Jung" },
    ],
    handbookChapter: "第四部分 —— C·G·荣格与荣格学派",
    officialSites: [
      { label: "International Association for Analytical Psychology (IAAP)", url: "https://iaap.org/" },
    ],
    books: [
      book("Bair, Deirde.", "Jung: A Biography."),
      book("Edinger, Edward.", "Ego and Archetype."),
      book("Jung, C. G.", "Memories, Dreams, Reflections / Collected Works."),
      book("Kirsch, Thomas B.", "The Jungians: A Comparative and Historical Perspective."),
      book("Samuels, Andrew.", "Jung and the Post-Jungians."),
    ],
  },
  "传统主义": {
    wikipedia: [
      { label: "Traditionalist School", url: "https://en.wikipedia.org/wiki/Traditionalist_School" },
      { label: "Rene Guenon", url: "https://en.wikipedia.org/wiki/Ren%C3%A9_Gu%C3%A9non" },
    ],
    handbookChapter: "第四部分 —— 勒内·盖农与传统主义",
    books: [
      book("Evola, Julius.", "The Path of Cinnabar / Revolt Against the Modern World."),
      book("Guénon, René.", "The Crisis of the Modern World / The Reign of Quantity and the Signs of the Times."),
      book("Quinn, William W.", "The Only Tradition."),
      book("Schuon, Frithjof.", "The Transcendent Unity of Religions."),
      book("Sedgwick, Mark.", "Against the Modern World."),
    ],
  },
  "二十世纪否定神学": {
    wikipedia: [
      { label: "Apophatic theology", url: "https://en.wikipedia.org/wiki/Apophatic_theology" },
    ],
    handbookChapter: "第四部分 —— 二十世纪的否定神学",
    books: [
      book("Johnston, William.", "Christian Zen / The Mysticism of the Cloud of Unknowing."),
      book("Merrell-Wolff, Franklin.", "Experience and Philosophy."),
      book("Nishitani, Keiji.", "Religion and Nothingness."),
      book("Roberts, Bernadette.", "The Path to No-Self / The Experience of No-Self."),
      book("Versluis, Arthur.", "Wisdom's Children: A Christian Esoteric Tradition."),
    ],
  },
  "威卡": {
    wikipedia: [{ label: "Wicca", url: "https://en.wikipedia.org/wiki/Wicca" }],
    handbookChapter: "第四部分 —— 当代异教",
    officialSites: [
      { label: "Covenant of the Goddess", url: "https://cog.org/" },
      { label: "Aquarian Tabernacle Church", url: "https://www.atcwicca.org/" },
      { label: "The Pagan Federation", url: "https://www.paganfed.org/" },
    ],
    books: [
      book("Albanese, Catherine.", "Nature Religion in America."),
      book("Clifton, Chas S.", "Her Hidden Children: The Rise of Wicca and Paganism in America."),
      book("Gardner, Gerald.", "Witchcraft Today."),
      book("Hutton, Ronald.", "The Triumph of the Moon."),
      book("York, Michael.", "Pagan Theology: Paganism as a World Religion."),
    ],
  },
  "重建派异教": {
    wikipedia: [
      { label: "Pagan reconstructionism", url: "https://en.wikipedia.org/wiki/Pagan_reconstructionism" },
    ],
    handbookChapter: "第四部分 —— 当代异教",
    officialSites: [
      { label: "Hellenion", url: "https://www.hellenion.org/" },
      { label: "Paganachd", url: "https://paganachd.com/" },
    ],
    books: [
      book("Albanese, Catherine.", "Nature Religion in America."),
      book("Clifton, Chas S.", "Her Hidden Children: The Rise of Wicca and Paganism in America."),
      book("Hutton, Ronald.", "Blood and Mistletoe."),
      book("York, Michael.", "Pagan Theology: Paganism as a World Religion."),
    ],
  },
  "新纪元": {
    wikipedia: [{ label: "New Age", url: "https://en.wikipedia.org/wiki/New_Age" }],
    handbookChapter: "第四部分 —— 新纪元",
    books: [
      book("Hammer, Olav.", "Claiming Knowledge."),
      book("Hanegraaff, Wouter J.", "New Age Religion and Western Culture."),
      book("Heelas, Paul.", "The New Age Movement."),
      book("Kemp, Daren.", "New Age: A Guide."),
      book("York, Michael.", "The Emerging Network: A Sociology of the New Age and Neo-Pagan Movements."),
    ],
  },
};

for (const detail of RESULT_DETAILS) {
  const quoteMap: Record<string, string> = {
    "毕达哥拉斯主义":
      "在他们看来，世界深处不是混乱，而是一首由数字、比例与和声写成的宇宙乐曲，而灵魂的修行，就是重新学会听懂它。",
    "新柏拉图主义":
      "万物流溢自唯一的“太一”，而人的一生，是沿着内在的阶梯逆流而上，在失去自我之处重新靠近本源。",
    "晚古赫尔墨斯主义":
      "世界、神与人彼此映照，真正的知识不是推理出来的，而是在神圣启示中突然想起“我是谁、宇宙又是什么”。",
    "文艺复兴赫尔墨斯主义":
      "他们相信古老智慧散落在诸文明之中，于是试图把魔法、哲学与宗教重新缝合，织回一张宇宙同源的网。",
    "诺斯替主义":
      "物质世界像一层误造的壳，而灵魂中仍有一粒光的碎片，等待在灵知中忆起自己真正来自何处。",
    "早期犹太冥契主义":
      "神圣不是抽象观念，而是通往天界宫殿的危险道路；修行者以祷文、神名与勇气穿越诸天，去凝视战车上的荣耀。",
    "早期基督教冥契主义":
      "末世不再只是未来的戏剧，而是此刻便可在洗礼、圣餐与圣灵中预尝的转化：人重新被塑成神的形象。",
    "苏菲主义":
      "在一声声念诵中，世界的表面渐渐退去，留下的不是远方的真主，而是万物深处那位一直在召唤灵魂归返的唯一者。",
    "卡巴拉":
      "宇宙不是静止的结构，而是神性自身流动、分裂与复合的生命之树；人的行为与诠释，也在悄悄参与这场修复。",
    "基督教卡巴拉":
      "他们试图在希伯来字母、神名与源质的隐秘结构里，找到一条能证明基督教真理、也连接古老智慧的神秘桥梁。",
    "中世纪基督教冥契主义":
      "灵魂向上并不总靠知识，有时更像一场在爱中缓慢燃烧的净化：越放下自己，越靠近上帝。",
    "女性冥契主义":
      "在她们那里，身体不是障碍，而是神圣穿透人的伤口、眼泪、颤栗与狂喜时留下的活痕迹。",
    "帕拉塞尔苏斯主义":
      "自然不是沉默的物质，而是一部写满签名与药力的活书；真正的医者，必须学会从万物中提取那一点隐藏的火。",
    "玫瑰十字会":
      "他们把改革世界的希望写成寓言：通过炼金般的变形，人不仅要认识宇宙，还要把自己铸造成更高一级的生命。",
    "基督教神智学":
      "上帝并非静止完满，而是在黑暗与光明的张力中显现自身；人的灵魂越向内走，也越像在观看神自己的诞生。",
    "共济会":
      "人生被理解为一场象征性的建造：粗糙的石块要在仪式、秩序与德性中慢慢修凿，直到内在圣殿成形。",
    "斯威登堡主义":
      "世界与天堂彼此对应，万物都在暗示更深的属灵意义；真正决定灵魂去处的，不是口号，而是你最深处真正所爱之物。",
    "动物磁气":
      "他们相信宇宙间流动着一种微妙而有生命的力量，而人可以在恍惚、传导与共振中，触到意识尚未命名的层面。",
    "唯灵论":
      "死亡不是断裂，而是一道仍可通话的门；借由灵媒，生者与死者共同拼出一个仍在继续学习、改革与进化的宇宙。",
    "神智学":
      "所有宗教与文明都被视作同一古老智慧的碎片，而人类与宇宙一起，在漫长轮回中向更高的意识层层展开。",
    "人智学":
      "灵性知识不该只停留在出神时刻，而应被训练成一种新的感知能力，最终重新流入教育、农业、医学与日常世界。",
    "黄金黎明":
      "他们把西方秘学的碎片熔成一整套可操作的象征机器，仿佛只要仪式足够精密，人就能沿着符号攀上星界。",
    "O.T.O.":
      "在这里，欲望、身体与禁忌不再只是需要压抑的东西，而被视为可点燃意志、撬动新纪元的危险火种。",
    "第四道":
      "人被看作在睡眠中运转的机器，而修行不是逃进山林，而是在世俗摩擦里一次次强迫自己醒来。",
    "荣格学派":
      "神话、炼金术与梦境不再只是古人留下的奇谈，而是心灵深处原型的回声；所谓修行，常常就是学会与自己的无意识和解。",
    "传统主义":
      "现代世界被视为远离本源的衰败时代，真正的道路不是发明新真理，而是在残余的正统传统中重新接上那条古老的金线。",
    "二十世纪否定神学":
      "走到最深处时，语言、概念与“上帝”这个词本身都要被放下，剩下的是一种几乎不能说出的空明与临在。",
    "威卡":
      "神圣不只在高天，也在月相、森林、身体与季节轮回中；修行像与自然共同呼吸，也像重新允许生命本身发光。",
    "重建派异教":
      "他们不满足于模糊的“古老感觉”，而是试图从断裂的文献、语言与歌谣中，把祖先的神重新一位一位请回世界。",
    "新纪元":
      "它像一座永不封馆的灵性集市：能量、疗愈、轮回、通灵与自我成长被重新拼接，只为寻找一种更柔软也更个人化的救赎语言。",
  };

  detail.introductionQuote = quoteMap[detail.systemName] ?? detail.introductionQuote;
  detail.highlightedQuote = quoteMap[detail.systemName] ?? detail.highlightedQuote;
  detail.resourceGuide = RESOURCE_GUIDES_BY_NAME[detail.systemName];
}
