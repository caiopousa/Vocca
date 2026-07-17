"use client";

import { useState, type FormEvent } from "react";
import { ArrowUpRight } from "@phosphor-icons/react/dist/ssr";

function buildLinks(word: string) {
  const q = encodeURIComponent(word.trim());
  return [
    {
      name: "YouGlish",
      description: "Vídeos reais de gente falando a palavra em contexto",
      url: `https://youglish.com/pronounce/${q}/english`,
    },
    {
      name: "Ludwig",
      description: "Frases de exemplo com fonte, tipo um corretor de contexto",
      url: `https://ludwig.guru/s/${q}`,
    },
    {
      name: "Reverso Context",
      description: "Exemplos lado a lado em inglês e português",
      url: `https://context.reverso.net/translation/english-portuguese/${q}`,
    },
    {
      name: "Tatoeba",
      description: "Banco de frases de exemplo traduzidas pela comunidade",
      url: `https://tatoeba.org/en/sentences/search?query=${q}&from=eng`,
    },
  ];
}

export default function ExampleFinder() {
  const [word, setWord] = useState("");
  const [searched, setSearched] = useState("");

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    if (word.trim()) setSearched(word.trim());
  }

  const links = searched ? buildLinks(searched) : [];

  return (
    <div className="flex flex-col gap-4">
      <p className="text-xs text-text-dim leading-relaxed">
        Digite uma palavra e a gente já abre ela nas ferramentas certas de
        exemplo de uso — sem inventar frase, direto na fonte.
      </p>

      <form onSubmit={handleSubmit} className="flex gap-2">
        <input
          type="text"
          value={word}
          onChange={(e) => setWord(e.target.value)}
          placeholder="ex: trade-off"
          className="flex-1 min-w-0 bg-bg-3 text-text text-xs border border-border rounded-sm h-10 px-3 hover:border-text-muted focus:border-accent focus:outline-none transition-colors"
        />
        <button
          type="submit"
          disabled={!word.trim()}
          className="btn-primary h-10 px-4 rounded bg-accent text-[#1a0a1a] text-xs font-semibold hover:opacity-90 active:scale-[0.98] transition disabled:opacity-40 disabled:pointer-events-none"
        >
          Buscar
        </button>
      </form>

      {links.length > 0 && (
        <div className="flex flex-col gap-2">
          {links.map((link) => (
            <a
              key={link.name}
              href={link.url}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center justify-between gap-3 bg-bg-2 border border-border-soft rounded p-3 hover:border-accent/40 transition-colors"
            >
              <div className="min-w-0">
                <p className="text-xs font-semibold text-text">{link.name}</p>
                <p className="text-2xs text-text-dim mt-0.5">{link.description}</p>
              </div>
              <ArrowUpRight
                size={14}
                className="text-text-muted group-hover:text-accent transition-colors shrink-0"
              />
            </a>
          ))}
        </div>
      )}
    </div>
  );
}
