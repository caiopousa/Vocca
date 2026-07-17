import ScheduleGenerator from "@/components/ScheduleGenerator";
import PageHeader from "@/components/PageHeader";

export default function HomePage() {
  return (
    <div className="flex flex-col gap-6">
      <div className="print:hidden">
        <PageHeader
          title="Cronograma de hoje"
          subtitle="Escolha o tempo disponível e gere uma sessão — fontes, técnica e vocabulário sorteados pra variar a rotina."
        />
      </div>
      <ScheduleGenerator />
    </div>
  );
}
