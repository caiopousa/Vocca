"use client";

import { useEffect, useState } from "react";
import { Quotes, Copy, Check, BookmarkSimple } from "@phosphor-icons/react/dist/ssr";
import type { VocabTerm } from "@/lib/types";
import { isSaved, toggleSaved } from "@/lib/collection";

export default function VocabCard({ term }: { term: VocabTerm }) {
  const [copied, setCopied] = useState(false);
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    setSaved(isSaved(term.term));
  }, [term.term]);

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(term.term);
      setCopied(true);
      setTimeout(() => setCopied(false), 1500);
    } catch {
      // clipboard indisponível — ignora
    }
  }

  function handleToggleSave() {
    toggleSaved(term.term);
    setSaved((s) => !s);
  }

  return (
    <div className="bg-bg-2 border border-border-soft rounded p-3.5 flex flex-col gap-2">
      <div className="flex items-start justify-between gap-2">
        <div>
          <p className="text-sm font-semibold text-text leading-snug">{term.term}</p>
          <p className="text-2xs text-text-muted mt-0.5">{term.translation}</p>
        </div>
        <div className="flex items-center gap-2.5 shrink-0 mt-0.5">
          <button
            type="button"
            onClick={handleToggleSave}
            aria-label={saved ? "Remover dos salvos" : "Salvar palavra"}
            className={`transition-colors ${saved ? "text-accent" : "text-text-muted hover:text-accent"}`}
          >
            <BookmarkSimple size={14} weight={saved ? "fill" : "bold"} />
          </button>
          <button
            type="button"
            onClick={handleCopy}
            aria-label="Copiar palavra"
            className="text-text-muted hover:text-accent transition-colors"
          >
            {copied ? (
              <Check size={14} weight="bold" className="text-accent" />
            ) : (
              <Copy size={14} weight="bold" />
            )}
          </button>
        </div>
      </div>
      <p className="flex items-start gap-1.5 text-2xs text-text-dim italic leading-relaxed border-t border-border-soft pt-2">
        <Quotes size={11} className="text-text-muted shrink-0 mt-0.5" weight="fill" />
        {term.example}
      </p>
    </div>
  );
}
