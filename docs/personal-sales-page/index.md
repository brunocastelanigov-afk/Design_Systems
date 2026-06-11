# Personal Sales Page Design System

O design system da **Personal Sales Page** foi criado para unificar a identidade visual do portfólio profissional de Bruno Castelani. Baseado em Tailwind CSS v4, Radix UI e Framer Motion, ele implementa uma estética moderna baseada em cores OKLCH e tipografia expressiva.

---

## 🎨 Design Tokens

### 1. Paleta de Cores (OKLCH)

| Token | Variável CSS | Cor | Uso Recomendado |
|---|---|---|---|
| **Background** | `--background` | `oklch(0.9431 0 0)` | Fundo principal da página |
| **Foreground** | `--foreground` | `oklch(0.1417 0.0331 274.4047)` | Textos principais e títulos |
| **Card** | `--card` | `oklch(1.0000 0 0)` | Fundos de cards e painéis |
| **Primary** | `--primary` | `oklch(0.9431 0 0)` | Ações primárias e CTAs principais |
| **Secondary** | `--secondary` | `oklch(0.7839 0.0228 239.5203)` | Contrastes secundários e backgrounds densos |
| **Muted** | `--muted` | `oklch(0.8906 0.0102 238.5257)` | Subtítulos e bordas discretas |
| **Accent** | `--accent` | `oklch(0.2775 0.0797 266.4735)` | Realces, etiquetas e badges |

### 2. Tipografia

- **Font Sans:** `'Satoshi', Inter, system-ui, sans-serif`
- **Font Heading:** `'Piers Sans', Inter, system-ui, sans-serif`
- **Font Mono:** `JetBrains Mono, monospace`
- **Font Serif:** `Georgia, serif`

### 3. Arredondamentos & Sombra

- **Bordas:** Base de `1rem` (`--radius`), com variações calculadas:
  - `radius-sm` (12px)
  - `radius-md` (14px)
  - `radius-lg` (16px)
  - `radius-xl` (20px)
- **Sombras:** Escala de profundidade com opacidades customizadas:
  - `shadow-2xs`, `shadow-xs`, `shadow-sm`, `shadow`, `shadow-md`, `shadow-lg`, `shadow-xl`, `shadow-2xl`

---

## 🛠️ Stack Tecnológica

| Tecnologia | Descrição |
|---|---|
| **Vite + React 19** | Bundler e Framework base do app |
| **Tailwind CSS v4** | Nova engine CSS integrada via `@tailwindcss/vite` |
| **Radix UI** | Primitivas headless acessíveis |
| **Framer Motion v12** | Gerenciador de animações físicas e transições |

---

## 📂 Estrutura de Arquivos Importada

```
Design_Systems/personal-sales-page/
├── DESIGN.md
├── components.json
├── catalog/
│   └── page.tsx
├── styles/
│   ├── globals.css
│   └── catalog.css
└── components/
    ├── accordion.tsx
    ├── aspect-ratio.tsx
    ├── avatar.tsx
    ├── badge.tsx
    ├── button-group.tsx
    ├── button.tsx
    ├── card.tsx
    ├── carousel.tsx
    ├── collapsible.tsx
    ├── fade-up.tsx
    ├── gradient-overlay.tsx
    ├── navigation-menu.tsx
    ├── scroll-area.tsx
    ├── separator.tsx
    └── sheet.tsx
```
