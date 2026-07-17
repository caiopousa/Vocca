"use client";

import { useEffect, useState } from "react";
import { DownloadSimple } from "@phosphor-icons/react/dist/ssr";
import { vocabData, vocabGeneralData, vocabEssentialsData } from "@/lib/generator";
import { getSavedWords } from "@/lib/collection";
import type { VocabTerm } from "@/lib/types";

const GROUPS: Array<{ id: string; label: string; terms: VocabTerm[] }> = [
  {
    id: "ux-product",
    label: "UX / Product",
    terms: vocabData.filter((t) => t.category === "ux-product"),
  },
  {
    id: "business",
    label: "Business",
    terms: vocabData.filter((t) => t.category === "business"),
  },
  { id: "geral", label: "Geral", terms: vocabGeneralData },
  {
    id: "verbo-comum",
    label: "Beginner 101 — Verbos essenciais",
    terms: vocabEssentialsData.filter((t) => t.category === "verbo-comum"),
  },
  {
    id: "phrasal-verb",
    label: "Beginner 101 — Phrasal Verbs",
    terms: vocabEssentialsData.filter((t) => t.category === "phrasal-verb"),
  },
];

const ALL_TERMS = [...vocabData, ...vocabGeneralData, ...vocabEssentialsData];

function downloadTsv(terms: VocabTerm[]) {
  const lines = terms.map((t) => `${t.term}\t${t.translation} — "${t.example}"`);
  const blob = new Blob([lines.join("\n")], { type: "text/plain;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = "vocca-anki.txt";
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}

export default function AnkiExporter() {
  const [selected, setSelected] = useState<Set<string>>(new Set());
  const [savedWords, setSavedWords] = useState<string[]>([]);

  useEffect(() => {
    setSavedWords(getSavedWords());
  }, []);

  function toggle(term: string) {
    setSelected((prev) => {
      const next = new Set(prev);
      if (next.has(term)) next.delete(term);
      else next.add(term);
      return next;
    });
  }

  function selectSaved() {
    setSelected(new Set(savedWords));
  }

  function selectGroup(terms: VocabTerm[]) {
    setSelected((prev) => {
      const next = new Set(prev);
      terms.forEach((t) => next.add(t.term));
      return next;
    });
  }

  function clearSelection() {
    setSelected(new Set());
  }

  function handleExport() {
    const chosen = ALL_TERMS.filter((t) => selected.has(t.term));
    downloadTsv(chosen);
  }

  const savedTerms = ALL_TERMS.filter((t) => savedWords.includes(t.term));

  return (
    <div className="flex flex-col gap-4">
      <p className="text-xs text-text-dim leading-relaxed">
        Marque as palavras que quer levar pro Anki (ou salve algumas
        clicando no marcador nos cards de vocabulário) e baixe um arquivo
        pronto pra importar — Anki → <span className="text-text">File → Import</span>.
      </p>

      <div className="flex items-center justify-between gap-2 flex-wrap">
        <p className="text-xs text-text-dim">
          {selected.size} palavra{selected.size === 1 ? "" : "s"} selecionada
          {selected.size === 1 ? "" : "s"}
        </p>
        <div className="flex gap-3">
          {savedTerms.length > 0 && (
            <button
              type="button"
              onClick={selectSaved}
              className="text-2xs text-accent hover:underline"
            >
              Selecionar salvas ({savedTerms.length})
            </button>
          )}
          <button
            type="button"
            onClick={clearSelection}
            className="text-2xs text-text-muted hover:text-text-dim"
          >
            Limpar
          </button>
        </div>
      </div>

      <div className="flex flex-col gap-4 max-h-96 overflow-y-auto border border-border-soft rounded-lg p-3">
        {GROUPS.map((group) => (
          <div key={group.id}>
            <div className="flex items-center justify-between mb-1.5">
              <p className="text-2xs uppercase tracking-[0.05em] text-text-muted font-semibold">
                {group.label}
              </p>
              <button
                type="button"
                onClick={() => selectGroup(group.terms)}
                className="text-2xs text-text-muted hover:text-accent"
              >
                selecionar todas
              </button>
            </div>
            <div className="flex flex-col">
              {group.terms.map((t) => (
                <label
                  key={t.term}
                  className="flex items-center gap-2 py-1.5 px-2 rounded hover:bg-bg-3 cursor-pointer"
                >
                  <input
                    type="checkbox"
                    checked={selected.has(t.term)}
                    onChange={() => toggle(t.term)}
                    className="accent-accent shrink-0"
                  />
                  <span className="text-xs text-text shrink-0">{t.term}</span>
                  <span className="text-2xs text-text-muted truncate">
                    — {t.translation}
                  </span>
                </label>
              ))}
            </div>
          </div>
        ))}
      </div>

      <button
        type="button"
        onClick={handleExport}
        disabled={selected.size === 0}
        className="btn-primary h-10 flex items-center justify-center gap-2 rounded bg-accent text-[#1a0a1a] text-xs font-semibold hover:opacity-90 active:scale-[0.98] transition disabled:opacity-40 disabled:pointer-events-none"
      >
        <DownloadSimple size={14} weight="bold" />
        Baixar .txt pro Anki
      </button>
    </div>
  );
}
