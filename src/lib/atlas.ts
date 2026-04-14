import { RESULT_DETAILS_BY_NAME } from "../../resultText";
import { systems } from "../data/systems";

export type AtlasEntry = {
  id: string;
  name: string;
  era: string;
  archiveCode: string;
  category: AtlasCategory;
  shortSummary: string;
  introductionQuote: string;
  longDescription: string;
  image?: string;
  resourceGuide?: (typeof RESULT_DETAILS_BY_NAME)[string]["resourceGuide"];
};

export type AtlasCategory =
  | "all"
  | "classical"
  | "medieval"
  | "early_modern"
  | "modern";

export const ATLAS_CATEGORY_LABELS: Record<
  AtlasCategory,
  { label: string; accent?: string }
> = {
  all: { label: "全部" },
  classical: { label: "古典" },
  medieval: { label: "中世纪" },
  early_modern: { label: "近代早期" },
  modern: { label: "现代" },
};

function formatArchiveCode(id: string) {
  return id.replace(/_/g, " ").toUpperCase();
}

export function getAtlasCategoryFromEra(era: string): AtlasCategory {
  if (era === "古典古代" || era === "晚期古代") {
    return "classical";
  }

  if (
    era === "中世纪" ||
    era === "中世纪至近代" ||
    era === "文艺复兴" ||
    era === "文艺复兴至近代早期"
  ) {
    return "medieval";
  }

  if (era === "近代" || era === "近代早期") {
    return "early_modern";
  }

  return "modern";
}

export const ATLAS_ENTRIES: AtlasEntry[] = systems.reduce<AtlasEntry[]>(
  (entries, system) => {
    const detail = RESULT_DETAILS_BY_NAME[system.name];

    if (!detail) {
      return entries;
    }

    entries.push({
      id: system.id,
      name: system.name,
      era: system.era,
      archiveCode: formatArchiveCode(system.id),
      category: getAtlasCategoryFromEra(system.era),
      shortSummary: detail.shortSummary,
      introductionQuote: detail.introductionQuote,
      longDescription: detail.longDescription,
      image: detail.image,
      resourceGuide: detail.resourceGuide,
    });

    return entries;
  },
  [],
);

export const ATLAS_ENTRY_MAP = Object.fromEntries(
  ATLAS_ENTRIES.map((entry) => [entry.id, entry]),
) as Record<string, AtlasEntry>;
