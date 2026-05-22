# Componentes — SaaS Agent

Abaixo estão listados os componentes reutilizáveis disponíveis na pasta `/saas-agent/components/`. Eles representam a biblioteca de UI criada para a interface do agente SaaS.

---

## 🖥️ Componentes de Estado de Tela (Screen States)
Utilizados para gerenciar de forma consistente o ciclo de vida e feedbacks visuais em chamadas de API ou processamento:

*   **`screen-state-renderer.tsx`**: O container mestre que recebe o estado atual (`loading`, `empty`, `success`, `error`, `disabled`, `pending`) e renderiza dinamicamente o componente correspondente.
*   **`screen-state-loading.tsx`**: Exibe um indicador visual de carregamento (spinner) centralizado.
*   **`screen-state-empty.tsx`**: Estado vazio com mensagem explicativa e ilustração opcional.
*   **`screen-state-error.tsx`**: Exibe alertas de erro de forma amigável com opção de tentar novamente.
*   **`screen-state-connection.tsx`**: Componente de diagnóstico visual que reflete se o webhook ou banco de dados está online.
*   **`screen-state-disabled.tsx`**: Bloqueia a interface com overlay transparente quando a conta do usuário ou serviço está inativo.
*   **`screen-state-pending.tsx`**: Exibe estados pendentes de aprovação ou aguardando ação externa.

---

## 🧩 Componentes de Entrada & Formulários
Camada de inputs estendida para garantir acessibilidade e suporte nativo a senhas/mensagens complexas:

*   **`input.tsx`**: Input padrão de texto integrado às classes do Tailwind.
*   **`secure-input.tsx`**: Input específico para senhas, contendo botão alternador para mostrar/ocultar texto e validações de força visual.
*   **`checkbox.tsx` & `switch.tsx`**: Componentes de seleção e toggle de estados para o agente.
*   **`textarea.tsx` & `prompt-textarea.tsx`**: Áreas de texto simples e avançada (específica para escrita de prompts de IA).
*   **`select.tsx`**: Combobox e seletores acessíveis baseados em Radix UI.
*   **`quiz-option.tsx`**: Cartões de seleção de opção múltipla com feedbacks visuais de hover e ativação.

---

## 🎨 Componentes de Onboarding & Feedback
Estruturas atômicas e moleculares para guiar o usuário em etapas:

*   **`progress-bar-segmented.tsx`**: Barra de progresso visualmente dividida em segmentos discretos para o checklist.
*   **`progress.tsx`**: Barra de progresso linear contínua.
*   **`social-proof-badge.tsx`**: Emblema de validação social com animações suaves de entrada.
*   **`status-badge.tsx` & `badge.tsx`**: Badges para sinalização de estados ("Ativo", "Pausado", "Erro").
*   **`avatar.tsx`**: Exibição da foto do usuário ou avatar da inteligência artificial.

---

## 📊 Componentes de Dashboard & Conteúdo
Estruturas de exibição de dados e tabelas para o painel operacional:

*   **`metric-card.tsx`**: Card de métrica no formato Bento Grid, com título, valor principal e percentual de tendência (+/-).
*   **`card.tsx`**: Estrutura primitiva de cartão flexível.
*   **`table.tsx`**: Tabelas estilizadas e responsivas.
*   **`chat-composer.tsx` & `message-bubble.tsx`**: Elementos de interface de chat com bolhas de conversa do cliente e do agente de IA.
*   **`contact-item.tsx`**: Linha de listagem de contatos no painel de CRM.
