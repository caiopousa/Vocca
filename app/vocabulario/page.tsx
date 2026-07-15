import { vocabData } from "@/lib/generator";
import VocabularyBrowser from "@/components/VocabularyBrowser";

export const metadata = {
  title: "Vocabulário — Vocca",
};

export default function VocabularioPage() {
  return (
    <div className="flex flex-col gap-6">
      <div>
        <h1 className="text-xl font-semibold text-text mb-1">Glossário UX & Business</h1>
        <p className="text-xs text-text-dim">
          Termos técnicos em contexto real de trabalho — o mesmo pool que
          alimenta o vocabulário do gerador de cronograma.
        </p>
      </div>
      <VocabularyBrowser terms={vocabData} />
    </div>
  );
}
