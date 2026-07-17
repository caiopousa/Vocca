"use client";

import { useState } from "react";
import { Cards, MagnifyingGlass } from "@phosphor-icons/react/dist/ssr";
import AnkiExporter from "./AnkiExporter";
import ExampleFinder from "./ExampleFinder";

const TABS = [
  { id: "anki", label: "Anki", icon: Cards },
  { id: "exemplos", label: "Exemplo de Palavras", icon: MagnifyingGlass },
] as const;

type TabId = (typeof TABS)[number]["id"];

export default function FerramentasTabs() {
  const [active, setActive] = useState<TabId>("anki");

  return (
    <div className="flex flex-col gap-6">
      <div className="flex gap-2 border-b border-border-soft">
        {TABS.map((tab) => {
          const TabIcon = tab.icon;
          const isActive = active === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActive(tab.id)}
              className={`relative flex items-center gap-1.5 px-3 py-2.5 text-xs transition-colors ${
                isActive ? "text-text" : "text-text-muted hover:text-text-dim"
              }`}
            >
              <TabIcon size={14} weight={isActive ? "bold" : "regular"} />
              {tab.label}
              {isActive && (
                <span className="absolute left-0 right-0 -bottom-px h-0.5 rounded-full bg-accent" />
              )}
            </button>
          );
        })}
      </div>

      {active === "anki" ? <AnkiExporter /> : <ExampleFinder />}
    </div>
  );
}
