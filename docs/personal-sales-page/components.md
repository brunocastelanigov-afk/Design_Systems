# Componentes UI - Personal Sales Page

Estes são os componentes reutilizáveis importados diretamente do diretório `components/ui/` do projeto **personal-sales-page**.

---

## 🧩 Primitivas Atômicas

### Button
Componente padrão de interação baseado em `class-variance-authority`.
- **Origem:** shadcn/ui customizado.
- **Variantes:** `default`, `secondary`, `outline`, `ghost`, `link`.
- **Props:** Estende as propriedades de um botão HTML nativo + controle de estado `asChild`.

### Badge
Etiquetas informativas compactas.
- **Origem:** shadcn/ui customizado.
- **Variantes:** `default`, `secondary`, `outline`, `destructive`, `link`.

### Avatar
Elementos visuais para exibição de perfil e provas sociais.
- **Componentes:** `Avatar`, `AvatarImage`, `AvatarFallback`, `AvatarGroup`, `AvatarGroupCount`.

### Separator
Divisor linear de seções ou elementos em fluxos verticais ou horizontais.

---

## ⚙️ Componentes Moleculares & Estruturais

### Accordion
Menus de colapso progressivo baseados em `@radix-ui/react-accordion`.
- **Uso:** Utilizado na seção de FAQs e respostas rápidas.

### Card
Containers de agrupamento lógico.
- **Sub-componentes:** `Card`, `CardHeader`, `CardTitle`, `CardDescription`, `CardContent`, `CardFooter`.

### Carousel
Carrossel baseado em `embla-carousel-react`.
- **Uso:** Marquee infinito de tecnologias e sliders de projetos.

### Collapsible
Containers expansíveis sob demanda baseados em `@radix-ui/react-collapsible`.

### NavigationMenu
Menu de navegação responsivo baseado em `@radix-ui/react-navigation-menu`.

### ScrollArea
Barras de rolagem customizadas e acessíveis baseadas em `@radix-ui/react-scroll-area`.

### Sheet
Gavetas laterais (off-canvas panels) baseadas em `@radix-ui/react-dialog`.
- **Uso:** Menu de navegação em dispositivos móveis.

---

## 🌟 Efeitos Visuais & Movimento

### GradientOverlay
Camada de gradiente dinâmico para suavização e transição entre seções.
- **Variantes:** `default`, `carousel`, `background`.
- **Direções:** `t` (top), `b` (bottom), `l` (left), `r` (right).

### FadeUp
Componente wrapper baseado em `framer-motion` para animações fluidas de entrada no viewport.
- **Props:** `delay` (number), `duration` (number), `yOffset` (number).
- **Uso:** Envelopar seções e títulos para causar impacto visual ao rolar a página.
