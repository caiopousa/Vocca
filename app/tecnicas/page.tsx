import { techniquesData } from "@/lib/generator";
import TechniqueCard from "@/components/TechniqueCard";
import PageHeader from "@/components/PageHeader";

export const metadata = {
  title: "Técnicas — Vocca",
};

export default function TecnicasPage() {
  return (
    <div className="flex flex-col gap-6">
      <PageHeader
        title="Técnicas de aprendizado"
        subtitle="Como aplicar cada técnica — referência rápida pra quando o cronograma sortear uma que você esqueceu como funciona."
      />

      <div className="flex flex-col gap-4">
        {techniquesData.map((technique) => (
          <TechniqueCard key={technique.id} technique={technique} />
        ))}
      </div>
    </div>
  );
}
