# Design System: Personal Sales Page

A highly refined dark-themed design system optimized for personal brand positioning, portfolio showcases, and sales conversions.

## 🎨 Design Tokens

### 1. Color Palette (oklch)
- **Background (`--background`):** `oklch(0.9431 0 0)` — Base page surface (light mode default).
- **Foreground (`--foreground`):** `oklch(0.1417 0.0331 274.4047)` — Primary text and headings.
- **Card (`--card`):** `oklch(1.0000 0 0)` — Panel card backgrounds.
- **Primary (`--primary`):** `oklch(0.9431 0 0)` — Core call-to-actions.
- **Secondary (`--secondary`):** `oklch(0.7839 0.0228 239.5203)` — Mid-tone bands and list contrast.
- **Muted (`--muted`):** `oklch(0.8906 0.0102 238.5257)` — Inactive text, borders, and quiet elements.
- **Accent (`--accent`):** `oklch(0.2775 0.0797 266.4735)` — Dynamic accents and highlighting.
- **Destructive (`--destructive`):** `oklch(0.5003 0.1821 29.5127)` — Error states or destructive action.

### 2. Typography
- **Font Sans (`--font-sans`):** `'Satoshi', Inter, system-ui, sans-serif` — Standard body copy and clean interfaces.
- **Font Heading (`--font-heading`):** `'Piers Sans', Inter, system-ui, sans-serif` — High-impact headings.
- **Font Mono (`--font-mono`):** `JetBrains Mono, monospace` — Code snippets and technical metadata.
- **Font Serif (`--font-serif`):** `Georgia, serif` — Editorial touches.

### 3. Shape & Depth
- **Border Radius (`--radius`):** `1rem`
  - `radius-sm`: `calc(1rem - 4px)`
  - `radius-md`: `calc(1rem - 2px)`
  - `radius-lg`: `1rem`
  - `radius-xl`: `calc(1rem + 4px)`
- **Shadow Scale:**
  - `shadow-sm`, `shadow`, `shadow-md`, `shadow-lg`, `shadow-xl`, `shadow-2xl` mapped from standard HSL offsets to simulate high contrast depth.

### 4. Motion & Animation
- **Library:** Framer Motion (`v12.40.0`)
- **Key Patterns:**
  - `FadeUp`: Sequential entry animation queue with configurable delays (`delay` steps from `0.04s` to `0.36s`) and smooth opacity/transform offsets.

---

## 🧩 Componentization Strategy
- **Base Stack:** React 19 + TypeScript + Vite + Tailwind CSS v4 + Radix UI Primitives + class-variance-authority (CVA).
- **Atomic UI Components:**
  - `Button` (5 variants: default, secondary, outline, ghost, link)
  - `Badge` (5 variants: default, secondary, outline, destructive, link)
  - `Avatar` (supports groups, fallback, and counts)
  - `Separator` (structural division)
- **Molecular / Composite Components:**
  - `Accordion` (clean FAQ disclosure)
  - `Card` (flexible layout containers)
  - `Carousel` (infinite tech marquee / Embla gallery wrapper)
  - `Collapsible` (expanding detail drawers)
  - `NavigationMenu` (accessible sub-level triggers)
  - `ScrollArea` (fine-grain boundary viewport navigation)
  - `Sheet` (slide-out side drawer panels)
  - `GradientOverlay` (smooth directional overlays)
  - `FadeUp` (scroll/entrance reveals)

---

## 🖥️ Catalog Page
- **URL:** [https://my-page-gilt-iota.vercel.app/catalog](https://my-page-gilt-iota.vercel.app/catalog)
- **Sections Mapped:**
  1. **Header:** Brand mark, nav links, CTA trigger.
  2. **Hero:** Impact statement, primary conversation actions.
  3. **Authority:** Grid cards detailing studies and experience timeline.
  4. **Portfolio:** Visual grids of active products.
  5. **FAQ:** Objections handled with accordion content disclosures.
