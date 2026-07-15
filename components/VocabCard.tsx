import type { VocabTerm } from "@/lib/types";

export default function VocabCard({ term }: { term: VocabTerm }) {
  return (
    <div className="bg-bg-2 border border-border-soft rounded p-3 flex flex-col gap-1">
      <div className="flex items-baseline gap-2 flex-wrap">
        <span className="text-xs font-semibold text-text">{term.term}</span>
        <span className="text-2xs text-text-muted">— {term.translation}</span>
      </div>
      <p className="text-2xs text-text-dim italic leading-relaxed">&ldquo;{term.example}&rdquo;</p>
    </div>
  );
}
