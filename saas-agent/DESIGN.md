# Design System: Atomic Onboarding & SaaS Dashboard

## 🎨 Design Tokens

### 1. Color Palette (DNA)
*   **Brand Blue (`#2558C8`):** Identidade, botões primários e progressão.
*   **Agent Teal/Accent (`#16A872`):** Indicador de IA ativa, estados de sucesso e finalização.
*   **Warm Neutral (`#F4F3F0`):** Superfícies, fundos de card e tons de suporte.
*   **Semantic Colors:**
    *   **Success:** `#16A34A`
    *   **Warning:** `#D97706`
    *   **Error:** `#DC2626`
    *   **Info:** `#2558C8`

### 2. Typography
*   **Font Family:** Inter (Sans-serif) / Geist (Optional for display).
*   **Hierarchy:**
    *   **Display:** `text-3xl font-bold tracking-tight`
    *   **Body LG:** `text-lg leading-relaxed`
    *   **Body SM:** `text-sm`
    *   **Labels:** `text-[10px] font-bold uppercase tracking-widest`

### 3. Motion & Choreography (The "Alive" Feel)
*   **Transition Curve:** `cubic-bezier(0.16, 1, 0.3, 1)` (Luxurious easing).
*   **Staggered Reveal Logic:**
    *   **Logo/Icon:** Delay 0.3s (Scale 0.8 -> 1.0).
    *   **Headings:** Delay 0.9s (Y: 20 -> 0 + Fade).
    *   **Interaction Items (Cards/Badges):** Stagger children by 0.6s.
    *   **Main CTA:** Delay 3.3s (Fade + Slide up).

---

## 🧩 Componentization Strategy (shadcn/ui + Custom)

Utilizaremos o **shadcn MCP** para instalar e estender componentes validados, garantindo acessibilidade e robustez.

### 1. Atomic Components (Através do MCP)
*   `button`: Estilizado com raios de `8px` e variantes de marca.
*   `card`: Base para o "Focused Layout".
*   `progress`: Adaptado para a versão segmentada.
*   `switch`: Para configurações do agente.
*   `input`: Com ícones e estados de foco `brand-500`.

### 2. Molecular Components (Customizado)
*   **StepContainer:** Container centralizado `max-w-md` com `min-h-screen`.
*   **ProgressBarSegmented:** Divisões discretas com transição suave.
*   **SocialProofBadge:** Badges animados para confiança imediata.
*   **MetricCard (Bento):** Blocos de dados com indicadores de tendência.

---

## 🖥️ Responsividade Desktop

*   **Focused Card Approach:** O onboarding permanece em um card centralizado (`max-w-md`).
*   **Ambient Background:**
    *   Uso de `BackgroundParticles` (partículas sutis flutuando).
    *   `AmbientGlows` (manchas de luz azul/verde) nas extremidades para preencher o espaço.
*   **Interatividade:** Efeitos de hover suaves e tooltips persistentes no App Rail.

---

## 🛠️ Implementation Plan

1.  **Setup:** Inicializar shadcn/ui no projeto base (se necessário).
2.  **Tokens:** Configurar `tailwind.config.js` com as paletas auditadas.
3.  **Onboarding:** Construir o `StepContainer` mestre com as curvas de animação.
4.  **Documentation:** Gerar o `styleguide.html` visual integrando estes tokens.

— Atlas, investigando a verdade 🔎
