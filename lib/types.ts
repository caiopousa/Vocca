export type SkillTag = "listening" | "reading" | "shadowing";
export type BlockSkill = "listening" | "reading" | "listening-reading";
export type BlockType = "content" | "output" | "vocab" | "shadowing-practice";

export interface SourceItem {
  id: string;
  name: string;
  category: string;
  type: string;
  skills: SkillTag[];
  difficulty: string;
  description: string;
  url?: string;
}

export interface SourceCategory {
  id: string;
  label: string;
}

export interface SourcesData {
  categories: SourceCategory[];
  items: SourceItem[];
  shadowingOrder: string[];
}

export interface BridgePair {
  pt: string;
  en: string;
  strategy: string;
}

export interface VocabTerm {
  term: string;
  translation: string;
  category?: string;
  example: string;
}

export interface Technique {
  id: string;
  name: string;
  skill: string;
  whenToUse: string;
  steps: string[];
  example: string;
}

export interface ScheduleBlockDef {
  id: string;
  label: string;
  minutes: number;
  type: BlockType;
  skill?: BlockSkill;
  instruction: string;
  count?: [number, number];
}

export interface DurationDef {
  minutes: number;
  note?: string;
  blocks: ScheduleBlockDef[];
}

export interface DailyFocus {
  day: string;
  label: string;
  focus: string;
  technique: string;
}

export interface ScheduleData {
  dailyFocus: DailyFocus[];
  focusOptions: string[];
  durations: Record<"15" | "30" | "45" | "60", DurationDef>;
}

export interface GeneratedBlock {
  id: string;
  label: string;
  minutes: number;
  type: BlockType;
  instruction: string;
  source?: SourceItem | null;
  bridge?: BridgePair | null;
  referenceLabel?: string | null;
}

export interface GeneratedSession {
  duration: "15" | "30" | "45" | "60";
  focus: string[];
  techniqueId: string;
  blocks: GeneratedBlock[];
  vocab: VocabTerm[];
  generatedAt: string;
}
