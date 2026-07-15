import type { BridgePair } from "@/lib/types";

export default function BridgeTable({ pairs }: { pairs: BridgePair[] }) {
  return (
    <div className="flex flex-col gap-2">
      {pairs.map((pair) => (
        <div
          key={pair.pt}
          className="bg-bg-2 border border-border-soft rounded p-3 flex flex-col gap-1"
        >
          <div className="flex items-center gap-2 flex-wrap text-xs">
            <span className="font-semibold text-text">{pair.pt}</span>
            <span className="text-text-muted">→</span>
            <span className="text-accent">{pair.en}</span>
          </div>
          <p className="text-2xs text-text-dim leading-relaxed">{pair.strategy}</p>
        </div>
      ))}
    </div>
  );
}
