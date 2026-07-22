tá o arquivo inteiro dentro do bloco de código para você copiar de uma vez só:

Markdown
# 🎯 Guess My Number!

![HTML5](https://img.shields.io/badge/html5-%23E34F26.svg?style=for-the-badge&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/css3-%231572B6.svg?style=for-the-badge&logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/javascript-%23323330.svg?style=for-the-badge&logo=javascript&logoColor=%23F7DF1E)

Um jogo interativo de adivinhação desenvolvido com JavaScript puro (Vanilla JS) com foco na manipulação dinâmica do DOM (Document Object Model). 

Neste projeto, o jogador precisa adivinhar um número aleatório entre 1 e 20. O jogo fornece feedback em tempo real, gerencia a pontuação atual e armazena o recorde (Highscore) da sessão.

> **Acesse o projeto online:** [Coloque o link do GitHub Pages aqui, se tiver]

---

## ✨ Funcionalidades

* **Lógica de Adivinhação:** O sistema gera um número secreto aleatório a cada rodada.
* **Feedback Dinâmico:** Dicas visuais e textuais indicam se o palpite foi muito alto ou muito baixo.
* **Manipulação de CSS via JS:** Mudança da cor de fundo para verde e ampliação do número quando o jogador vence.
* **Sistema de Pontuação:** A pontuação diminui a cada erro. Se chegar a zero, o jogador perde.
* **Highscore:** O jogo memoriza a maior pontuação alcançada durante a sessão.
* **Reset (Again!):** Botão para reiniciar a partida restaurando o estado original sem perder o Highscore.

---

## 🚀 Tecnologias Utilizadas

O projeto foi construído utilizando os fundamentos da web:

* **HTML5:** Estruturação semântica.
* **CSS3:** Estilização com Flexbox, posicionamento absoluto e importação de fontes externas (Google Fonts).
* **JavaScript:** Lógica do jogo, manipulação do DOM e escuta de eventos (Event Listeners).

---

## 🧠 Destaques do Código (Under the Hood)

Este projeto demonstra conceitos importantes de JavaScript moderno:

- **Operador Ternário:** Utilizado para simplificar condicionais e deixar o código mais limpo.
  ```javascript
  document.querySelector('.message').textContent = guess > numberRandom ? 'Alto' : 'Baixo';
Event Listeners: Captura de interações do usuário sem poluir o HTML.

Tipagem e Conversão: Uso do Number() para garantir que a entrada do formulário seja tratada como número.

💻 Como Executar na sua Máquina
Clone este repositório:

Bash
git clone [https://github.com/SEU_USUARIO/NOME_DO_REPOSITORIO.git](https://github.com/SEU_USUARIO/NOME_DO_REPOSITORIO.git)
Navegue até a pasta do projeto:

Bash
cd NOME_DO_REPOSITORIO
Abra o arquivo index.html diretamente no seu navegador ou utilize a extensão Live Server no VS Code.

👨‍💻 Autor
Desenvolvido por Gustavo Jeronimo

[LinkedIn](Cole o link do seu LinkedIn aqui)

GitHub