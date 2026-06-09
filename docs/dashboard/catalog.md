# Catálogo Visual — Dashboard (XBOARD)

O catálogo (`dashboard/catalog/page.tsx`) é a **fonte de verdade visual** do projeto XBOARD. Uma página de 1.669 linhas que consolida todos os tokens, componentes e composições para aprovação de stakeholders antes da implementação das páginas funcionais.

---

## 🎯 Propósito

O catálogo NÃO é uma página funcional do dashboard. É um **documento de aprovação visual** que:

1. Expõe os tokens CSS do projeto em contexto real
2. Demonstra os componentes shadcn importados com estados representativos
3. Traduz o wireframe Paper em mock-ups de hierarquia
4. Registra o inventário de componentes necessários para as 5 páginas do dashboard

---

## 📑 Seções do Catálogo

O catálogo está organizado nas seguintes seções:

| Seção | Eyebrow | Conteúdo |
| :--- | :--- | :--- |
| **Hero** | — | Badge "Catálogo oficial", headline, CTAs de aprovação |
| **Tokens** | `Tokens` | Swatches de paleta (6 cores), escala tipográfica, shape & depth |
| **Mapeamento LP** | `Mapeamento` | 7 seções do wireframe Paper mapeadas para componentes locais |
| **Primitivos shadcn (LP)** | `shadcn` | 5 cards de inventário atômico (Button, Card, Badge, Avatar, Accordion) |
| **Atoms** | `Atoms` | Botões, badges e avatares com variantes em contexto |
| **Molecules** | `Molecules` | Testimonials (2 cards), FAQ Accordion |
| **Sections** | `Sections` | Preview de Hero, Founder, Product blocks |
| **Dashboard System** | `Dashboard` | Mapeamento das 5 páginas + wireframe review |
| **Inventory** | `Inventory` | 15 componentes mapeados com status (Ready, Imported, Cataloged) |
| **Primitivos shadcn (APP)** | `shadcn app` | Registry importado + controles de filtro compostos |
| **Logo Icons** | `Logo icons` | SVGs preto/branco com preview contextual |
| **Assets** | `Assets` | 4 imagens de dashboard com path e uso |
| **Compositions** | `Compositions` | Sidebar, Funnel, Leads Table, Lead Detail, Health Config |

---

## 🗂️ Inventário de Componentes do Dashboard

Mapeamento completo extraído do catálogo para referência rápida:

| Componente | Source | Status |
| :--- | :--- | :--- |
| Logo | `public/images/logos` | Mapped |
| Icon logo | `iconBlack.svg + iconWhite.svg` | Ready |
| Input box | `@shadcn/input` | Imported |
| Button | `@shadcn/button` | Ready |
| Side-bar | Catalog composition | Cataloged |
| Side-bar icons | `lucide-react` | Cataloged |
| Select box | `@shadcn/select` | Imported |
| Progress bar | `@shadcn/progress` | Imported |
| Badges | `@shadcn/badge` | Ready |
| Alert cards | `@shadcn/alert` | Imported |
| Check box | `@shadcn/checkbox` | Imported |
| Check box com input | `@shadcn/checkbox + @shadcn/input` | Cataloged |
| Select box com datas | `@shadcn/popover + @shadcn/calendar` | Imported |
| Pagination | `@shadcn/pagination` | Imported |
| Copy button | `@shadcn/button + lucide Copy` | Cataloged |

---

## 📄 Mapeamento das Páginas do Dashboard

| Página | Componentes | Foco de Aprovação |
| :--- | :--- | :--- |
| **01 Login** | Logo, icon logo, Input, Label, Button, image asset | Premium first impression e clear access form |
| **02 Funnel Overview** | Sidebar, Select, Progress, Badge, Alert, image card | Fast diagnosis de conversion bottlenecks |
| **03 Leads Table** | Table, Checkbox, Input, Select, Date selector, Badge, Pagination | Operational scanning sem visual noise |
| **04 Lead Detail** | Sidebar, Button icon, Badge, image asset, timeline pattern | Lead investigation com clear event chronology |
| **05 Health Config** | Select, Button, Input, Table rows, image asset | Benchmark editing feels controlled e audit-friendly |

---

## 📁 Arquivo Fonte

O código completo do catálogo está disponível em:
```
dashboard/catalog/page.tsx
```

---

## 👁️ Preview Interativo (Live Catalog)

Abaixo está o catálogo rodando diretamente do servidor de desenvolvimento React (Next.js) embutido no site.
*O servidor do XBOARD precisa estar rodando na porta 3000.*

<div style="margin-top: 2rem; border-radius: 8px; overflow: hidden; border: 1px solid var(--vp-c-border);">
  <iframe src="http://localhost:3000/catalog" width="100%" height="800px" frameborder="0"></iframe>
</div>
