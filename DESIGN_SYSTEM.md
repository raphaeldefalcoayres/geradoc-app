# Geradocs — Design System Reference

Documento de referência completo do design system usado nas landing pages. Use como guia para replicar a identidade visual no app.

---

## Visão Geral

**Estilo:** SaaS moderno, limpo e profissional
**Tema:** Light (sem dark mode)
**Framework LP:** Astro
**Framework sugerido para app:** React/Next.js com Tailwind CSS

**Características principais:**

- Superfícies brancas com acentos em cinza claro
- Container externo escuro (`#1f2125`) criando moldura visual
- Minimalismo com bastante espaço em branco
- Azul profissional como cor de acento (`#2563eb`)
- Glassmorphism no header (backdrop-filter blur)
- Sistema de elevação por sombras em camadas
- Micro-interações: hover states, floating animations

---

## 1. Paleta de Cores

### Tokens principais

```css
/* Backgrounds */
--color-outer-bg: #1f2125 /* Background externo escuro */ --color-shell: #f3f4f6
  /* Container principal */ --color-white: #ffffff /* Texto */
  --color-text-primary: #0f172a /* Texto principal */
  --color-text-secondary: #475569 /* Texto secundário */
  --color-text-muted: #64748b /* Texto discreto */ --color-text-inverse: #ffffff
  /* Texto em fundos escuros */ /* Bordas */ --color-border: #e2e8f0
  /* Borda padrão */ --color-border-light: #f1f5f9 /* Borda suave */
  /* Acento */ --color-accent: #2563eb /* Azul primário */
  --color-accent-light: #eff6ff /* Azul claro (bg de badge) */
  /* Botão primário */ --color-btn-primary-from: #0f172a
  --color-btn-primary-to: #000000 /* Superfícies */ --color-surface: #ffffff
  /* Card */ --color-surface-2: #f8fafc /* Background sutil */
  --color-surface-3: #f1f5f9 /* Background secundário */;
```

### Cores adicionais em uso

| Uso                        | Valor     |
| -------------------------- | --------- |
| Blue hover                 | `#1d4ed8` |
| Footer background          | `#1e293b` |
| Gradient accent            | `#334155` |
| Linha de assinatura        | `#94a3b8` |
| Divisores                  | `#cbd5e1` |
| Badge sucesso / checkmarks | `#22c55e` |
| Badge PDF                  | `#ef4444` |

### Cores dos Niche Cards

| Segmento      | Background | Borda     |
| ------------- | ---------- | --------- |
| Freelancers   | `#eff6ff`  | `#bfdbfe` |
| Advogados     | `#fefce8`  | `#fde68a` |
| Imobiliárias  | `#f0fdf4`  | `#bbf7d0` |
| RH & Empresas | `#fdf4ff`  | `#e9d5ff` |

---

## 2. Tipografia

### Fontes

```
Display / Headlines: 'Bricolage Grotesque', sans-serif
Body / UI:           'Montserrat', sans-serif
Code:                'Menlo', 'Monaco', monospace
```

> Import no Google Fonts: `Bricolage Grotesque` (weights 700, 800) + `Montserrat` (weights 400, 500, 600, 700)

### Escala de tamanhos

```css
--text-xs: 0.75rem /* 12px */ --text-sm: 0.875rem /* 14px */ --text-base: 1rem
  /* 16px */ --text-lg: 1.125rem /* 18px */ --text-xl: 1.25rem /* 20px */
  --text-2xl: 1.5rem /* 24px */ --text-3xl: 1.875rem /* 30px */
  --text-4xl: 2.25rem /* 36px */ --text-5xl: 3rem /* 48px */ --text-6xl: 3.75rem
  /* 60px */ --text-7xl: 4.5rem /* 72px */;
```

### Pesos usados

| Peso | Uso                         |
| ---- | --------------------------- |
| 400  | Body text normal            |
| 500  | Labels, nav links           |
| 600  | Botões, énfase no body, nav |
| 700  | Títulos de card             |
| 800  | Headlines de seção, stats   |

### Line-heights

| Contexto              | Valor       |
| --------------------- | ----------- |
| Headings              | `1.15`      |
| Body / prose          | `1.6 – 1.8` |
| Subtítulos de seção   | `1.6`       |
| Descrições de feature | `1.65`      |
| FAQ                   | `1.7`       |

### Letter-spacing em headings

```css
/* Headline hero */      letter-spacing: -0.04em
/* Section titles */     letter-spacing: -0.03em
/* Card titles */        letter-spacing: -0.02em
/* Badge text */         letter-spacing: 0.04em (uppercase)
```

### Padrão hero/headline

```css
font-size: clamp(2.4rem, 5vw, 4rem);
font-weight: 800;
font-family: "Bricolage Grotesque", sans-serif;
letter-spacing: -0.04em;
line-height: 1.15;
```

### Padrão section title

```css
font-size: clamp(var(--text-3xl), 4vw, var(--text-5xl));
font-weight: 800;
font-family: "Bricolage Grotesque", sans-serif;
letter-spacing: -0.03em;
```

---

## 3. Espaçamento

```css
--space-1: 4px --space-2: 8px --space-3: 12px --space-4: 16px --space-5: 20px
  --space-6: 24px --space-8: 32px --space-10: 40px --space-12: 48px
  --space-16: 64px --space-20: 80px --space-24: 96px /* Responsivos */
  --section-py: clamp(48px, 8vw, 96px) /* Padding vertical de seção */
  --container-px: clamp(24px, 5vw, 64px) /* Padding horizontal do container */;
```

---

## 4. Border Radius

```css
--radius-shell: 36px /* Container principal */ --radius-card: 24px /* Cards */
  --radius-card-sm: 16px /* Cards menores, code blocks */ --radius-btn: 16px
  /* Botões */ --radius-pill: 999px /* Badges, pills */ --radius-sm: 8px
  /* Ícones, itens de nav */
  /* Outros: 12px (icon containers), 6px (elementos pequenos), 4px (dividers) */;
```

---

## 5. Sombras / Elevação

```css
--shadow-shell: 0 32px 80px rgba(0, 0, 0, 0.28) /* Elevação máxima */
  --shadow-card: 0 10px 30px rgba(0, 0, 0, 0.08) /* Card normal */
  --shadow-card-hover: 0 20px 50px rgba(0, 0, 0, 0.14) /* Card hover */
  --shadow-btn: 0 4px 14px rgba(0, 0, 0, 0.2) /* Botão normal */
  --shadow-btn-hover: 0 8px 24px rgba(0, 0, 0, 0.28) /* Botão hover */
  /* Extras */ 0 1px 4px rgba(0, 0, 0, 0.06) /* Sombra mínima */ 0 4px 12px
  rgba(0, 0, 0, 0.1) /* Hover suave */ 0 8px 32px rgba(0, 0, 0, 0.3)
  /* CTA button glow */ 0 16px 48px rgba(0, 0, 0, 0.16) /* Sombra profunda */;
```

---

## 6. Transições e Animações

### Tokens de tempo

```css
--transition-fast: 150ms ease --transition-base: 220ms ease
  --transition-slow: 350ms ease;
```

### Animações CSS

```css
/* Fade up — elementos entrando na tela */
@keyframes fadeUp {
  from {
    opacity: 0;
    transform: translateY(20px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}
.animate-fade-up {
  animation: fadeUp 0.6s ease forwards;
}

/* Fade in simples */
@keyframes fadeIn {
  from {
    opacity: 0;
  }
  to {
    opacity: 1;
  }
}
.animate-fade-in {
  animation: fadeIn 0.5s ease forwards;
}

/* Classes de delay */
.delay-1 {
  animation-delay: 0.1s;
}
.delay-2 {
  animation-delay: 0.2s;
}
.delay-3 {
  animation-delay: 0.3s;
}
.delay-4 {
  animation-delay: 0.4s;
}
```

### Floating animations (Hero)

```css
@keyframes floatA {
  0%,
  100% {
    transform: translateY(0);
  }
  50% {
    transform: translateY(-6px);
  }
}
@keyframes floatB {
  0%,
  100% {
    transform: translateY(0);
  }
  50% {
    transform: translateY(-8px);
  }
}
/* floatA: 4s ease-in-out infinite / floatB: 5s ease-in-out infinite */
```

### Interações padrão

| Elemento           | Hover                       | Active        |
| ------------------ | --------------------------- | ------------- |
| Botão              | `translateY(-1px)` + shadow | `scale(0.98)` |
| Card link          | `translateY(-4px)` + shadow | —             |
| Feature card       | `translateY(-3px)`          | —             |
| Niche card         | `translateY(-4px)` + shadow | —             |
| Ícone de accordion | `rotate(180deg)`            | —             |

> Respeitam `prefers-reduced-motion`.

---

## 7. Gradientes

```css
/* Botão primário */
background: linear-gradient(180deg, #0f172a 0%, #000000 100%);

/* Linha decorativa (Paper divider) */
background: linear-gradient(90deg, #0f172a 0%, #334155 100%);

/* Conector "How it Works" */
background: linear-gradient(
  90deg,
  transparent,
  #e2e8f0 10%,
  #e2e8f0 90%,
  transparent
);

/* Glow de seção CTA */
background: radial-gradient(
  ellipse at 30% 50%,
  rgba(37, 99, 235, 0.08) 0%,
  transparent 60%
);
```

---

## 8. Layout e Grid

### Container

```css
max-width: 1280px;
margin: 0 auto;
padding: 0 clamp(24px, 5vw, 64px);
```

### Grids principais

| Seção        | Desktop   | Tablet (900px) | Mobile (520px)   |
| ------------ | --------- | -------------- | ---------------- |
| Hero         | 2 colunas | 1 coluna       | 1 coluna         |
| Features     | 3 colunas | 2 colunas      | 1 coluna         |
| How It Works | 4 colunas | 2 colunas      | 1 coluna         |
| Niches       | 2 colunas | 2 colunas      | 1 coluna (640px) |
| Stats        | 4 colunas | 2 colunas      | 2 colunas        |
| Footer nav   | 3 colunas | 2 colunas      | 1 coluna (480px) |

### Breakpoints

```css
@media (max-width: 1024px) /* Large tablets */ @media (max-width: 900px) /* Tablets */ @media (max-width: 768px) /* Small tablets */ @media (max-width: 640px) /* Mobile */ @media (max-width: 520px) /* Small mobile */ @media (max-width: 480px); /* Extra small */
```

---

## 9. Componentes

### Button

**Variantes:**

| Variant     | Style                                                                    |
| ----------- | ------------------------------------------------------------------------ |
| `primary`   | Gradient escuro (`#0f172a → #000000`), texto branco, sombra, hover eleva |
| `secondary` | Fundo branco, texto escuro, borda cinza clara, sombra sutil              |
| `ghost`     | Transparente, sem padding lateral, texto muda no hover                   |

**Tamanhos:**

| Size | Padding     | Font                |
| ---- | ----------- | ------------------- |
| `sm` | `10px 18px` | text-sm             |
| `md` | `14px 24px` | text-base (default) |
| `lg` | `17px 32px` | text-lg             |

**Estrutura CSS:**

```css
border-radius: var(--radius-btn); /* 16px */
font-weight: 600;
font-family: "Montserrat", sans-serif;
transition:
  transform 220ms ease,
  box-shadow 220ms ease,
  opacity 150ms ease;

/* Primary */
background: linear-gradient(180deg, #0f172a 0%, #000000 100%);
color: #ffffff;
box-shadow: var(--shadow-btn);

/* Hover */
transform: translateY(-1px);
box-shadow: var(--shadow-btn-hover);
opacity: 0.92;

/* Active */
transform: scale(0.98) translateY(0);
```

---

### Badge

```css
display: inline-flex;
font-size: var(--text-xs);
font-weight: 600;
text-transform: uppercase;
letter-spacing: 0.04em;
padding: 5px 12px;
border-radius: var(--radius-pill); /* 999px */
```

| Variant   | Background | Texto     | Borda     |
| --------- | ---------- | --------- | --------- |
| `default` | `#f1f5f9`  | `#64748b` | `#e2e8f0` |
| `accent`  | `#eff6ff`  | `#2563eb` | `#bfdbfe` |
| `dark`    | `#0f172a`  | `#ffffff` | —         |

---

### Card

```css
background: #ffffff;
border: 1px solid var(--color-border);
border-radius: var(--radius-card); /* 24px */
box-shadow: var(--shadow-card);
```

| Padding variant | Valor                    |
| --------------- | ------------------------ |
| `sm`            | `20px`                   |
| `md`            | `32px`                   |
| `lg`            | `clamp(24px, 3vw, 40px)` |

**Card com link (hover):**

```css
transition:
  transform 220ms ease,
  box-shadow 220ms ease;
/* Hover: */
transform: translateY(-4px);
box-shadow: var(--shadow-card-hover);
```

---

### Feature Card

```css
/* Default */
background: #ffffff;
border: 1px solid var(--color-border);
border-radius: 24px;
padding: var(--space-8); /* 32px */

/* Icon container */
width: 44px;
height: 44px;
border-radius: 12px;
background: var(--color-surface-3);

/* Title */
font-size: var(--text-lg);
font-weight: 700;
letter-spacing: -0.02em;

/* Description */
font-size: var(--text-sm);
color: var(--color-text-secondary);
line-height: 1.65;
```

**Variante highlight (fundo escuro):**

```css
background: #0f172a;
color: #ffffff;
/* Icon background: rgba(255, 255, 255, 0.12) */
/* Hover: translateY(-3px) */
```

---

### Section Header

```css
/* Badge */
display: inline-flex;
font-size: var(--text-xs);
font-weight: 600;
text-transform: uppercase;
letter-spacing: 0.04em;
padding: 5px 12px;
border-radius: 999px;
background: var(--color-surface-3);
color: var(--color-text-muted);
border: 1px solid var(--color-border);

/* Title */
font-size: clamp(var(--text-3xl), 4vw, var(--text-5xl));
font-weight: 800;
font-family: "Bricolage Grotesque", sans-serif;
letter-spacing: -0.03em;
color: var(--color-text-primary);

/* Subtitle */
font-size: clamp(var(--text-base), 2vw, var(--text-xl));
color: var(--color-text-secondary);
line-height: 1.6;
max-width: 56ch;
```

---

### Stats Block

```css
/* Value */
font-size: clamp(var(--text-2xl), 3vw, var(--text-4xl));
font-weight: 800;
font-family: "Bricolage Grotesque", sans-serif;
color: var(--color-text-primary);
text-align: center;

/* Label */
font-size: var(--text-sm);
font-weight: 500;
color: var(--color-text-muted);
text-align: center;
```

---

### FAQ / Accordion

```css
/* Trigger */
width: 100%;
display: flex;
justify-content: space-between;
align-items: center;
background: none;
border: none;
cursor: pointer;
font-size: var(--text-base);
font-weight: 600;
color: var(--color-text-primary);

/* Ícone: rotate(180deg) quando aria-expanded="true" */
/* Separadores: 1px solid var(--color-border) entre itens */
/* Answer: font-size text-sm, secondary color, line-height 1.7 */
```

---

### Header / Nav

```css
position: fixed;
top: 0;
backdrop-filter: blur(14px);
-webkit-backdrop-filter: blur(14px);
transition: all var(--transition-base);

/* Floating state (topo da página) */
top: 16px;
border-radius: 16px;
box-shadow: var(--shadow-card);
border: 1px solid var(--color-border);
background: rgba(255, 255, 255, 0.9);

/* Docked state (após scroll) */
top: 0;
border-radius: 0;
border-bottom: 1px solid var(--color-border);
background: rgba(255, 255, 255, 0.95);
```

---

### CTA Section

```css
background: #0f172a;
border-radius: 24px;
padding: clamp(40px, 6vw, 72px);
/* Overlay: radial-gradient(ellipse at 30% 50%, rgba(37, 99, 235, 0.08) 0%, transparent 60%) */
/* Layout: 2 colunas → 1 coluna (768px) */
```

---

## 10. Ícones

- **Tipo:** SVG inline, stroke-based (Heroicons style)
- **Stroke-width:** `1.5`
- **Stroke-linecap:** `round`
- **Stroke-linejoin:** `round`
- **Tamanho:** `22–24px`
- **Cor:** `currentColor` (herda do contexto)
- Em fundos escuros, herdam cor branca automaticamente via `color: inherit`

---

## 11. Render e Qualidade Visual

```css
html {
  scroll-behavior: smooth;
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
  text-rendering: optimizeLegibility;
}

h1,
h2,
h3 {
  text-wrap: balance;
}
```

---

## 12. Prose / Blog

```css
max-width: 72ch;
line-height: 1.8;

/* Links */
color: #2563eb;
text-decoration: underline;
text-underline-offset: 3px;

/* Blockquote */
border-left: 4px solid var(--color-border);
font-style: italic;
color: var(--color-text-muted);

/* Code block */
background: #1e293b;
color: #f8fafc;
border-radius: 12px;
font-family: "Menlo", "Monaco", monospace;
```

---

## 13. Acessibilidade

- `aria-label` em botões e links
- `aria-expanded` em accordions
- `aria-current` em nav ativa
- `aria-hidden` em elementos decorativos
- `.sr-only` para screen readers
- HTML semântico: `<nav>`, `<section>`, `<article>`, `<dl>`/`<dt>`/`<dd>`

---

## 14. Configuração Tailwind (se usar no app)

```js
// tailwind.config.js sugerido
module.exports = {
  theme: {
    extend: {
      colors: {
        outer: "#1f2125",
        shell: "#f3f4f6",
        accent: "#2563eb",
        primary: "#0f172a",
        surface: {
          DEFAULT: "#ffffff",
          2: "#f8fafc",
          3: "#f1f5f9",
        },
      },
      fontFamily: {
        display: ["Bricolage Grotesque", "sans-serif"],
        body: ["Montserrat", "sans-serif"],
        mono: ["Menlo", "Monaco", "monospace"],
      },
      borderRadius: {
        shell: "36px",
        card: "24px",
        "card-sm": "16px",
        btn: "16px",
        pill: "999px",
      },
      boxShadow: {
        shell: "0 32px 80px rgba(0,0,0,0.28)",
        card: "0 10px 30px rgba(0,0,0,0.08)",
        "card-hover": "0 20px 50px rgba(0,0,0,0.14)",
        btn: "0 4px 14px rgba(0,0,0,0.20)",
        "btn-hover": "0 8px 24px rgba(0,0,0,0.28)",
      },
      transitionDuration: {
        fast: "150ms",
        base: "220ms",
        slow: "350ms",
      },
    },
  },
};
```

---

## 15. Estrutura de Arquivos LP (referência)

```
site/src/
├── styles/
│   ├── tokens.css      ← todos os CSS vars
│   └── global.css      ← resets, base styles, animations
├── components/
│   ├── ui/
│   │   ├── Button.astro
│   │   ├── Card.astro
│   │   ├── Badge.astro
│   │   └── SectionHeader.astro
│   ├── sections/
│   │   ├── Hero.astro
│   │   ├── Features.astro
│   │   ├── HowItWorks.astro
│   │   ├── Niches.astro
│   │   ├── Stats.astro
│   │   ├── FAQ.astro
│   │   └── CTA.astro
│   └── layout/
│       ├── Header.astro
│       └── Footer.astro
```

---

_Gerado em 2026-03-12 a partir da análise completa das landing pages do projeto `geradoc-lp`._
