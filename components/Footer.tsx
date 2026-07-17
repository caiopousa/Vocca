import { Gochi_Hand } from "next/font/google";

const gochiHand = Gochi_Hand({ weight: "400", subsets: ["latin"] });

export default function Footer() {
  return (
    <footer className="print:hidden border-t border-border-soft mt-12">
      <div className="max-w-3xl mx-auto px-4 py-8 flex flex-col gap-6">
        <div>
          <p className="text-2xs uppercase tracking-[0.08em] text-text-muted font-semibold mb-2">
            Sobre o Vocca
          </p>
          <p className="text-xs text-text-dim leading-relaxed mb-3">
            O Vocca não é um app de &ldquo;aprender inglês do zero&rdquo;. É uma
            ferramenta de rotina pra quem já tem nível intermediário+ e quer
            fluência ativa — misturando prática diária com desenvolvimento de
            vocabulário técnico de UX, produto e business.
          </p>
          <p className="text-xs text-text-dim leading-relaxed">
            A ideia surgiu da necessidade de sustentar uma rotina de estudo que
            já existia, mas vinha ficando repetitiva. O gerador de cronograma
            resolve isso: quebra a monotonia sorteando fontes, técnicas e
            vocabulário novo a cada sessão.
          </p>
        </div>

        <p className="text-2xs text-text-muted">
          Criado por{" "}
          <a
            href="https://www.caiopousa.com.br"
            target="_blank"
            rel="noopener noreferrer"
            className={`text-accent hover:text-accent-hover transition-colors text-sm ${gochiHand.className}`}
          >
            @Caio Pousa
          </a>
        </p>
      </div>
    </footer>
  );
}
