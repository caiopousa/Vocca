"use client";

import { useEffect, useState } from "react";
import { Cards, ArrowClockwise, DiceFive, FilePdf } from "@phosphor-icons/react/dist/ssr";
import {
  scheduleData,
  generateSession,
  detectDayFocus,
  getTechniqueById,
} from "@/lib/generator";
import {
  loadDuration,
  loadFocus,
  loadSession,
  saveDuration,
  saveFocus,
  saveSession,
  pushRecentTechnique,
  getRecentTechniques,
} from "@/lib/storage";
import type { GeneratedSession } from "@/lib/types";
import { techniqueIcons, getBlockIcon } from "@/lib/icons";
import TimeChips from "./TimeChips";
import FocusSelector from "./FocusSelector";
import SourceCard from "./SourceCard";
import VocabCard from "./VocabCard";
import Modal from "./Modal";
import PrintableSchedule from "./PrintableSchedule";

type Duration = "15" | "30" | "45" | "60";

export default function ScheduleGenerator() {
  const [duration, setDuration] = useState<Duration>("30");
  const [focus, setFocus] = useState<string[]>([scheduleData.dailyFocus[0].focus]);
  const [session, setSession] = useState<GeneratedSession | null>(null);
  const [ready, setReady] = useState(false);
  const [confirmOpen, setConfirmOpen] = useState(false);

  useEffect(() => {
    const savedDuration = loadDuration() as Duration | null;
    const savedFocus = loadFocus();
    const savedSession = loadSession();
    const today = detectDayFocus();

    const initialDuration = savedDuration ?? "30";
    const initialFocus = savedFocus ?? [today.focus];

    setDuration(initialDuration);
    setFocus(initialFocus);

    if (savedSession) {
      setSession(savedSession);
    } else {
      const generated = generateSession(initialDuration, initialFocus, getRecentTechniques());
      pushRecentTechnique(generated.techniqueId);
      setSession(generated);
      saveSession(generated);
    }
    setReady(true);
  }, []);

  function doGenerate() {
    const generated = generateSession(duration, focus, getRecentTechniques());
    pushRecentTechnique(generated.techniqueId);
    setSession(generated);
    saveSession(generated);
    saveDuration(duration);
    saveFocus(focus);
  }

  function requestGenerate() {
    if (session) {
      setConfirmOpen(true);
    } else {
      doGenerate();
    }
  }

  function handleConfirmGenerate() {
    doGenerate();
    setConfirmOpen(false);
  }

  function handleExportPdf() {
    window.print();
  }

  if (!ready) {
    return <div className="h-64" />;
  }

  const technique = session ? getTechniqueById(session.techniqueId) : undefined;
  const TechniqueIcon = technique ? techniqueIcons[technique.id] : undefined;

  return (
    <div className="flex flex-col gap-6">
      <Modal
        open={confirmOpen}
        title="Gerar um novo cronograma?"
        description="Isso vai substituir a sessão atual. O que já foi gerado não fica salvo em nenhum outro lugar."
        confirmLabel="Gerar novo"
        onConfirm={handleConfirmGenerate}
        onCancel={() => setConfirmOpen(false)}
      />

      <div className="print:hidden flex flex-col gap-4">
        <div>
          <p className="text-2xs uppercase tracking-[0.08em] text-text-muted font-semibold mb-2">
            Tempo disponível
          </p>
          <TimeChips value={duration} onChange={setDuration} />
        </div>

        <div>
          <p className="text-2xs uppercase tracking-[0.08em] text-text-muted font-semibold mb-2">
            Foco do dia
          </p>
          <FocusSelector value={focus} options={scheduleData.focusOptions} onChange={setFocus} />
        </div>

        <div className="flex gap-2 pt-2">
          <button
            type="button"
            onClick={requestGenerate}
            className="btn-primary flex-1 h-10 flex items-center justify-center gap-2 rounded bg-accent text-[#1a0a1a] text-xs font-semibold hover:opacity-90 active:scale-[0.98] transition"
          >
            <ArrowClockwise size={14} weight="bold" />
            Gerar cronograma
          </button>
          <button
            type="button"
            onClick={requestGenerate}
            className="btn-secondary h-10 flex items-center justify-center gap-2 px-4 rounded bg-bg-4 text-text-dim text-xs font-medium border border-border hover:bg-bg-5 hover:text-text transition"
          >
            <DiceFive size={14} weight="bold" />
            Randomizar
          </button>
        </div>
      </div>

      {session && (
        <>
          <div className="print:hidden flex flex-col gap-5 pt-2">
            {technique && (
              <div className="flex items-start gap-3 bg-accent/5 border border-accent/30 rounded-lg p-4">
                {TechniqueIcon && (
                  <TechniqueIcon size={20} weight="bold" className="text-accent shrink-0 mt-0.5" />
                )}
                <div className="min-w-0">
                  <p className="text-2xs uppercase tracking-[0.08em] text-text-muted font-semibold mb-1">
                    Técnica do dia
                  </p>
                  <p className="text-sm font-semibold text-text mb-1">{technique.name}</p>
                  <p className="text-xs text-text-dim leading-relaxed">{technique.steps[0]}</p>
                </div>
              </div>
            )}

            <div className="relative flex flex-col gap-4 border-l border-border-soft ml-4 pl-6">
              {session.blocks.map((block) => {
                const BlockIcon = getBlockIcon(block);
                return (
                  <div key={block.id} className="relative">
                    <span className="absolute -left-[29px] top-0.5 flex items-center justify-center bg-bg text-accent">
                      <BlockIcon size={18} weight="bold" />
                    </span>
                    <div className="bg-bg-3 border border-border-soft rounded-lg p-4">
                      <div className="flex items-center justify-between mb-2 gap-2">
                        <span className="text-xs font-semibold text-text">{block.label}</span>
                        <span className="text-2xs font-mono text-text-dim bg-bg-4 rounded-full px-2 py-0.5 shrink-0">
                          {block.minutes}&apos;
                        </span>
                      </div>
                      <p className="text-xs text-text-dim leading-relaxed mb-2">
                        {block.instruction}
                      </p>

                      {block.referenceLabel && block.type === "shadowing-practice" && (
                        <p className="text-2xs text-accent">Baseado em: {block.referenceLabel}</p>
                      )}

                      {block.source && <SourceCard source={block.source} />}

                      {block.bridge && (
                        <div className="bg-bg-2 border border-border-soft rounded p-3">
                          <p className="text-xs">
                            <span className="font-semibold text-text">{block.bridge.pt}</span>{" "}
                            <span className="text-text-muted">→</span>{" "}
                            <span className="text-accent">{block.bridge.en}</span>
                          </p>
                          <p className="text-2xs text-text-dim mt-1 leading-relaxed">
                            {block.bridge.strategy}
                          </p>
                        </div>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>

            <div>
              <p className="flex items-center gap-1.5 text-2xs uppercase tracking-[0.08em] text-text-muted font-semibold mb-2">
                <Cards size={14} className="text-accent" weight="bold" />
                Vocabulário do dia
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {session.vocab.map((term) => (
                  <VocabCard key={term.term} term={term} />
                ))}
              </div>
            </div>

            <button
              type="button"
              onClick={handleExportPdf}
              className="h-10 flex items-center justify-center gap-2 rounded bg-bg-4 text-text-dim text-xs font-medium border border-border hover:bg-bg-5 hover:text-text transition"
            >
              <FilePdf size={14} weight="bold" />
              Exportar PDF
            </button>
          </div>

          <PrintableSchedule session={session} technique={technique} />
        </>
      )}
    </div>
  );
}
