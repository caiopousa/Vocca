import { TrendUp, ArrowsLeftRight } from "@phosphor-icons/react/dist/ssr";
import { sourcesData, bridgeData } from "@/lib/generator";
import { categoryIcons } from "@/lib/icons";
import SourceCard from "@/components/SourceCard";
import BridgeTable from "@/components/BridgeTable";
import PageHeader from "@/components/PageHeader";

export const metadata = {
  title: "Fontes — Vocca",
};

export default function FontesPage() {
  return (
    <div className="flex flex-col gap-10">
      <PageHeader
        title="Fontes de conteúdo"
        subtitle="Canais, sites e comunidades curados por categoria — a base que alimenta o gerador de cronograma."
      />

      <nav className="flex flex-wrap gap-2">
        {sourcesData.categories.map((category) => {
          const CategoryIcon = categoryIcons[category.id];
          return (
            <a
              key={category.id}
              href={`#${category.id}`}
              className="flex items-center gap-1.5 bg-bg-4 text-text-dim border border-border rounded-full px-3 py-1.5 text-xs hover:bg-bg-5 hover:text-text transition-colors"
            >
              {CategoryIcon && <CategoryIcon size={13} weight="bold" />}
              {category.label}
            </a>
          );
        })}
      </nav>

      {sourcesData.categories.map((category) => {
        const items = sourcesData.items.filter((item) => item.category === category.id);
        if (items.length === 0) return null;
        const CategoryIcon = categoryIcons[category.id];
        return (
          <div key={category.id} id={category.id} className="scroll-mt-6">
            <div className="flex items-center gap-2 mb-3">
              {CategoryIcon && <CategoryIcon size={16} weight="bold" className="text-accent shrink-0" />}
              <h2 className="text-sm font-semibold text-text">{category.label}</h2>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {items.map((item) => (
                <SourceCard key={item.id} source={item} />
              ))}
            </div>
          </div>
        );
      })}

      <div>
        <div className="flex items-center gap-2 mb-1">
          <ArrowsLeftRight size={16} weight="bold" className="text-accent shrink-0" />
          <h2 className="text-sm font-semibold text-text">Tema Ponte (PT → EN)</h2>
        </div>
        <p className="text-xs text-text-dim mb-3">
          Canais em português que funcionam como ponte — assiste em PT
          primeiro, depois busca o mesmo assunto em inglês.
        </p>
        <BridgeTable pairs={bridgeData} />
      </div>

      <div>
        <div className="flex items-center gap-2 mb-3">
          <TrendUp size={16} weight="bold" className="text-accent shrink-0" />
          <h2 className="text-sm font-semibold text-text">
            Ordem de dificuldade pra shadowing
          </h2>
        </div>
        <div className="flex flex-wrap gap-2">
          {sourcesData.shadowingOrder.map((name, i) => (
            <span
              key={name}
              className="flex items-center gap-2 bg-bg-2 border border-border-soft rounded-full pl-2 pr-3 py-1"
            >
              <span className="flex items-center justify-center w-5 h-5 rounded-full bg-accent text-[#1a0a1a] text-2xs font-bold shrink-0">
                {i + 1}
              </span>
              <span className="text-xs text-text-dim">{name}</span>
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
