# SaaS Agent — Design System

Este Design System foi construído especificamente para fluxos de onboarding de alta conversão ("Atomic Onboarding") e dashboards operacionais robustos para sistemas baseados em inteligência artificial.

---

## 🎨 Design Tokens

### 1. Paleta de Cores (DNA)
As cores são divididas entre a identidade de marca e estados do agente inteligente:

| Token | Valor Hex | Descrição |
| :--- | :--- | :--- |
| **Brand Blue** | `#2558C8` | Identidade primária, botões de ação e progresso. |
| **Agent Teal/Accent** | `#16A872` | Indicadores de IA ativa, status de sucesso do agente. |
| **Warm Neutral** | `#F4F3F0` | Superfícies, planos de fundo de cartões e suporte. |

#### Cores Semânticas
- **Success:** `#16A34A` (Verde de sucesso financeiro/conversão)
- **Warning:** `#D97706` (Avisos de atenção/bloqueios parciais)
- **Error:** `#DC2626` (Falhas críticas e erros)
- **Info:** `#2558C8` (Informações e dicas gerais)

---

### 2. Tipografia
O design system utiliza uma hierarquia limpa e focada em legibilidade:

- **Fonte Principal (Sans-serif):** Inter
- **Hierarquia:**
  - **Display:** `text-3xl font-bold tracking-tight` (Títulos de formulários/onboarding)
  - **Body LG:** `text-lg leading-relaxed` (Descrições e textos explicativos)
  - **Body SM:** `text-sm` (Conteúdo padrão e texto de suporte)
  - **Labels:** `text-[10px] font-bold uppercase tracking-widest` (Status e tags de metadados)

---

### 3. Movimento & Animações (Motion)
Transições que dão uma sensação de interface "viva" e reativa à interação do usuário:

*   **Curva de Transição (Luxurious Easing):** `cubic-bezier(0.16, 1, 0.3, 1)`
*   **Revelação Escalonada (Staggered Reveal):**
    *   **Logo/Ícone:** Delay de `0.3s` (Escala `0.8` -> `1.0`).
    *   **Títulos:** Delay de `0.9s` (Eixo Y: `20` -> `0` + Fade).
    *   **Itens Interativos (Cards/Badges):** Escalonado por `0.6s` por elemento filho.
    *   **CTA Principal:** Delay de `3.3s` (Fade + Deslocamento vertical).

---

## 🧩 Estrutura de Componentes

Os componentes são divididos em camadas atômicas (através do shadcn/ui) e moleculares (customizadas para o fluxo do agente):

### Componentes Atômicos (shadcn/ui)
Disponíveis em `saas-agent/components/`:
*   `button`: Estilizado com raios de `8px` (`rounded-lg`) e variantes da marca.
*   `card`: Estrutura padrão para containers focados.
*   `progress`: Barra de progresso do onboarding adaptada.
*   `switch`: Para ativar/desativar estados do agente.
*   `input` & `secure-input`: Campos de entrada limpos com ícones de status e foco na cor `brand-500`.

### Componentes Moleculares (Customizados)
*   **StepContainer:** Container com largura máxima de `max-w-md` centralizado na tela.
*   **ProgressBarSegmented:** Indicadores visuais discretos de passos.
*   **SocialProofBadge:** Badges com micro-animações de validação social.
*   **MetricCard (Bento):** Blocos de dados de dashboard com indicadores de tendência integrados.
