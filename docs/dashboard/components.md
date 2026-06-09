# Componentes — Dashboard (XBOARD)

Abaixo estão listados os componentes reutilizáveis disponíveis na pasta `/dashboard/components/`. Eles compõem a biblioteca de UI do dashboard operacional e da landing page do XBOARD.

---

## 🧩 Primitivos Atômicos (shadcn/ui)

Componentes importados via shadcn CLI/MCP, estilizados com tokens oklch do projeto:

### Ações & Navegação
*   **`button.tsx`**: Botão cva-based com 6 variantes (`default`, `destructive`, `outline`, `secondary`, `ghost`, `link`) e 5 tamanhos (`default`, `sm`, `lg`, `xl`, `icon`). Suporta composição via `asChild` (Radix Slot).
*   **`pagination.tsx`**: Navegação de tabela com `PaginationContent`, `PaginationItem`, `PaginationLink`, `PaginationPrevious`, `PaginationNext`.

### Exibição de Dados
*   **`card.tsx`**: Container flexível com sub-exports: `Card`, `CardHeader`, `CardContent`, `CardDescription`, `CardTitle`. Usa `--card` e `--card-foreground` para temas.
*   **`badge.tsx`**: Labels de status com 5 variantes: `default`, `secondary`, `destructive`, `outline`, `accent`. Usado para seções, eventos de funil (IC, VENDA), e proof labels.
*   **`avatar.tsx`**: Exibição de foto de perfil com `AvatarImage` e `AvatarFallback`. Usado em social proof e testimonials.
*   **`table.tsx`**: Tabela estruturada com `Table`, `TableHeader`, `TableBody`, `TableRow`, `TableHead`, `TableCell`. Responsiva para Leads Table e Health Config.
*   **`alert.tsx`**: Cards de feedback com `Alert`, `AlertTitle`, `AlertDescription`. Usado para métricas abaixo da meta e avisos de sistema.
*   **`progress.tsx`**: Barra de progresso linear. Usado para visualização de passagem de etapas do funil.

### Formulários & Inputs
*   **`input.tsx`**: Campo de texto padrão integrado ao Tailwind com tokens de cor.
*   **`label.tsx`**: Label acessível baseado em Radix UI Label.
*   **`checkbox.tsx`**: Toggle de seleção baseado em Radix UI Checkbox. Usado em filtros condicionais e seleção de tabela.
*   **`select.tsx`**: Combobox acessível com `Select`, `SelectTrigger`, `SelectValue`, `SelectContent`, `SelectItem`, `SelectGroup`, `SelectLabel`, `SelectSeparator`. Baseado em Radix UI Select.

### Disclosure & Overlay
*   **`accordion.tsx`**: Disclosure controlado com `AccordionItem`, `AccordionTrigger`, `AccordionContent`. Tipo `single` collapsible para FAQ.
*   **`popover.tsx`**: Overlay posicionado com `Popover`, `PopoverTrigger`, `PopoverContent`. Baseado em Radix UI Popover.
*   **`tooltip.tsx`**: Tooltip acessível com `Tooltip`, `TooltipTrigger`, `TooltipContent`, `TooltipProvider`. Usado na sidebar do dashboard.
*   **`sheet.tsx`**: Painel lateral deslizante (Dialog-based) com variantes de posição (`top`, `bottom`, `left`, `right`). Usado para navegação mobile.
*   **`calendar.tsx`**: Calendário completo baseado em `react-day-picker` com suporte a seleção de range e locale pt-BR.

---

## 🔧 Componentes de Composição (Custom)

Componentes construídos sobre os primitivos para necessidades específicas do projeto:

*   **`fade-up.tsx`**: Animação de entrada viewport-triggered usando Framer Motion. Props: `delay`, `offset` (distância Y), `amount` (threshold de viewport). Respeita `prefers-reduced-motion`.
*   **`date-selector.tsx`**: Composição de `Popover` + `Calendar` para seleção de período com date range. Exibe data formatada via `date-fns` (locale pt-BR).
*   **`utils.ts`**: Utilitário `cn()` — wrapper de `clsx` + `tailwind-merge` para composição condicional de classes.

---

## 📊 Composições de Catálogo (catalog/page.tsx)

O catálogo demonstra as seguintes composições avançadas, construídas inline para aprovação visual:

*   **`CatalogSection`**: Container de seção com eyebrow badge, título, descrição e conteúdo.
*   **`Swatch`**: Card de preview de cor com token, nome e uso.
*   **`MappingRow`**: Linha de mapeamento wireframe → componente local.
*   **`TestimonialPreview`**: Card de depoimento com citação, avatar e role.
*   **`AssetPreviewCard`**: Preview de imagem com path, source e badge.
*   **`LogoIconPreviewCard`**: Preview de logo SVG com fundo contextual.
*   **`DashboardSidebarPreview`**: Sidebar mockup com ícones e tooltips.
*   **`FunnelPreview`**: Visualização de etapas do funil com Progress bars e Alert.
*   **`LeadsTablePreview`**: Tabela de leads com filtros, badges e paginação.
*   **`LeadDetailPreview`**: Painel de lead com identity, badges e timeline de eventos.
*   **`HealthConfigPreview`**: Configuração de benchmarks com selects e inputs editáveis.
*   **`ConditionalFilterPreview`**: Filtros checkbox + input condicionais.
