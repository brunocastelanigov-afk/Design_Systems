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

features:
  - icon: 🎨
    title: SaaS Agent
    details: Design System moderno e responsivo focado em onboarding de alta conversão e dashboard interativo (Warm Neutral + Brand Blue + Agent Teal).
  - icon: 🚀
    title: Silver Bullet (Elevate)
    details: Blueprint de catálogo de design system construído em Next.js 15, Tailwind CSS 4 e Framer Motion para replicação assistida por IA.
  - icon: 📁
    title: Swipe-File Estruturado
    details: Padrões de código, tokens, estilos CSS e estruturas de componentes reutilizáveis organizados individualmente por projeto.
---

## Estrutura do Swipe-File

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
```
