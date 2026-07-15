import ScheduleGenerator from "@/components/ScheduleGenerator";

export default function HomePage() {
  return (
    <div className="flex flex-col gap-6">
      <div>
        <h1 className="text-xl font-semibold text-text mb-1">Cronograma de hoje</h1>
        <p className="text-xs text-text-dim">
          Escolha o tempo disponível e gere uma sessão — fontes, técnica e
          vocabulário sorteados pra variar a rotina.
        </p>
      </div>
      <ScheduleGenerator />
    </div>
  );
}
