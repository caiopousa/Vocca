import type { GeneratedSession, Technique } from "@/lib/types";

export default function PrintableSchedule({
  session,
  technique,
}: {
  session: GeneratedSession;
  technique?: Technique;
}) {
  const exportDate = new Date().toLocaleDateString("pt-BR", {
    day: "2-digit",
    month: "long",
    year: "numeric",
  });

  return (
    <div className="hidden print:block text-black bg-white p-8 text-[12pt] leading-normal">
      <h1 className="text-[20pt] font-bold mb-1">Vocca — Cronograma de estudo</h1>
      <p className="text-[10pt] text-gray-600 mb-6">
        Exportado em {exportDate} · {session.duration} min · Foco: {session.focus.join(", ")}
      </p>

      {technique && (
        <div className="mb-6 break-inside-avoid">
          <p className="font-semibold text-[13pt] mb-1">Técnica do dia: {technique.name}</p>
          <ol className="list-decimal list-inside text-[11pt]">
            {technique.steps.map((step, i) => (
              <li key={i}>{step}</li>
            ))}
          </ol>
        </div>
      )}

      <div className="mb-6">
        <p className="font-semibold text-[13pt] mb-2">Blocos da sessão</p>
        {session.blocks.map((block) => (
          <div key={block.id} className="mb-3 break-inside-avoid">
            <p className="font-semibold text-[11pt]">
              {block.label} — {block.minutes} min
            </p>
            <p className="text-[11pt]">{block.instruction}</p>
            {block.referenceLabel && block.type === "shadowing-practice" && (
              <p className="text-[11pt] italic">Baseado em: {block.referenceLabel}</p>
            )}
            {block.source && (
              <p className="text-[11pt] italic">
                {block.source.name} — {block.source.description}
                {block.source.url ? ` (${block.source.url})` : ""}
              </p>
            )}
            {block.bridge && (
              <p className="text-[11pt] italic">
                {block.bridge.pt} → {block.bridge.en}: {block.bridge.strategy}
              </p>
            )}
          </div>
        ))}
      </div>

      <div className="break-inside-avoid">
        <p className="font-semibold text-[13pt] mb-2">Vocabulário do dia</p>
        <ul className="list-disc list-inside text-[11pt]">
          {session.vocab.map((term) => (
            <li key={term.term} className="mb-1">
              <strong>{term.term}</strong> — {term.translation}: &ldquo;{term.example}&rdquo;
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
