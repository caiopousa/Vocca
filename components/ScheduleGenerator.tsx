"use client";

import { useEffect, useState } from "react";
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
import TimeChips from "./TimeChips";
import FocusSelector from "./FocusSelector";
import SourceCard from "./SourceCard";
import VocabCard from "./VocabCard";

type Duration = "15" | "30" | "45" | "60";

export default function ScheduleGenerator() {
  const [duration, setDuration] = useState<Duration>("30");
  const [focus, setFocus] = useState<string>(scheduleData.dailyFocus[0].focus);
  const [session, setSession] = useState<GeneratedSession | null>(null);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const savedDuration = loadDuration() as Duration | null;
    const savedFocus = loadFocus();
    const savedSession = loadSession();
    const today = detectDayFocus();

    const initialDuration = savedDuration ?? "30";
    const initialFocus = savedFocus ?? today.focus;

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

  function handleGenerate() {
    const generated = generateSession(duration, focus, getRecentTechniques());
    pushRecentTechnique(generated.techniqueId);
    setSession(generated);
    saveSession(generated);
    saveDuration(duration);
    saveFocus(focus);
  }

  function handleRandomize() {
    handleGenerate();
  }

  if (!ready) {
    return <div className="h-64" />;
  }

  const technique = session ? getTechniqueById(session.techniqueId) : undefined;

  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-col gap-4">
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
            onClick={handleGenerate}
            className="btn-primary flex-1 h-10 rounded bg-accent text-[#1a0a1a] text-xs font-semibold hover:opacity-90 active:scale-[0.98] transition"
          >
            Gerar cronograma
          </button>
          <button
            type="button"
            onClick={handleRandomize}
            className="btn-secondary h-8 self-center px-4 rounded bg-bg-4 text-text-dim text-xs font-medium border border-border hover:bg-bg-5 hover:text-text transition"
          >
            Randomizar
          </button>
        </div>
      </div>

      {session && (
        <div className="flex flex-col gap-5 pt-2">
          {technique && (
            <div className="bg-bg-2 border border-border-soft rounded-lg p-4">
              <p className="text-2xs uppercase tracking-[0.08em] text-text-muted font-semibold mb-1">
                Técnica do dia
              </p>
              <p className="text-sm font-semibold text-text mb-1">{technique.name}</p>
              <p className="text-xs text-text-dim leading-relaxed">{technique.steps[0]}</p>
            </div>
          )}

          <div className="flex flex-col gap-3">
            {session.blocks.map((block) => (
              <div key={block.id} className="bg-bg-3 border border-border-soft rounded-lg p-4">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-xs font-semibold text-text">{block.label}</span>
                  <span className="text-2xs font-mono text-text-muted">{block.minutes}&apos;</span>
                </div>
                <p className="text-xs text-text-dim leading-relaxed mb-2">{block.instruction}</p>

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
            ))}
          </div>

          <div>
            <p className="text-2xs uppercase tracking-[0.08em] text-text-muted font-semibold mb-2">
              Vocabulário do dia
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              {session.vocab.map((term) => (
                <VocabCard key={term.term} term={term} />
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
