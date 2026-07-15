import { techniquesData } from "@/lib/generator";
import TechniqueCard from "@/components/TechniqueCard";

export const metadata = {
  title: "Técnicas — Vocca",
};

export default function TecnicasPage() {
  return (
    <div className="flex flex-col gap-6">
      <div>
        <h1 className="text-xl font-semibold text-text mb-1">Técnicas de aprendizado</h1>
        <p className="text-xs text-text-dim">
          Como aplicar cada técnica — referência rápida pra quando o
          cronograma sortear uma que você esqueceu como funciona.
        </p>
      </div>

      <div className="flex flex-col gap-4">
        {techniquesData.map((technique) => (
          <TechniqueCard key={technique.id} technique={technique} />
        ))}
      </div>
    </div>
  );
}
