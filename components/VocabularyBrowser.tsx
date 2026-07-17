"use client";

import { useState } from "react";
import { SquaresFour, Cursor, Briefcase, TextAa, PuzzlePiece } from "@phosphor-icons/react/dist/ssr";
import type { VocabTerm } from "@/lib/types";
import VocabCard from "./VocabCard";

const FILTERS = [
  { id: "all", label: "Todos", icon: SquaresFour },
  { id: "ux-product", label: "UX / Product", icon: Cursor },
  { id: "business", label: "Business", icon: Briefcase },
  { id: "verbo-comum", label: "Verbos", icon: TextAa },
  { id: "phrasal-verb", label: "Phrasal Verbs", icon: PuzzlePiece },
];

export default function VocabularyBrowser({ terms }: { terms: VocabTerm[] }) {
  const [filter, setFilter] = useState("all");

  const filtered = filter === "all" ? terms : terms.filter((t) => t.category === filter);

  return (
    <div className="flex flex-col gap-4">
      <div className="flex flex-wrap gap-2">
        {FILTERS.map((f) => {
          const isActive = filter === f.id;
          const FilterIcon = f.icon;
          return (
            <button
              key={f.id}
              type="button"
              onClick={() => setFilter(f.id)}
              className={`chip h-8 flex items-center gap-1.5 px-3 rounded text-xs font-medium transition-colors shrink-0 ${
                isActive
                  ? "bg-accent text-[#1a0a1a]"
                  : "bg-bg-4 text-text-dim border border-border hover:bg-bg-5 hover:text-text"
              }`}
            >
              <FilterIcon size={13} weight="bold" />
              {f.label}
            </button>
          );
        })}
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
        {filtered.map((term) => (
          <VocabCard key={term.term} term={term} />
        ))}
      </div>
    </div>
  );
}
