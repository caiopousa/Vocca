import PageHeader from "@/components/PageHeader";
import FerramentasTabs from "@/components/FerramentasTabs";

export const metadata = {
  title: "Ferramentas — Vocca",
};

export default function FerramentasPage() {
  return (
    <div className="flex flex-col gap-6">
      <PageHeader
        title="Ferramentas"
        subtitle="Dois atalhos pra reforçar o que você já viu no cronograma — sem depender de IA, só reaproveitando o que já existe por aí."
      />
      <FerramentasTabs />
    </div>
  );
}
