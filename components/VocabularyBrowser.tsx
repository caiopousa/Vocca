"use client";

import { useState } from "react";
import type { VocabTerm } from "@/lib/types";
import VocabCard from "./VocabCard";

const FILTERS: Array<{ id: string; label: string }> = [
  { id: "all", label: "Todos" },
  { id: "ux-product", label: "UX / Product" },
  { id: "business", label: "Business" },
];

export default function VocabularyBrowser({ terms }: { terms: VocabTerm[] }) {
  const [filter, setFilter] = useState("all");

  const filtered = filter === "all" ? terms : terms.filter((t) => t.category === filter);

  return (
    <div className="flex flex-col gap-4">
      <div className="flex gap-2">
        {FILTERS.map((f) => {
          const isActive = filter === f.id;
          return (
            <button
              key={f.id}
              type="button"
              onClick={() => setFilter(f.id)}
              className={`chip h-8 px-3 rounded text-xs font-medium transition-colors ${
                isActive
                  ? "bg-accent text-[#1a0a1a]"
                  : "bg-bg-4 text-text-dim border border-border hover:bg-bg-5 hover:text-text"
              }`}
            >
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
