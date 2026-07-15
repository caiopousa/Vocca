import type { SourceItem } from "@/lib/types";

export default function SourceCard({ source }: { source: SourceItem }) {
  const content = (
    <div className="bg-bg-2 border border-border-soft rounded p-4 flex flex-col gap-2 h-full">
      <div className="flex items-center justify-between gap-2">
        <span className="text-sm font-semibold text-text">{source.name}</span>
        <span className="text-2xs uppercase tracking-[0.05em] text-text-muted shrink-0">
          {source.difficulty}
        </span>
      </div>
      <p className="text-xs text-text-dim leading-relaxed">{source.description}</p>
    </div>
  );

  if (source.url) {
    return (
      <a href={source.url} target="_blank" rel="noopener noreferrer" className="block hover:opacity-90 transition-opacity">
        {content}
      </a>
    );
  }

  return content;
}
