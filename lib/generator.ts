import scheduleDataRaw from "@/data/schedule.json";
import sourcesDataRaw from "@/data/sources.json";
import techniquesDataRaw from "@/data/techniques.json";
import bridgeDataRaw from "@/data/bridge.json";
import vocabDataRaw from "@/data/vocab.json";
import vocabGeneralDataRaw from "@/data/vocab-general.json";
import vocabEssentialsDataRaw from "@/data/vocab-essentials.json";
import type {
  ScheduleData,
  SourcesData,
  Technique,
  BridgePair,
  VocabTerm,
  SourceItem,
  ScheduleBlockDef,
  GeneratedBlock,
  GeneratedSession,
} from "./types";

export const scheduleData = scheduleDataRaw as ScheduleData;
export const sourcesData = sourcesDataRaw as SourcesData;
export const techniquesData = techniquesDataRaw as Technique[];
export const bridgeData = bridgeDataRaw as BridgePair[];
export const vocabData = vocabDataRaw as VocabTerm[];
export const vocabGeneralData = vocabGeneralDataRaw as VocabTerm[];
export const vocabEssentialsData = vocabEssentialsDataRaw as VocabTerm[];

const TEMA_PONTE_FOCUS = "Input Livre";

function randomInt(min: number, max: number): number {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

function pickRandom<T>(arr: T[]): T {
  return arr[randomInt(0, arr.length - 1)];
}

function sampleWithoutReplacement<T>(arr: T[], n: number): T[] {
  const pool = [...arr];
  const result: T[] = [];
  const count = Math.min(n, pool.length);
  for (let i = 0; i < count; i++) {
    const idx = randomInt(0, pool.length - 1);
    result.push(pool.splice(idx, 1)[0]);
  }
  return result;
}

export function detectDayFocus(date: Date = new Date()) {
  const dayIndex = date.getDay(); // 0 = domingo
  return scheduleData.dailyFocus[dayIndex];
}

function pickTechnique(recentIds: string[]): Technique {
  const weighted = techniquesData.map((t) => ({
    technique: t,
    weight: recentIds.includes(t.id) ? 1 : 4,
  }));
  const total = weighted.reduce((sum, w) => sum + w.weight, 0);
  let roll = Math.random() * total;
  for (const w of weighted) {
    roll -= w.weight;
    if (roll <= 0) return w.technique;
  }
  return weighted[weighted.length - 1].technique;
}

function sourcesForSkill(skill: "listening" | "reading" | "listening-reading"): SourceItem[] {
  if (skill === "listening-reading") {
    const pool = Math.random() < 0.5 ? "listening" : "reading";
    return sourcesData.items.filter((s) => s.skills.includes(pool));
  }
  return sourcesData.items.filter((s) => s.skills.includes(skill));
}

function pickSource(skill: "listening" | "reading" | "listening-reading", used: Set<string>): SourceItem {
  const pool = sourcesForSkill(skill).filter((s) => !used.has(s.id));
  const finalPool = pool.length > 0 ? pool : sourcesForSkill(skill);
  const chosen = pickRandom(finalPool);
  used.add(chosen.id);
  return chosen;
}

export function generateVocabPool(count: number): VocabTerm[] {
  const half = Math.ceil(count / 2);
  const fromTechnical = sampleWithoutReplacement(vocabData, half);
  const fromGeneral = sampleWithoutReplacement(vocabGeneralData, count - fromTechnical.length);
  const combined = [...fromTechnical, ...fromGeneral];
  // shuffle
  for (let i = combined.length - 1; i > 0; i--) {
    const j = randomInt(0, i);
    [combined[i], combined[j]] = [combined[j], combined[i]];
  }
  return combined;
}

export function generateSession(
  duration: "15" | "30" | "45" | "60",
  focus: string[],
  recentTechniqueIds: string[]
): GeneratedSession {
  const durationDef = scheduleData.durations[duration];
  const technique = pickTechnique(recentTechniqueIds);
  const isBridgeDay = focus.includes(TEMA_PONTE_FOCUS);

  const usedSourceIds = new Set<string>();
  let lastContentBlock: GeneratedBlock | null = null;
  const blocks: GeneratedBlock[] = [];

  for (const def of durationDef.blocks) {
    if (def.type === "content") {
      if (isBridgeDay) {
        const bridge = pickRandom(bridgeData);
        const block: GeneratedBlock = {
          id: def.id,
          label: def.label,
          minutes: def.minutes,
          type: def.type,
          instruction: def.instruction,
          bridge,
          referenceLabel: `${bridge.pt} → ${bridge.en}`,
        };
        blocks.push(block);
        lastContentBlock = block;
      } else {
        const source = pickSource(def.skill ?? "listening-reading", usedSourceIds);
        const block: GeneratedBlock = {
          id: def.id,
          label: def.label,
          minutes: def.minutes,
          type: def.type,
          instruction: def.instruction,
          source,
          referenceLabel: source.name,
        };
        blocks.push(block);
        lastContentBlock = block;
      }
    } else if (def.type === "shadowing-practice") {
      blocks.push({
        id: def.id,
        label: def.label,
        minutes: def.minutes,
        type: def.type,
        instruction: def.instruction,
        referenceLabel: lastContentBlock?.referenceLabel ?? null,
      });
    } else if (def.type === "vocab") {
      // vocab is generated separately below, block just carries the instruction
      blocks.push({
        id: def.id,
        label: def.label,
        minutes: def.minutes,
        type: def.type,
        instruction: def.instruction,
      });
    } else {
      blocks.push({
        id: def.id,
        label: def.label,
        minutes: def.minutes,
        type: def.type,
        instruction: def.instruction,
        referenceLabel: lastContentBlock?.referenceLabel ?? null,
      });
    }
  }

  const vocabBlockDef = durationDef.blocks.find((b) => b.type === "vocab") as
    | ScheduleBlockDef
    | undefined;
  const vocabCount = vocabBlockDef?.count
    ? randomInt(vocabBlockDef.count[0], vocabBlockDef.count[1])
    : 5;
  const vocab = generateVocabPool(vocabCount);

  return {
    duration,
    focus,
    techniqueId: technique.id,
    blocks,
    vocab,
    generatedAt: new Date().toISOString(),
  };
}

export function getTechniqueById(id: string): Technique | undefined {
  return techniquesData.find((t) => t.id === id);
}
