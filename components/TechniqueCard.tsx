import type { Technique } from "@/lib/types";

export default function TechniqueCard({ technique }: { technique: Technique }) {
  return (
    <div className="bg-bg-2 border border-border-soft rounded-lg p-5 flex flex-col gap-3">
      <div>
        <h3 className="text-sm font-semibold text-text mb-1">{technique.name}</h3>
        <p className="text-2xs text-text-muted">
          {technique.skill} · {technique.whenToUse}
        </p>
      </div>
      <ol className="flex flex-col gap-1.5 list-decimal list-inside">
        {technique.steps.map((step, i) => (
          <li key={i} className="text-xs text-text-dim leading-relaxed">
            {step}
          </li>
        ))}
      </ol>
      <p className="text-xs text-text-muted italic border-t border-border-soft pt-3">
        {technique.example}
      </p>
    </div>
  );
}
