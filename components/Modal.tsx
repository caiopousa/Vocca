"use client";

import { Warning } from "@phosphor-icons/react/dist/ssr";

export default function Modal({
  open,
  title,
  description,
  confirmLabel,
  cancelLabel = "Cancelar",
  onConfirm,
  onCancel,
}: {
  open: boolean;
  title: string;
  description: string;
  confirmLabel: string;
  cancelLabel?: string;
  onConfirm: () => void;
  onCancel: () => void;
}) {
  if (!open) return null;

  return (
    <div className="print:hidden fixed inset-0 z-[60] flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-black/70 backdrop-blur-sm" onClick={onCancel} />
      <div className="relative bg-[#111] border border-bg-5 rounded-xl p-6 max-w-[360px] w-full">
        <div className="flex items-start gap-3 mb-4">
          <Warning size={20} weight="bold" className="text-accent shrink-0 mt-0.5" />
          <div>
            <h3 className="text-sm font-semibold text-text mb-1">{title}</h3>
            <p className="text-xs text-text-dim leading-relaxed">{description}</p>
          </div>
        </div>
        <div className="flex gap-2 border-t border-border-soft pt-3.5">
          <button
            type="button"
            onClick={onCancel}
            className="flex-1 h-9 rounded bg-bg-4 text-text-dim text-xs font-medium border border-border hover:bg-bg-5 hover:text-text transition"
          >
            {cancelLabel}
          </button>
          <button
            type="button"
            onClick={onConfirm}
            className="flex-1 h-9 rounded bg-accent text-[#1a0a1a] text-xs font-semibold hover:opacity-90 active:scale-[0.98] transition"
          >
            {confirmLabel}
          </button>
        </div>
      </div>
    </div>
  );
}
