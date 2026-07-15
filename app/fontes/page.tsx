import { sourcesData, bridgeData } from "@/lib/generator";
import SourceCard from "@/components/SourceCard";
import BridgeTable from "@/components/BridgeTable";

export const metadata = {
  title: "Fontes — Vocca",
};

export default function FontesPage() {
  return (
    <div className="flex flex-col gap-10">
      <div>
        <h1 className="text-xl font-semibold text-text mb-1">Fontes de conteúdo</h1>
        <p className="text-xs text-text-dim">
          Canais, sites e comunidades curados por categoria — a base que
          alimenta o gerador de cronograma.
        </p>
      </div>

      {sourcesData.categories.map((category) => {
        const items = sourcesData.items.filter((item) => item.category === category.id);
        if (items.length === 0) return null;
        return (
          <div key={category.id}>
            <h2 className="text-sm font-semibold text-text mb-3">{category.label}</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {items.map((item) => (
                <SourceCard key={item.id} source={item} />
              ))}
            </div>
          </div>
        );
      })}

      <div>
        <h2 className="text-sm font-semibold text-text mb-1">Tema Ponte (PT → EN)</h2>
        <p className="text-xs text-text-dim mb-3">
          Canais em português que funcionam como ponte — assiste em PT
          primeiro, depois busca o mesmo assunto em inglês.
        </p>
        <BridgeTable pairs={bridgeData} />
      </div>

      <div>
        <h2 className="text-sm font-semibold text-text mb-3">
          Ordem de dificuldade pra shadowing
        </h2>
        <ol className="flex flex-col gap-1.5 list-decimal list-inside">
          {sourcesData.shadowingOrder.map((name) => (
            <li key={name} className="text-xs text-text-dim">
              {name}
            </li>
          ))}
        </ol>
      </div>
    </div>
  );
}
