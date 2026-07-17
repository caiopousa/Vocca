# Design System — Caio Pousa UI

> Padrão visual compartilhado entre **Cenna**, **Prensa** e **Vocca**.
> Base: grade de **8px**. Todos os valores de espaçamento, tipografia e raios
> seguem essa proporção para garantir consistência visual entre projetos.

---

## Tipografia

> Escala alinhada com o Figma type scale.
> Tamanhos válidos: **12 · 14 · 16 · 20 · 24 · 32 · 40**.
> ⚠️ Nunca usar valores fora dessa sequência — sem 10, 11, 13, 15, 18px etc.

| Token       | Valor | Proporção 8px | Line-height | Figma ref           | Uso na interface                                |
|-------------|-------|---------------|-------------|---------------------|-------------------------------------------------|
| `--fs-2xs`  | 12px  | 1.5 × 8       | 20px        | Caption XXS (12/20) | Micro: títulos de seção uppercase, hints, tags  |
| `--fs-xs`   | 14px  | 1.75 × 8      | 20px        | Body SM (14/20)     | Labels, valores de controle, corpo de parágrafo |
| `--fs-sm`   | 16px  | 2 × 8         | 24px        | Body MD (16/24)     | Logo, ícones de ação, botões ghost              |
| `--fs-base` | 20px  | 2.5 × 8       | 32px        | Body LG (20/32)     | Mensagens de destaque, drop overlay             |
| `--fs-lg`   | 24px  | 3 × 8         | 24px        | Heading MD (24/24)  | Ícones grandes, display icons                   |
| `--fs-xl`   | 32px  | 4 × 8         | 32px        | Heading LG (32/32)  | Headings grandes                                |
| `--fs-2xl`  | 40px  | 5 × 8         | 40px        | Heading XL (40/40)  | Display / hero                                  |

**Fontes:**
- Interface: `Geist` (400, 500, 600, 700)
- Monospace / código: `Geist Mono` (400, 500)
- Assinatura / crédito: `Gochi Hand` (400) — exclusivo para links de autoria

**Uso típico por contexto:**

```
Título de seção (UPPERCASE)  → --fs-2xs (12px) + weight 600 + letter-spacing 0.08em
Label de controle / toggle   → --fs-2xs (12px) + weight 500
Corpo / parágrafos modais    → --fs-xs  (14px) + line-height 20px
Botão de ação principal      → --fs-xs  (14px) + weight 600
Logo / nome do produto       → --fs-sm  (16px) + weight 600
Ícone em botão ghost/icon    → --fs-sm  (16px)
Mensagem de drop / overlay   → --fs-base (20px)
Ícone grande (dropzone)      → --fs-lg  (24px)
```

---

## Espaçamento

| Token    | Valor | Proporção 8px | Uso                               |
|----------|-------|---------------|-----------------------------------|
| `--sp-1` | 4px   | 0.5 × 8       | Micro gap, ícone ↔ texto          |
| `--sp-2` | 8px   | 1 × 8         | Gap padrão entre elementos        |
| `--sp-3` | 12px  | 1.5 × 8       | Gap médio, interno de cards       |
| `--sp-4` | 16px  | 2 × 8         | Padding padrão de seção           |
| `--sp-5` | 20px  | 2.5 × 8       | Padding médio                     |
| `--sp-6` | 24px  | 3 × 8         | Padding generoso                  |
| `--sp-8` | 32px  | 4 × 8         | Espaço entre blocos maiores       |

---

## Border-radius

| Token           | Valor  | Proporção 8px | Uso                                     |
|-----------------|--------|---------------|-----------------------------------------|
| `--radius-xs`   | 4px    | 0.5 × 8       | Badges, tags inline, swatches de cor    |
| `--radius-sm`   | 8px    | 1 × 8         | Inputs, botões, controles de formulário |
| `--radius`      | 12px   | 1.5 × 8       | Cards, painéis, selects                 |
| `--radius-lg`   | 16px   | 2 × 8         | Dropzones, containers internos          |
| `--radius-xl`   | 20px   | 2.5 × 8       | Modais, elementos em destaque           |
| `--radius-full` | 9999px | —             | Pílulas, switches, avatares             |

---

## Cores (tema escuro)

```css
--bg:          #0e0e0e   /* fundo principal                      */
--bg-2:        #141414   /* sidebar, painéis                     */
--bg-3:        #1a1a1a   /* inputs, dropzones                    */
--bg-4:        #212121   /* botões secundários, hover de header  */
--bg-5:        #2a2a2a   /* slider track, borders mais visíveis  */

--border:      #2e2e2e   /* borda padrão                         */
--border-soft: #242424   /* borda sutil entre seções             */

--text:        #ededed   /* texto principal                      */
--text-dim:    #a1a1a1   /* texto secundário, labels             */
--text-muted:  #525252   /* texto inativo, placeholders          */

--accent:      #D6A1D6   /* lavanda — cor de destaque            */
--accent-soft: rgba(214,161,214, 0.20)
--accent-dim:  rgba(214,161,214, 0.10)

--danger:      #f87171   /* erros, ações destrutivas             */

--level-easy:   #86D99A  /* nível de dificuldade — iniciante     */
--level-medium: #E8A552  /* nível de dificuldade — médio         */
--level-hard:   #C56BC2  /* nível de dificuldade — avançado      */
```

> `--level-*` é específico do Vocca (indicador de dificuldade das fontes de
> conteúdo em `/fontes`) — não faz parte do set original compartilhado com
> Cenna/Prensa.

---

## Componentes Core

> Esses valores devem ser replicados diretamente no Prensa. Todos os tokens
> de tamanho, cor e espaçamento já estão definidos nas seções anteriores.

---

### Button — Primary

Ação principal da tela (exportar, confirmar, salvar).

| Propriedade    | Valor                          |
|----------------|-------------------------------|
| Height         | 40px  (5×8)                   |
| Width          | 100% do container             |
| Padding        | 0 (height define o espaço)    |
| Background     | `--accent`                    |
| Text color     | `#1a0a1a` (contraste alto)    |
| Font-size      | `--fs-xs` (14px)              |
| Font-weight    | 600                           |
| Border         | none                          |
| Border-radius  | `--radius` (12px)             |

**Estados:**
- Hover: `opacity: 0.88`
- Active: `transform: scale(0.98)`
- Disabled: `opacity: 0.45`, `cursor: not-allowed`

---

### Button — Secondary

Ação alternativa (substituir imagem, cancelar).

| Propriedade    | Valor                     |
|----------------|--------------------------|
| Height         | 32px  (4×8)              |
| Width          | 100% do container        |
| Background     | `--bg-4`                 |
| Text color     | `--text-dim`             |
| Font-size      | `--fs-xs` (14px)         |
| Font-weight    | 500                      |
| Border         | 1px solid `--border`     |
| Border-radius  | `--radius` (12px)        |

**Estados:**
- Hover: bg `--bg-5`, color `--text`, border `--text-muted`

---

### Button — Ghost

Ações de interface (header, ações contextuais sem peso visual).

| Propriedade    | Valor                    |
|----------------|--------------------------|
| Height         | auto                     |
| Padding        | 4px 6px                  |
| Background     | none (transparente)      |
| Text color     | `--text-muted`           |
| Font-size      | `--fs-sm` (16px — ícone) |
| Border         | none                     |
| Border-radius  | `--radius-sm` (8px)      |

**Estados:**
- Hover: color `--text-dim`, bg `--bg-4`

---

### Button — Icon

Botão quadrado com ícone isolado (copiar, ações de exportação).

| Propriedade    | Valor                     |
|----------------|--------------------------|
| Size           | 40 × 40px  (5×8)         |
| Background     | `--bg-4`                 |
| Icon color     | `--text-muted`           |
| Font-size      | `--fs-sm` (16px — ícone) |
| Border         | 1px solid `--border`     |
| Border-radius  | `--radius-sm` (8px)      |

**Estados:**
- Hover: color `--text`, bg `--bg-5`, border `--text-muted`
- Disabled: `opacity: 0.5`
- Success: color `--accent`, border `--accent`, bg `--accent-dim`
- Error: color `#e05a5a`, border `rgba(224,90,90,0.5)`, bg `rgba(224,90,90,0.08)`
- Loading: ícone com `animation: spin 0.7s linear infinite`

---

### Toggle — Switch

Controle on/off para funcionalidades (gradiente, sombra, efeitos).

**Estrutura HTML obrigatória:**
```html
<label class="switch">
  <input type="checkbox" id="meu-toggle">
  <span class="switch-track">
    <span class="switch-thumb"></span>
  </span>
</label>
```

| Elemento       | Propriedade      | Valor                        |
|----------------|------------------|------------------------------|
| **Track**      | Size             | 32 × 16px  (4×8 · 2×8)      |
|                | Border-radius    | `--radius-full` (9999px)     |
|                | Background off   | `--bg-5`                     |
|                | Border off       | 1px solid `--border`         |
|                | Background on    | `--accent`                   |
|                | Border on        | 1px solid `--accent`         |
| **Thumb**      | Size             | 12 × 12px  (1.5×8)          |
|                | Border-radius    | 50%                          |
|                | Color off        | `--text-dim`                 |
|                | Color on         | `#1a0a1a`                    |
|                | Position off     | `left: 2px`                  |
|                | Position on      | `left: calc(100% - 14px)`    |

**Label do toggle:**
- Font-size: `--fs-xs` (14px)
- Font-weight: 500
- Color: `--text-dim`

**Estados:**
- Hover (track): border `--text-muted`
- Focus (keyboard): outline 2px solid `--accent`, offset 2px

---

### Select — Dropdown

Seletor de opções (modo blur, resolução, formato, proporção).

| Propriedade        | Valor                                          |
|--------------------|------------------------------------------------|
| Min-height         | 32px  (4×8)                                    |
| Padding            | 8px 30px 8px 12px (direita reservada pro ícone)|
| Background         | `--bg-3`                                       |
| Text color         | `--text`                                       |
| Font-size          | `--fs-xs` (14px)                               |
| Border             | 1px solid `--border`                           |
| Border-radius      | `--radius-sm` (8px)                            |
| Ícone de seta      | SVG custom, 12px, `right: 10px`, color `#525252`|

**Estados:**
- Hover: border `--text-muted`, bg `--bg-4`
- Focus: border `--accent`, `box-shadow: 0 0 0 2px --accent-soft`

---

### Dropzone

Área de upload por drag & drop.

| Propriedade    | Valor                          |
|----------------|-------------------------------|
| Padding        | 22px 12px                     |
| Background     | `--bg-3`                      |
| Border         | 1.5px dashed `--border`       |
| Border-radius  | `--radius-lg` (16px)          |
| Text align     | center                        |

**Conteúdo interno:**

| Elemento       | Font-size         | Color          | Observação              |
|----------------|-------------------|----------------|-------------------------|
| Ícone          | `--fs-lg` (24px)  | `--text-muted` | Phosphor icon           |
| Texto principal| `--fs-xs` (14px)  | `--text-dim`   | `line-height: 1.6`      |
| Hint de formato| `--fs-2xs` (12px) | `--text-muted` | `letter-spacing: 0.03em`|

**Estados:**
- Hover / dragover: border `--accent` (solid), bg `--accent-dim`
- Has image: border `--accent` (solid), bg `--accent-dim`, padding 12px

---

### Number Input (spinner compacto)

Input numérico com botões ▲▼ integrados. Acompanha sliders de controle.

| Propriedade    | Valor                   |
|----------------|------------------------|
| Width          | 54px                   |
| Height         | `--input-h` (32px)     |
| Background     | `--bg-3`               |
| Border         | 1px solid `--border`   |
| Border-radius  | `--radius-sm` (8px)    |
| Font-size      | `--fs-2xs` (12px)      |
| Spinner width  | 16px                   |
| Text align     | center                 |

**Estados:**
- Hover: border `--text-muted`
- Focus dentro: border `--accent`, `box-shadow: 0 0 0 2px --accent-soft`

---

### Header / Logo

```
[logo-icon-wrap 24×24px  (3×8), --radius-sm, bg #1a1a1a, border #2a2a2a]
  └── SVG fill="currentColor", color: --accent

[logo-text, flex column, gap 3px]
  ├── .logo-name    → --fs-sm (16px), font-weight 600, color #f0ede6
  └── .logo-tagline → --fs-2xs (12px), color #555

[ações à direita, gap 6px]
  └── btn-ghost (ⓘ info)
```

### Modal

| Propriedade       | Valor                               |
|-------------------|-------------------------------------|
| Overlay bg        | `rgba(0,0,0,0.7)` + blur(4px)      |
| Box background    | `#111`                              |
| Box border        | 1px solid `#2a2a2a`                 |
| Box border-radius | `--radius-xl` (20px)               |
| Box padding       | 24px                                |
| Max-width         | 360px                               |
| Header mb         | 16px                                |
| Footer border-top | 1px solid `#1f1f1f`, pt 14px       |
| Parágrafo         | `--fs-xs` (14px), color `#888`, lh 1.65 |
| Tagline           | `Geist Mono`, `--fs-2xs`, uppercase, ls 0.1em |
| Link de crédito   | `Gochi Hand`, `--fs-sm` (16px), color `--accent` |

---

## CSS — snippet de variáveis (copiar para o `:root`)

```css
:root {
  /* Tipografia — escala 8px (Figma: Caption → Body → Heading) */
  --fs-2xs:  12px;   /* Caption XXS */
  --fs-xs:   14px;   /* Body SM     */
  --fs-sm:   16px;   /* Body MD     */
  --fs-base: 20px;   /* Body LG     */
  --fs-lg:   24px;   /* Heading MD  */
  --fs-xl:   32px;   /* Heading LG  */
  --fs-2xl:  40px;   /* Heading XL  */

  /* Espaçamento */
  --sp-1:  4px;
  --sp-2:  8px;
  --sp-3:  12px;
  --sp-4:  16px;
  --sp-5:  20px;
  --sp-6:  24px;
  --sp-8:  32px;

  /* Border-radius */
  --radius-xs:   4px;
  --radius-sm:   8px;
  --radius:      12px;
  --radius-lg:   16px;
  --radius-xl:   20px;
  --radius-full: 9999px;
}
```
