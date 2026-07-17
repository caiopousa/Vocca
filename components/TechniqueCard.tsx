import { Quotes } from "@phosphor-icons/react/dist/ssr";
import type { Technique } from "@/lib/types";
import { techniqueIcons } from "@/lib/icons";

export default function TechniqueCard({ technique }: { technique: Technique }) {
  const TechIcon = techniqueIcons[technique.id];

  return (
    <div className="bg-bg-2 border border-border-soft rounded-lg p-5 flex flex-col gap-4">
      <div className="flex items-center gap-3">
        {TechIcon && <TechIcon size={18} weight="bold" className="text-accent shrink-0" />}
        <div className="min-w-0">
          <h3 className="text-sm font-semibold text-text">{technique.name}</h3>
          <span className="inline-block mt-1 text-2xs text-text-dim bg-bg-3 rounded-full px-2 py-0.5">
            {technique.skill} · {technique.whenToUse}
          </span>
        </div>
      </div>

      <ol className="flex flex-col border-l border-border-soft ml-3">
        {technique.steps.map((step, i) => (
          <li key={i} className="relative pl-5 pb-3 last:pb-0">
            <span className="absolute -left-[7px] top-1 w-3.5 h-3.5 rounded-full bg-bg-2 border border-accent flex items-center justify-center">
              <span className="w-1.5 h-1.5 rounded-full bg-accent" />
            </span>
            <span className="text-xs text-text-dim leading-relaxed">{step}</span>
          </li>
        ))}
      </ol>

      <p className="flex items-start gap-2 text-xs text-text-muted italic border-t border-border-soft pt-3">
        <Quotes size={14} className="text-text-muted shrink-0 mt-0.5" weight="fill" />
        {technique.example}
      </p>
    </div>
  );
}
