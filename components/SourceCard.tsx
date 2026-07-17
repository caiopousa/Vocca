import { ArrowUpRight } from "@phosphor-icons/react/dist/ssr";
import type { SourceItem } from "@/lib/types";
import { sourceTypeIcons } from "@/lib/icons";
import DifficultyMeter from "./DifficultyMeter";

export default function SourceCard({ source }: { source: SourceItem }) {
  const TypeIcon = sourceTypeIcons[source.type];

  const content = (
    <div className="group bg-bg-2 border border-border-soft rounded p-4 flex flex-col gap-3 h-full transition hover:-translate-y-0.5 hover:border-accent/40">
      <div className="flex items-start justify-between gap-2">
        <div className="flex items-center gap-2 min-w-0">
          {TypeIcon && <TypeIcon size={15} weight="bold" className="text-accent shrink-0" />}
          <span className="text-sm font-semibold text-text truncate">{source.name}</span>
        </div>
        {source.url && (
          <ArrowUpRight
            size={14}
            className="text-text-muted group-hover:text-accent transition-colors shrink-0"
          />
        )}
      </div>
      <p className="text-xs text-text-dim leading-relaxed">{source.description}</p>
      <DifficultyMeter difficulty={source.difficulty} />
    </div>
  );

  if (source.url) {
    return (
      <a href={source.url} target="_blank" rel="noopener noreferrer" className="block">
        {content}
      </a>
    );
  }

  return content;
}
