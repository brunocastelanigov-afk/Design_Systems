# Dashboard (XBOARD) — Design System

O Design System do XBOARD foi construído para uma landing page de alta conversão e um dashboard operacional de telemetria de funil. Utiliza **Next.js 15**, **Tailwind CSS 4** (oklch tokens), **shadcn/ui** e **Framer Motion**.

---

## 🎨 Design Tokens

### 1. Paleta de Cores (oklch)
Tokens CSS custom properties usando o espaço de cor oklch, com suporte completo a dark mode:

| Token | Valor (Light) | Descrição |
| :--- | :--- | :--- |
| **Background** | `oklch(0.9892 0.0054 117.92)` | Superfície base warm off-white |
| **Foreground** | `oklch(0.2077 0.0398 265.75)` | Copy principal deep slate-blue |
| **Primary** | `oklch(0.8871 0.2122 128.50)` | CTAs de conversão — verde-amarelo vibrante |
| **Secondary** | `oklch(0.3717 0.0392 257.29)` | Footer e superfícies escuras — navy blue |
| **Muted** | `oklch(0.9683 0.0069 247.90)` | Contraste de seção — blue-grey sutil |
| **Accent** | `oklch(0.9819 0.0181 155.83)` | Badges e ênfase suave — teal-green |
| **Destructive** | `oklch(0.6368 0.2078 25.33)` | Estados de erro — vermelho |

#### Tokens Especializados
- **Sidebar:** 7 tokens dedicados (`--sidebar`, `--sidebar-foreground`, etc.)
- **Charts:** 5 cores pré-definidas (`--chart-1` a `--chart-5`)
- **Input:** `#334a63` (hex direto para bordas de input)

---

### 2. Tipografia
Stack de fontes customizadas com separação clara entre body e display:

- **Sans (Body):** `cayano-Regular, system-ui, sans-serif`
- **Display (Headlines):** `VALKOCAPELARegular, system-ui, sans-serif`
- **Mono (Code):** `JetBrains Mono, monospace`

**Escala:**

| Nível | Classes Tailwind | Uso |
| :--- | :--- | :--- |
| Display | `font-display text-5xl font-bold` | Headlines de hero |
| Section H2 | `font-display text-4xl font-bold` | Títulos de seção |
| Card H3 | `font-display text-2xl font-semibold` | Headings de card |
| Body | `text-base text-muted-foreground` | Conteúdo padrão |
| Caption | `text-sm text-muted-foreground` | Texto de suporte |

> Headlines (`h1`–`h6`) usam `font-family: var(--font-display)` com `letter-spacing: 0` configurado no `@layer base`.

---

### 3. Forma & Profundidade

- **Radius base:** `--radius: 1rem` com escala derivada (`sm` -4px, `md` -2px, `lg` base, `xl` +4px)
- **Sombras:** Sistema custom com 8 níveis (`--shadow-2xs` a `--shadow-2xl`)
- **Dark mode:** Opacidade aumentada (0.4 vs 0.05) e blur maior (25px vs 20px)
- **Tracking:** `--tracking-normal: -0.01em` com escala derivada

---

### 4. Movimento & Animação (Framer Motion)

Baseado no componente `FadeUp`:

- **Entrada:** `translateY(28px) → 0` com `opacity: 0 → 1`
- **Curva:** `[0.22, 1, 0.36, 1]` — desaceleração suave
- **Duração:** `0.7s`
- **Viewport trigger:** 22% de visibilidade
- **Stagger:** `delay: index × 0.05–0.08s`
- **Acessibilidade:** Respeita `prefers-reduced-motion` via `useReducedMotion()`

---

## 🧩 Stack Técnico

| Camada | Tecnologia |
| :--- | :--- |
| Framework | Next.js 15 (React 19, App Router) |
| Styling | Tailwind CSS 4 (`@import "tailwindcss"` + `@theme inline`) |
| Component Base | shadcn/ui (`default` style, cssVariables) |
| Primitives | Radix UI |
| Motion | Framer Motion 12 |
| Icons | lucide-react |
| Utilities | class-variance-authority, clsx, tailwind-merge, date-fns |

---

## 📂 Estrutura do Código Fonte

```
dashboard/
├── components/       # 20 componentes UI (shadcn/ui + custom)
│   ├── accordion.tsx
│   ├── alert.tsx
│   ├── avatar.tsx
│   ├── badge.tsx
│   ├── button.tsx
│   ├── calendar.tsx
│   ├── card.tsx
│   ├── checkbox.tsx
│   ├── date-selector.tsx  # Composição local (Popover + Calendar)
│   ├── fade-up.tsx        # Composição local (Framer Motion)
│   ├── input.tsx
│   ├── label.tsx
│   ├── pagination.tsx
│   ├── popover.tsx
│   ├── progress.tsx
│   ├── select.tsx
│   ├── sheet.tsx
│   ├── table.tsx
│   ├── tooltip.tsx
│   └── utils.ts           # cn() helper
├── catalog/          # Página de catálogo completa (1.669 linhas)
│   └── page.tsx
├── styles/
│   └── globals.css   # Tokens oklch (light + dark) + @theme inline
├── components.json   # Configuração shadcn
└── DESIGN.md         # Este documento
```
