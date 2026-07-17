import { vocabData, vocabEssentialsData } from "@/lib/generator";
import VocabularyBrowser from "@/components/VocabularyBrowser";
import PageHeader from "@/components/PageHeader";

export const metadata = {
  title: "Vocabulário — Vocca",
};

const terms = [...vocabData, ...vocabEssentialsData];

export default function VocabularioPage() {
  return (
    <div className="flex flex-col gap-6">
      <PageHeader
        title="Glossário"
        subtitle="Termos técnicos, verbos essenciais e phrasal verbs — o mesmo pool que alimenta o gerador e o exportador de Anki."
      />
      <VocabularyBrowser terms={terms} />
    </div>
  );
}
