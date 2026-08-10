---
layout: home

hero:
  name: "Design Systems"
  text: "Swipe-File Pessoal"
  tagline: "Uma galeria viva de padrões de design, tokens e componentes de UI para acelerar o desenvolvimento."

features:
  - icon: 🎨
    title: SaaS Agent
    details: Design System moderno e responsivo focado em onboarding de alta conversão e dashboard interativo (Warm Neutral + Brand Blue + Agent Teal).
  - icon: 🚀
    title: Silver Bullet (Elevate)
    details: Blueprint de catálogo de design system construído em Next.js 15, Tailwind CSS 4 e Framer Motion para replicação assistida por IA.
  - icon: 📊
    title: Dashboard (XBOARD)
    details: Design System com tokens oklch, 20 componentes shadcn/ui + Framer Motion, e catálogo visual de 1.669 linhas para aprovação de stakeholders (Next.js 15 + Tailwind CSS 4).
  - icon: 📈
    title: Personal Sales Page
    details: Design System com tokens oklch, 15 componentes shadcn/ui + Framer Motion, e página de catálogo visual completa para conversão pessoal (Vite + React 19 + Tailwind CSS 4).
  - icon: 📁
    title: Swipe-File Estruturado
    details: Padrões de código, tokens, estilos CSS e estruturas de componentes reutilizáveis organizados individualmente por projeto.
---

<style>
.actions-container {
  display: grid;
  grid-template-columns: 1fr;
  gap: 2rem;
  margin: 2rem auto 4rem auto;
  max-width: 900px;
}
@media (min-width: 768px) {
  .actions-container {
    grid-template-columns: 1fr 1fr;
  }
}
.action-col {
  display: flex;
  flex-direction: column;
  gap: 1rem;
  background: var(--vp-c-bg-soft);
  padding: 2rem;
  border-radius: 12px;
  border: 1px solid var(--vp-c-border);
}
.action-col h3 {
  margin: 0 0 1rem 0;
  text-align: center;
  font-size: 1.25rem;
  font-weight: 600;
  color: var(--vp-c-text-1);
}
.custom-btn {
  display: block;
  text-align: center;
  border: 1px solid transparent;
  font-weight: 600;
  border-radius: 20px;
  padding: 0 20px;
  line-height: 38px;
  font-size: 14px;
  text-decoration: none !important;
  transition: all 0.25s;
}
.btn-brand {
  background-color: var(--vp-button-brand-bg);
  color: var(--vp-button-brand-text);
  border-color: var(--vp-button-brand-border);
}
.btn-brand:hover {
  background-color: var(--vp-button-brand-hover-bg);
  border-color: var(--vp-button-brand-hover-border);
}
.btn-alt {
  background-color: var(--vp-button-alt-bg);
  color: var(--vp-button-alt-text);
  border-color: var(--vp-button-alt-border);
}
.btn-alt:hover {
  background-color: var(--vp-button-alt-hover-bg);
  border-color: var(--vp-button-alt-hover-border);
}
</style>

<div class="actions-container">
  <div class="action-col">
    <h3>📚 Documentação (Local)</h3>
    <a class="custom-btn btn-brand" href="/saas-agent/">Explorar SaaS Agent</a>
    <a class="custom-btn btn-alt" href="/silverbullet/">Explorar Silver Bullet</a>
    <a class="custom-btn btn-alt" href="/dashboard/">Explorar Dashboard (XBOARD)</a>
    <a class="custom-btn btn-alt" href="/personal-sales-page/">Explorar Personal Sales Page</a>
  </div>
  <div class="action-col">
    <h3>🌐 Links de Deploy (Produção)</h3>
    <a class="custom-btn btn-alt" href="https://papo-ai.vercel.app/internal/design-system" target="_blank">SaaS Agent (Papo AI)</a>
    <a class="custom-btn btn-alt" href="https://app.fundaris.space/de/design-system" target="_blank">Silver Bullet (Elevate)</a>
    <a class="custom-btn btn-alt" href="https://xdashboard.pages.dev/catalog" target="_blank">Dashboard (XBOARD)</a>
    <a class="custom-btn btn-brand" href="https://bruno-apresentacao.vercel.app/catalog" target="_blank">Personal Sales Page</a>
  </div>
</div>

---

## 📁 Estrutura do Swipe-File

O repositório é organizado de forma modular, permitindo que você navegue diretamente no código-fonte de cada design system ou visualize os tokens e a arquitetura de componentes integrados aqui no portal de documentação.

```
/
├── saas-agent/            # Componentes UI, estilos e tokens do projeto saas-agent
│   ├── components/        # Componentes atômicos/moleculares customizados
│   ├── styles/            # Estilo CSS global do projeto
│   └── tailwind.config.js # Configuração do Tailwind com a escala de cores e tokens
│
├── silverbullet/          # Arquivos originais do Silver Bullet (Next.js + Tailwind 4)
│   ├── src/               # Código fonte e componentes
│   └── tailwind.config.ts # Configurações adicionais de tipografia e layout
│
├── dashboard/             # Design system do XBOARD (Next.js 15 + Tailwind CSS 4)
│   ├── components/        # 20 componentes UI (shadcn/ui + Framer Motion)
│   ├── catalog/           # Página de catálogo visual completa (1.669 linhas)
│   ├── styles/            # Tokens oklch globais (light + dark)
│   └── components.json    # Configuração shadcn
│
├── personal-sales-page/   # Design system da Personal Sales Page (Vite + React 19 + Tailwind CSS 4)
│   ├── components/        # 15 componentes UI (shadcn/ui + Framer Motion)
│   ├── catalog/           # Página de catálogo visual (page.tsx)
│   ├── styles/            # Estilos CSS de catálogo e globais (oklch)
│   └── components.json    # Configuração shadcn
```
