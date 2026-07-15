# Planejamento — Web App de Estudo de Inglês (caiolabs)

## 1. Conceito

Um web app pessoal, no mesmo espírito do **Cenna** e do **Prensa**: simples, com identidade forte, feito pra resolver um problema seu específico — nesse caso, sustentar uma rotina de estudo de inglês que já existe (a skill que já usamos no dia a dia) mas trazida pra uma interface própria, visual, com um gerador de cronograma que quebra a monotonia.

**Frase-guia:** não é um app de "aprender inglês do zero" — é uma ferramenta de *rotina* pra alguém que já tem nível intermediário+ e quer fluência ativa, misturando isso com desenvolvimento de vocabulário técnico de UX/produto/business.

## 2. Nome (seguindo o padrão Cenna/Prensa)

Nomes curtos, quase-palavras, com identidade própria. Algumas direções:

- **Vocca** (voz + vocabulário)
- **Fluir**
- **Praxe**
- **Ritmo**
- **Idi** (de idioma, curto e estranho o suficiente pra ter personalidade)

Domínio seguiria o padrão: `https://[nome]-caiolabs.vercel.app`

## 3. Arquitetura de páginas

```
/                    → Home: gerador de cronograma (o coração do app)
/fontes              → Subpágina com todas as fontes de conteúdo por categoria
/tecnicas            → Subpágina explicando cada técnica de estudo
/vocabulario          → Glossário de termos técnicos UX/Business (filtrável)
/progresso (v2)      → Histórico de sessões, streak, revisão espaçada
```

Navegação simples, tipo tab bar ou menu lateral minimalista — igual ao Cenna (menu enxuto, foco no conteúdo central).

## 4. Página principal — Gerador de cronograma

### Inputs do usuário
- **Tempo disponível**: seletor 15 / 30 / 45 / 60 min (chips, não dropdown — mais rápido de usar)
- **Foco do dia** (opcional, auto-detectado pelo dia da semana, mas editável): Listening, Reading, Speaking, Writing, Revisão
- **Botão "Gerar cronograma"** — cria uma sessão nova
- **Botão "Randomizar"** — sorteia outra combinação sem mudar os parâmetros

### Lógica de geração
1. Pega o tempo selecionado → define quantos blocos e quantos minutos por bloco (mesma lógica do `schedule.md`: 30min = 3 blocos, 45min = 4 blocos, 60min = 5 blocos).
2. Pra cada bloco, sorteia uma fonte de conteúdo dentro da categoria certa (ex: bloco de Listening sorteia entre LEMMiNO, Nerdforge, Bright Sun Films, MKBHD, Bobby Duke Arts).
3. Sorteia 1 técnica do dia (shadowing, chunking, Anki com contexto, tema ponte, verbos em padrão, revisão espaçada) — com leve peso pra não repetir a mesma dos últimos 2 dias (evita cair sempre na mesma).
4. Gera de 5 a 10 palavras de vocabulário — misturando pool geral + pool técnico UX/Business, sempre com frase de exemplo.
5. Botão "Randomizar" repete o sorteio dos passos 2–4 sem alterar o tempo/foco.

### Por que isso funciona pedagogicamente
Mantém a base Krashen (input compreensível) + Swain (output forçado) que você já usa, mas resolve o problema real: variedade automática evita que a rotina fique repetitiva e murche.

## 5. Subpágina `/fontes`

Grid de cards por categoria — atualizado com o conteúdo mais recente da skill (bem mais amplo que a versão anterior):

- **Setups & Tech**: MKBHD, Optimum Tech, Default Gaming, Astrobackyard
- **Arte & Craft**: Nerdforge, Bobby Duke Arts
- **Investigativo & Mistério**: LEMMiNO, Blameitonjorge, Bright Sun Films, Coffeehouse Crime, Atrocity Guide
- **Inglês & Aprendizado**: English With James, News in Levels
- **Talks**: TED Talks
- **Design & Tech**: Corridor Crew, UX Collective, doc.cc, Dense Discovery, Sidebar.io, It's Nice That
- **Estranho & Investigativo (leitura)**: Atlas Obscura, The Lineup, r/UnsolvedMysteries

Cada card com link direto, nível de dificuldade e categoria.

**Ordem de dificuldade pra shadowing (atualizada):**
LEMMiNO → News in Levels (nível 1→2) → Nerdforge → TED Talks → Bright Sun Films → MKBHD → Bobby Duke Arts

### 5.1 Nova seção: Tema Ponte (PT → EN)

A skill agora tem uma tabela mapeando canais em português pro equivalente em inglês — isso é uma mecânica nova que merece um bloco visual próprio dentro de `/fontes` (ou uma aba separada "Tema Ponte"), não só uma lista solta:

| Canal PT | Equivalente EN |
|---|---|
| Ossos Perdidos | Coffeehouse Crime / r/UnsolvedMysteries |
| Ciência Todo Dia | YouTube/Wikipedia em inglês sobre o mesmo tema |
| Fraguas84 | MKBHD / Optimum Tech |
| Willian Matiola | UX Collective / doc.cc |
| Julia Belinatti | Bobby Duke Arts / Nerdforge |
| Default Gaming BR | Default Gaming (EN) |

Isso importa pro gerador de cronograma: no bloco de sábado (Input Livre / Tema Ponte), o app pode sortear um par PT→EN inteiro, não só uma fonte solta — reforça a técnica certa no dia certo.

## 6. Subpágina `/tecnicas`

Explicação de cada técnica com "como aplicar" — puxado direto do `techniques.md` que já existe na skill. Serve como referência rápida quando o cronograma sortear uma técnica que você esqueceu como funciona.

## 7. Subpágina `/vocabulario` — o diferencial profissional

Foco em termos técnicos de UX e Business em inglês, organizados por categoria:
- **UX/Product**: affordance, edge case, heuristic evaluation, information architecture, usability testing, jobs-to-be-done...
- **Business**: stakeholder alignment, buy-in, roadmap prioritization, trade-off, north star metric, runway...

Cada termo com tradução + frase de exemplo em contexto real de trabalho (reunião, apresentação, escrita de doc). Filtro por categoria. Esse glossário também alimenta o pool de vocabulário do gerador de cronograma.

## 8. Identidade visual (herdada do Cenna/Prensa)

- Fundo escuro, tipografia enxuta, acentos monoespaçados pros valores/parâmetros (igual aos sliders do Cenna: `Tilt X 0°`, `Zoom 1.0×`)
- Botões com estilo direto, sem gradientes chamativos
- Rodapé idêntico: `Criado por @Caio Pousa` linkando pro seu site
- Um bloco de "sobre" contando a motivação, igual ao texto do Cenna ("A ideia surgiu da necessidade de...")
- Vou puxar a skill de frontend-design pra manter consistência quando formos ao código

## 9. Stack técnico sugerido

- **Next.js** (ou Vite + React, o que você já usou no Cenna/Prensa — manter consistência de stack ajuda o Claude Code a reaproveitar padrões)
- Sem backend — tudo client-side. Dados de fontes/técnicas/vocabulário viram **arquivos JSON estáticos**, gerados a partir dos `.md` da skill (schedule.json, sources.json, techniques.json, vocab.json, **bridge-content.json** — os pares PT→EN de tema ponte)
- **localStorage** pra salvar preferências (último tempo selecionado, cronograma atual) e, na v2, histórico de sessões
- Deploy: Vercel (mesmo fluxo do Cenna/Prensa)

## 10. Roadmap sugerido pro Claude Code

1. Scaffold do projeto (Next.js/Vite) + estrutura de rotas
2. Converter os `.md` da skill em JSON estruturado (schedule, sources, techniques, vocab)
3. Componente do gerador de cronograma (lógica de sorteio + UI)
4. Subpáginas estáticas (fontes, técnicas, vocabulário)
5. Identidade visual (dark theme, tipografia, rodapé, tokens do Cenna/Prensa)
6. Deploy no Vercel com o domínio `[nome]-caiolabs.vercel.app`

## 11. Fluxo de atualização de conteúdo (skill → app)

A skill `english-session` continua sendo a **fonte da verdade** — é lá que você edita quando encontra um canal novo, muda a dificuldade de algo, ou ajusta o cronograma. O app só reflete isso. Duas formas de manter sincronizado, em ordem de esforço:

**Opção A — manual, direta (mais simples pro início)**
Você edita o `.md` na skill como já faz, e quando quiser refletir no app, pede pro Claude Code: *"atualizei o content-sources.md da skill, sincroniza com o sources.json do app"*. O Claude Code lê os dois arquivos e aplica o diff. Funciona bem porque as mudanças costumam ser pequenas (1–3 itens novos por vez).

**Opção B — script de conversão (se o ritmo de updates aumentar)**
Um script simples (`scripts/sync-content.js`) que lê os `.md` da skill e regenera os `.json` do app automaticamente, rodado sob demanda. Vale a pena só se você passar a atualizar o conteúdo com frequência — não é necessário pro MVP.

**Recomendação:** comece pela Opção A. É rápido, e como você mesmo vai pedir pro Claude Code fazer a sincronização, não precisa manter lógica de parsing rodando no projeto.

---

## 12. Ideias pra v2 (não bloqueiam o MVP)
- Histórico de sessões + streak (tipo Duolingo, mas discreto)
- Marcar vocabulário como "já sei" pra não repetir
- Exportar cronograma do dia como texto (pra colar no Anki ou notas)
