# Design System: XBOARD Dashboard & Landing Page
#
# Design system documentation for the XBOARD project.
# Covers design tokens (oklch), typography, shadow system, motion presets,
# and the componentization strategy using shadcn/ui + Radix UI + Framer Motion.

## 🎨 Design Tokens

### 1. Color Palette (oklch)
Tokens definidos em `styles/globals.css` usando o espaço de cor **oklch** (Tailwind CSS 4).

*   **Background:** `oklch(0.9892 0.0054 117.92)` — Warm off-white LP base surface.
*   **Foreground:** `oklch(0.2077 0.0398 265.75)` — Deep slate-blue primary copy.
*   **Primary:** `oklch(0.8871 0.2122 128.50)` — Vivid green-yellow for hero CTA and conversion actions.
*   **Secondary:** `oklch(0.3717 0.0392 257.29)` — Dark navy-blue for footer and secondary surfaces.
*   **Muted:** `oklch(0.9683 0.0069 247.90)` — Subtle blue-grey for section contrast and cards.
*   **Accent:** `oklch(0.9819 0.0181 155.83)` — Soft teal-green for badges and soft emphasis.
*   **Destructive:** `oklch(0.6368 0.2078 25.33)` — Bright red for error states.

#### Dark Mode
O projeto suporta dark mode completo com tokens re-mapeados:
*   **Primary (dark):** `oklch(0.7239 0.1527 164.71)` — Teal primary.
*   **Background (dark):** `oklch(0.2210 0.0394 258.28)` — Deep navy.
*   **Accent (dark):** Maps to teal primary for badge visibility.

#### Sidebar Tokens
Sistema dedicado de tokens para sidebar do dashboard:
*   `--sidebar`, `--sidebar-foreground`, `--sidebar-primary`, `--sidebar-accent`, `--sidebar-border`, `--sidebar-ring`

#### Chart Tokens
5 cores de chart pre-definidas para gráficos de funil e métricas:
*   `--chart-1` a `--chart-5`

---

### 2. Typography
Custom font stack com fontes proprietárias:

*   **Sans (Body):** `cayano-Regular, system-ui, sans-serif`
*   **Display (Headlines):** `VALKOCAPELARegular, system-ui, sans-serif`
*   **Mono (Code):** `JetBrains Mono, monospace`

**Hierarchy:**
*   **Display:** `font-display text-5xl font-bold` (Hero headlines)
*   **Section H2:** `font-display text-4xl font-bold` (Section titles)
*   **Card H3:** `font-display text-2xl font-semibold` (Card headings)
*   **Body:** `text-base text-muted-foreground` (Regular content)
*   **Caption:** `text-sm text-muted-foreground` (Supporting text)

Headlines (`h1`–`h6`) usam `font-family: var(--font-display)` com `letter-spacing: 0` via `@layer base`.

---

### 3. Shape & Depth

*   **Base Radius:** `--radius: 1rem`
*   **Scale:** `sm` (-4px), `md` (-2px), `lg` (base), `xl` (+4px)
*   **Shadow System:** Custom shadow scale com `--shadow-2xs` a `--shadow-2xl`, usando parâmetros configuráveis (`--shadow-x`, `--shadow-y`, `--shadow-blur`, `--shadow-spread`, `--shadow-opacity`).
*   **Dark mode shadows:** Increased opacity (0.4 vs 0.05) e blur (25px vs 20px) para profundidade em fundos escuros.

---

### 4. Motion & Animation (Framer Motion)

O componente `FadeUp` define o sistema de animação base:

*   **Entry Animation:** `y: 28 → 0` com `opacity: 0 → 1`
*   **Easing Curve:** `[0.22, 1, 0.36, 1]` (smooth deceleration with slight overshoot)
*   **Duration:** `0.7s`
*   **Viewport Trigger:** `amount: 0.22` (22% visibility)
*   **Stagger Pattern:** `delay: index * 0.05–0.08s` por elemento
*   **Reduced Motion:** Respeita `prefers-reduced-motion` via `useReducedMotion()`

---

## 🧩 Componentization Strategy (shadcn/ui + Radix UI + Framer Motion)

### Stack
*   **Framework:** Next.js 15 (React 19, App Router, RSC)
*   **Styling:** Tailwind CSS 4 (`@import "tailwindcss"` + `@theme inline`)
*   **Component Base:** shadcn/ui (`default` style, cssVariables)
*   **Primitives:** Radix UI (Accordion, Avatar, Checkbox, Dialog, Label, Popover, Progress, Select, Slot, Tooltip)
*   **Motion:** Framer Motion 12
*   **Icons:** lucide-react
*   **Utilities:** class-variance-authority, clsx, tailwind-merge, date-fns

### Atomic Components (via shadcn/ui)
Disponíveis em `dashboard/components/`:
*   `button`: cva-based com 6 variants (default, destructive, outline, secondary, ghost, link) e 5 sizes (default, sm, lg, xl, icon).
*   `card`: 4 sub-exports (Card, CardHeader, CardContent, CardDescription, CardTitle).
*   `badge`: 5 variants (default, secondary, destructive, outline, accent).
*   `input`, `label`, `checkbox`, `progress`, `select`, `alert`, `table`, `pagination`, `tooltip`, `popover`, `calendar`, `accordion`, `sheet`.

### Molecular Components (Custom)
*   **`fade-up.tsx`:** Viewport-triggered entrance animation (Framer Motion).
*   **`date-selector.tsx`:** Composição Popover + Calendar para date range filter.
*   **`utils.ts`:** `cn()` helper (clsx + tailwind-merge).

---

## 🖥️ Catalog Page

A página de catálogo (`catalog/page.tsx`) serve como **fonte de verdade visual** para aprovação de stakeholders. Contém:

1. **Token Swatches** — Paleta visual com todos os tokens de cor.
2. **Typography Scale** — Hierarquia tipográfica com amostras reais.
3. **LP Section Mapping** — Wireframe interpretado em componentes.
4. **Component Inventory** — Primitivos shadcn em uso.
5. **Atoms** — Botões, badges, avatares com variantes.
6. **Molecules** — Testimonials, FAQ accordion.
7. **Section Previews** — Hero, Founder, Product blocks.
8. **Dashboard Compositions** — Sidebar, Funnel, Leads Table, Lead Detail, Health Config.
9. **Logo Icons** — SVGs preto/branco do APP.
10. **Image Assets** — Mapeamento dos assets de dashboard.
