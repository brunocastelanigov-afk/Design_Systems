# Componentes & Estrutura — Silver Bullet

Os componentes do Silver Bullet estão estruturados em camadas no diretório `/silverbullet/src/components/elevate/` para garantir modularidade e reuso simples.

---

## 🏗️ Estrutura de Pastas
O código-fonte segue o padrão abaixo:

*   **`ui/`**: Componentes atômicos primitivos reutilizáveis e sem regras de negócio (Button, Card, Heading, Input, Slider, etc.).
*   **`features/`**: Composições complexas orientadas a domínio (ex: componentes do fluxo de onboarding ou gamificação).
*   **`showcase/`**: Páginas demonstrativas integradas ao painel de visualização do catálogo.

---

## 🎨 Componentes Atômicos Primitivos (`ui/`)

### Layout e Profundidade
*   **`card.tsx` & `content-card.tsx`**: Containers flexíveis utilizando o efeito de vidro fosco (glassmorphism) e bordas sutis.
*   **`grid-section.tsx` & `scroll-view.tsx`**: Abstrações flexíveis para grids e rolagem horizontal/vertical suave.
*   **`background-particles.tsx`**: Partículas de poeira estelar/luz animadas flutuando suavemente em segundo plano.
*   **`section-header.tsx`**: Cabeçalho padrão de seção com título e descrição curta.

### Interação & Ação
*   **`button.tsx` & `action-button.tsx`**: Botões de ação primários, secundários e de ícone com estados táteis (`whileTap={ { scale: 0.95 } }`).
*   **`skip-button.tsx`**: Botão sutil de "Pular" para fluxos de onboarding.
*   **`tab-pills.tsx`**: Abas de navegação horizontal com animação de transição fluida baseada no `layoutId` do Framer Motion.

### Formulários & Entradas
*   **`input.tsx` & `search-bar.tsx`**: Inputs estilizados com suporte a ícones internos, animações de foco e barra de pesquisa dinâmica.
*   **`slider.tsx` & `progress-slider.tsx`**: Controles deslizantes personalizados utilizando Radix UI.

### Indicadores & Feedbacks
*   **`progress-bar-segmented.tsx`**: Barra de progresso segmentada de passos com transição animada.
*   **`circular-progress.tsx`**: Círculo de progresso em SVG animado para indicar conquistas ou metas concluídas.
*   **`step-indicator.tsx`**: Bolinhas indicadoras de passos ativos em carrosséis ou fluxos.
*   **`timeline-item.tsx`**: Itens sequenciais para listas ordenadas cronologicamente ou passos de processo.
*   **`toast.tsx`**: Balão de feedback flutuante temporário com animação física de entrada e saída.
*   **`loading.tsx` & `skeleton.tsx`**: Componentes de carregamento visual e placeholders de conteúdo (skeletons) com pulsação suave.

---

## 👁️ Preview Interativo (Live Catalog)

Abaixo está o catálogo/showcase do Silver Bullet rodando diretamente do servidor de desenvolvimento React (Next.js) embutido no site.
*O servidor do Silver Bullet precisa estar rodando na porta 3001.*

<div style="margin-top: 2rem; border-radius: 8px; overflow: hidden; border: 1px solid var(--vp-c-border);">
  <iframe src="http://localhost:3001" width="100%" height="800px" frameborder="0"></iframe>
</div>
