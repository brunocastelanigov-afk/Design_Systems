---
layout: home

hero:
  name: "Design Systems"
  text: "Swipe-File Pessoal"
  tagline: "Uma galeria viva de padrões de design, tokens e componentes de UI para acelerar o desenvolvimento."
  actions:
    - theme: brand
      text: Explorar SaaS Agent
      link: /saas-agent/
    - theme: alt
      text: Explorar Silver Bullet
      link: /silverbullet/
    - theme: alt
      text: Explorar Dashboard (XBOARD)
      link: /dashboard/
    - theme: alt
      text: Explorar Personal Sales Page
      link: /personal-sales-page/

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

## 🌐 Links de Produção (Deploys)

Acesse os catálogos visuais em ambiente de produção:

- **SaaS Agent (Papo AI):** [https://papo-ai.vercel.app/internal/design-system](https://papo-ai.vercel.app/internal/design-system)
- **Silver Bullet (Elevate):** [https://app.fundaris.space/de/design-system](https://app.fundaris.space/de/design-system)
- **Dashboard (XBOARD):** [https://xdashboard.pages.dev/catalog](https://xdashboard.pages.dev/catalog)
- **Personal Sales Page:** [https://my-page-gilt-iota.vercel.app/catalog](https://my-page-gilt-iota.vercel.app/catalog)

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
