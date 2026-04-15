# 🌆 Quebrada 2077 - Terminal RPG

Um jogo de RPG em formato de terminal (Text-Based) construído com Vanilla TypeScript, HTML e CSS. Sem frameworks, focado em manipulação direta do DOM e em uma experiência imersiva com temática cyberpunk.

## 🚀 Como rodar o jogo localmente

Este projeto utiliza TypeScript puro, então o único passo "extra" antes de jogar é compilar o código para JavaScript.

### Pré-requisitos
* Ter o **Node.js** instalado na sua máquina (para ter acesso ao `npm` ou `npx`).
* Um navegador web atualizado.
* (Opcional, mas recomendado) A extensão **Live Server** no VS Code.

### Passo a Passo

**1. Compile o TypeScript**
Para que o navegador entenda o código, precisamos transformar o `app.ts` em `app.js`. No terminal, rode o seguinte comando:

\`\`\`bash
npx tsc app.ts
\`\`\`
*(Isso vai gerar um arquivo `app.js` na mesma pasta).*

**2. Inicie o jogo**
Você tem duas opções para abrir o jogo:
* **Opção A (Mais rápida):** Dê um clique duplo no arquivo `index.html` para abri-lo direto no seu navegador.
* **Opção B (Recomendada para Devs):** Se estiver usando o VS Code, clique com o botão direito no `index.html` e selecione **"Open with Live Server"**.

## 🎮 Controles
* Use o teclado (teclas **A**, **B** ou **C**) para fazer suas escolhas.
* Ou clique com o mouse nos botões de neon disponíveis no painel de controle.

## 🛠️ Tecnologias Utilizadas
* **HTML5** (Estrutura semântica)
* **CSS3** (Variáveis, Animações, Glitch Effects, Scanlines)
* **TypeScript** (Lógica do jogo, gerenciamento de estado e manipulação do DOM)