# Silver Bullet (Elevate) — Design System

O Silver Bullet é um catálogo de Design System moderno, standalone, construído especificamente para ser interpretado e customizado de forma ágil por agentes de IA e desenvolvedores. Utiliza **Next.js 15**, **Tailwind CSS 4** e **Framer Motion**.

---

## 🎨 Arquitetura de Design & Glassmorphism

A identidade visual padrão do Silver Bullet (tema **Elevate**) foi desenvolvida focando em sofisticação, profundidade visual e interatividade fluida (Dark-Mode-First).

### 1. Sistema de Profundidade & Efeito Vidro (Glassmorphism)
Para criar interfaces com sensação tridimensional e de sobreposição, o sistema utiliza opacidades de vidro consistentes:

```css
/* Tiers de opacidades para efeitos glass */
--color-glass: rgba(255, 255, 255, 0.03);        /* Superfícies sutis */
--color-glass-hover: rgba(255, 255, 255, 0.06);   /* Estados de hover interativos */
--color-glass-strong: rgba(255, 255, 255, 0.1);   /* Destaques e containers elevados */
```

Essas variáveis combinadas com `backdrop-blur-md` e bordas semitransparentes (`border-white/10`) geram o efeito de vidro fosco premium.

---

### 2. Sistema de Animação (Framer Motion Presets)
Todas as animações de componentes seguem um modelo físico rigoroso para assegurar uma sensação tátil e premium (evitando transições lineares duras):

*   **Entrada de Elementos (Entry):** `ease: [0.22, 1, 0.36, 1]` (curva com leve overshoot suave).
*   **Aparência Escalonada (Stagger):** `delay: 0.15 * index` (revelações sequenciais harmônicas).
*   **Arrebatamento de Arrastar (Drag):** `dragElastic: 0.2` (resistência física na borda).
*   **Clique de Toque (Tap Feedback):** `scale: 0.95` (feedback visual instantâneo ao pressionar).

---

### 3. Suporte a Multi-Temas Simultâneos
O repositório é arquitetado para suportar múltiplos design systems coexistindo na mesma aplicação sem colisões de tokens, envelopando os tokens sob classes específicas:

```css
/* Tema Padrão (Elevate) */
:root {
  --color-primary: #d4af37;
}

/* Tema Secundário (Queiroz CRM) */
.theme-queiroz {
  --color-primary: #2DA7DB;
}
```
