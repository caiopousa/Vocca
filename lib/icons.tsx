import type { Icon } from "@phosphor-icons/react";
import {
  Sparkle,
  Compass,
  GraduationCap,
  Books,
  Devices,
  PaintBrush,
  MagnifyingGlass,
  Microphone,
  PenNib,
  VideoCamera,
  Article,
  RedditLogo,
  SpeakerHigh,
  PuzzlePiece,
  Cards,
  ArrowsLeftRight,
  NotePencil,
  TreeStructure,
  ArrowsClockwise,
  Headphones,
  BookOpen,
  PencilSimple,
  Wrench,
} from "@phosphor-icons/react/dist/ssr";
import type { GeneratedBlock } from "./types";

export const pageIcons = {
  home: Sparkle,
  fontes: Compass,
  tecnicas: GraduationCap,
  vocabulario: Books,
  ferramentas: Wrench,
} as const;

export const categoryIcons: Record<string, Icon> = {
  "setups-tech": Devices,
  "arte-craft": PaintBrush,
  "investigativo-misterio": MagnifyingGlass,
  "ingles-aprendizado": GraduationCap,
  talks: Microphone,
  "design-tech": PenNib,
  "estranho-investigativo": Compass,
};

export const sourceTypeIcons: Record<string, Icon> = {
  video: VideoCamera,
  article: Article,
  reddit: RedditLogo,
};

export const techniqueIcons: Record<string, Icon> = {
  shadowing: SpeakerHigh,
  chunking: PuzzlePiece,
  "anki-contexto": Cards,
  "tema-ponte": ArrowsLeftRight,
  "transcricao-ativa": NotePencil,
  "verbos-padrao": TreeStructure,
  "revisao-espacada": ArrowsClockwise,
};

export function getBlockIcon(block: GeneratedBlock): Icon {
  if (block.bridge) return ArrowsLeftRight;
  if (block.type === "shadowing-practice") return SpeakerHigh;
  if (block.type === "output") return PencilSimple;
  if (block.type === "vocab") return Cards;
  if (block.type === "content" && block.source) {
    return block.source.type === "video" ? Headphones : BookOpen;
  }
  return Headphones;
}
