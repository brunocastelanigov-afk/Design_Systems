# Customização de Tokens — Silver Bullet

O Silver Bullet foi projetado para facilitar o rebranding completo da aplicação em poucos minutos através de substituições de variáveis centrais.

---

## 🎨 1. Cores e Variáveis de Tema (`globals.css`)
As cores são gerenciadas centralmente através de variáveis de CSS na diretiva `@theme` do Tailwind 4. Edite ou crie um novo tema substituindo estes valores:

```css
@theme {
  /* Substitua os valores hexadecimais para as cores da sua marca */
  --color-primary: #d4af37;          /* Cor primária (marca) */
  --color-secondary: #f4d03f;        /* Cor secundária */
  --color-accent: #ffd700;           /* Cor de destaque/detalhe */
  --color-background: #0A0B0F;       /* Cor de fundo do app (dark mode) */
  --color-surface: #15161C;          /* Superfície de cards e painéis */
  --color-surface-elevated: #1F2128; /* Modais e popovers */

  /* Glows & Sombras - Ajuste os valores RGBA para bater com o primário */
  --shadow-glow-primary: 0 0 20px rgba(212, 175, 55, 0.15);
}
```

---

## 🔤 2. Tipografia e Fontes do Sistema
O sistema mapeia duas funções tipográficas distintas:
- **Display (`font-display`)**: Usada para títulos principais, cabeçalhos, chamadas de hero e botões primários. (Padrão: **Outfit**)
- **Body (`font-body`)**: Usada para parágrafos, labels, listagens e metadados. (Padrão: **Inter**)

### Passos para Alterar:
1. Atualize a importação do Google Fonts em `src/app/layout.tsx`:
   ```typescript
   const outfit = Outfit({ subsets: ["latin"], variable: "--font-outfit" })
   const inter = Inter({ subsets: ["latin"], variable: "--font-inter" })
   ```
2. Atualize o mapeamento no arquivo `tailwind.config.ts`:
   ```typescript
   fontFamily: {
     display: ["var(--font-outfit)", "sans-serif"],
     body: ["var(--font-inter)", "sans-serif"],
   }
   ```

---

## 📁 3. Troca de Logotipos e Assets Visuais
Para rebranding total do catálogo, altere os seguintes arquivos:

| Asset | Caminho | O que fazer |
| :--- | :--- | :--- |
| **Logo do App** | `src/components/elevate/ui/app-logo.tsx` | Substitua o SVG/componente pelo logo do seu projeto |
| **Favicon** | `src/app/favicon.ico` | Substitua pelo favicon do projeto |
| **Meta Share Image** | `public/og-image.png` | Substitua pela imagem que aparece no compartilhamento social |
| **Título do Catálogo** | `src/app/page.tsx` | Altere a tag do cabeçalho de "Silver Bullet Catalog" para o nome do seu projeto |
