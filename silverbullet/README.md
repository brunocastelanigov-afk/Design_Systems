# Silver Bullet — Design System Catalog

A standalone, AI-First design system reference built with **Next.js 15**, **Tailwind CSS 4**, and **Framer Motion**. This repository serves as a living blueprint that AI agents can clone, customize, and deploy as a new design system for any project.

---

## Quick Start

```bash
git clone https://github.com/silverbulletrep/Design_Systems.git
cd Design_Systems
npm install
npm run dev
# → http://localhost:3000
```

---

## 🤖 AI-First Extraction Guide

> **This section is designed to be read by an AI agent (Claude, GPT, Gemini, etc.).**
> Copy this entire README into your AI's context, then follow the steps below to generate a new design system for your project.

### Prompt Template

```
You are a Design System Engineer. I want you to create a new design system
for my project "[PROJECT_NAME]" based on the Silver Bullet Design Catalog
repository at https://github.com/silverbulletrep/Design_Systems/.

Clone the repo and customize it following the "What to Change" and
"What to Keep" sections in the README.

Here is my brand brief:
- Brand Name: [BRAND_NAME]
- Primary Color: [HEX]
- Secondary Color: [HEX]
- Accent Color: [HEX]
- Typography: [FONT_DISPLAY] for headings, [FONT_BODY] for body text
- Logo: [PATH_OR_URL]
- Tone: [e.g. "premium dark", "clean minimal", "vibrant playful"]
```

---

## 🎨 What to CHANGE (Customization Layer)

These are the **brand-specific tokens** that must be replaced for every new project. They are intentionally centralized to make swapping trivial.

### 1. Colors — `src/app/globals.css`

This is the **single source of truth** for all colors. Every component references these CSS variables — change them here and the entire system updates.

```css
@theme {
  /* ⬇️ REPLACE THESE for your brand */
  --color-primary: #d4af37;        /* → Your primary brand color */
  --color-secondary: #f4d03f;      /* → Your secondary color */
  --color-accent: #ffd700;         /* → Your accent/highlight color */
  --color-background: #0A0B0F;     /* → App background (dark mode) */
  --color-surface: #15161C;        /* → Card/panel surfaces */
  --color-surface-elevated: #1F2128; /* → Elevated surfaces (modals) */

  /* Glows & Shadows — match to your primary */
  --shadow-glow-primary: 0 0 20px rgba(YOUR_R, YOUR_G, YOUR_B, 0.15);
}
```

> **AI Instruction**: Replace all `#d4af37` (gold) references with the client's primary color. Update the `rgba()` glow values to match.

### 2. Typography — `src/app/layout.tsx` + `tailwind.config.ts`

The system uses two font roles:
- **Display** (`font-display`): Used for headings, hero text, buttons. Default: **Outfit**
- **Body** (`font-body`): Used for paragraphs, labels, captions. Default: **Inter**

```typescript
// src/app/layout.tsx — Change the Google Font imports
const outfit = Outfit({ subsets: ["latin"], variable: "--font-outfit" })
const inter = Inter({ subsets: ["latin"], variable: "--font-inter" })
```

```typescript
// tailwind.config.ts — Update the font family mapping
fontFamily: {
  display: ["var(--font-outfit)", "sans-serif"],  // → Your display font
  body: ["var(--font-inter)", "sans-serif"],       // → Your body font
},
```

> **AI Instruction**: Replace `Outfit` and `Inter` with the client's brand fonts. Keep the CSS variable naming convention (`--font-*`).

### 3. Brand Assets

| Asset | Location | Instructions |
|---|---|---|
| App Logo | `src/components/elevate/ui/app-logo.tsx` | Replace the SVG/icon with your brand logo |
| Favicon | `src/app/favicon.ico` | Replace with your project's favicon |
| OG Image | `public/og-image.png` (create if needed) | For social sharing previews |
| Catalog Title | `src/app/page.tsx` (header section) | Change "Silver Bullet Catalog" to your project name |

### 4. Content & Copy

Each showcase file contains a local `dict` object with all UI strings. These are **not** connected to any i18n system — they are plain JavaScript objects.

```typescript
// Example from welcome-step.tsx
const dict = {
  welcome: {
    button: "Let's Start",           // → Translate or rebrand
    title: "Welcome, {name}",       // → Change greeting
    proof: {
      users: "Active Seekers",      // → Your user metric label
      positive: "Success Rate",     // → Your conversion label
    }
  }
}
```

**Files with `dict` objects to customize:**
- `src/components/elevate/features/onboarding/welcome-step.tsx`
- `src/components/elevate/features/onboarding/methodology-step.tsx`
- `src/components/elevate/features/onboarding/goal-step.tsx`
- `src/components/elevate/features/onboarding/commitment-step.tsx`
- `src/components/elevate/showcase/*.tsx` (all showcase files)

### 5. Images (next.config.ts)

If you use external image hosts, add them to the allowed list:

```typescript
// next.config.ts
images: {
  remotePatterns: [
    { protocol: 'https', hostname: 'your-cdn.com' },
  ],
},
```

---

## 🏗️ What to KEEP (Structural Layer)

These elements represent **proven UX patterns and architecture**. They should be preserved and reused across projects.

### 1. Component Architecture

```
src/components/elevate/
├── ui/              ← Atomic primitives (Button, Card, Heading, Input...)
├── features/        ← Domain-specific compositions (Player, Onboarding, Gamification)
└── showcase/        ← Catalog demo pages (one per feature area)
```

> **Rule**: Never modify `ui/` components' API signatures. Only change their visual tokens (colors, fonts, radii) via CSS variables.

### 2. Animation System (Framer Motion)

All motion presets follow a consistent physics model:
- **Entry**: `ease: [0.22, 1, 0.36, 1]` (smooth overshoot)
- **Stagger**: `delay: 0.15 * index` (sequential reveals)
- **Drag**: `dragElastic: 0.2` (contained stretch)
- **Tap**: `scale: 0.95` (press feedback)

These create a **premium, tactile feel**. Do not replace with linear or basic ease-in-out.

### 3. Glassmorphism & Depth System

```css
/* Glass tiers — keep these opacity levels */
--color-glass: rgba(255, 255, 255, 0.03);        /* Subtle surfaces */
--color-glass-hover: rgba(255, 255, 255, 0.06);   /* Interactive hover */
--color-glass-strong: rgba(255, 255, 255, 0.1);   /* Elevated emphasis */
```

Combined with `backdrop-blur-md` and `border border-white/10`, this creates the signature depth effect.

### 4. Layout Patterns

- **Tab Navigation**: `TabPills` component with animated `layoutId` indicators
- **Section Headers**: Consistent `SectionHeader` with title + description
- **Card Grid**: Responsive `grid-cols-1 md:grid-cols-2 lg:grid-cols-3` pattern
- **Mobile Shell**: `max-w-md mx-auto` for phone-preview components (onboarding)

### 5. Dark-Mode-First Design

The entire system is built for dark backgrounds. If you need light mode:
1. Invert `--color-background` to a light value
2. Change `--color-text-primary` to a dark value
3. Adjust glass opacities from `white/X` to `black/X`

### 6. Showcase Structure

Each showcase follows this pattern and should be preserved:

```tsx
export function FeatureShowcase() {
  return (
    <div className="space-y-16 py-8 pb-32">
      {/* 1. Hero section with title + description */}
      <section>...</section>

      {/* 2. Interactive demo (the actual components) */}
      <section>...</section>

      {/* 3. Architecture explanation (design rationale) */}
      <section className="rounded-2xl border border-white/5 bg-white/5 p-8">
        ...
      </section>
    </div>
  )
}
```

---

## 🚀 Scaling to Multiple Design Systems

This repository is built to host multiple co-existing design systems. You don't need to delete Elevate to add Queiroz; you can have both and switch between them.

### 1. Structure for Co-existence
Create a separate directory for each system's feature set and specific UI:
```
src/components/
├── elevate/      # Elevate System
└── queiroz/      # Queiroz System
```

### 2. Multi-Theme Scoping (`globals.css`)
To prevent token collision, wrap brand tokens in class-based selectors:

```css
:root {
  /* Default Theme (Elevate) */
  --color-primary: #d4af37;
}

.theme-queiroz {
  /* Secondary Theme (Queiroz) */
  --color-primary: #2DA7DB;
}
```

### 3. Adding to the Catalog Switcher (`page.tsx`)
Register the new system in the landing page's state:

```typescript
const systems = [
  { id: "elevate", label: "Elevate DS", class: "" },
  { id: "queiroz", label: "Queiroz CRM", class: "theme-queiroz" }
]
```

---

## 📁 File Reference

| File | Purpose | Customizable? |
|---|---|---|
| `globals.css` | Color tokens, glass tiers, shadows | ✅ Yes — brand colors |
| `tailwind.config.ts` | Font families, spacing scale, animations | ✅ Yes — typography |
| `layout.tsx` | Google Font imports, metadata | ✅ Yes — fonts & SEO |
| `page.tsx` | Main catalog dashboard & tabs | ✅ Yes — project name |
| `next.config.ts` | Image domains | ✅ Yes — your CDN |
| `ui/*.tsx` | Atomic components | ⚠️ Tokens only |
| `features/*.tsx` | Feature compositions | ⚠️ Content & tokens |
| `showcase/*.tsx` | Demo pages | ✅ Yes — content |

---

## 🛠️ Tech Stack

| Technology | Version | Purpose |
|---|---|---|
| Next.js | 15+ (App Router) | Framework |
| Tailwind CSS | 4.x | Utility-first styling |
| Framer Motion | 11+ | Animations & gestures |
| Lucide React | Latest | Icon system |
| Radix UI | Latest | Accessible primitives (Slider) |

---

## 📋 Step-by-Step: Create a New Design System

1. **Fork or clone** this repository
2. **Replace brand tokens** in `globals.css` (colors, glows)
3. **Swap fonts** in `layout.tsx` and `tailwind.config.ts`
4. **Update logo** in `app-logo.tsx`
5. **Edit `dict` objects** in each showcase/step for your copy
6. **Run `npm run dev`** and verify all tabs render correctly
7. **Deploy** to Vercel/Netlify

---

*Silver Bullet Design Systems — Built for AI-driven replication.*
