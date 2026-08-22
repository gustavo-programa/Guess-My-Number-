'use strict';

/* 
DESAFIO DE CÓDIGO #2

1. Listar os Gols
Faça um loop no array game.scored e imprima no console o número do gol e o nome do jogador que marcou.
(Exemplo: "Gol 1: Lewandowski", "Gol 2: Gnarby")

2. Calcular a Média das Odds
Use um loop para passar pelas odds (dentro de game.odds), somar todas elas, calcular a média e imprimir o resultado no console.

3. Imprimir as Odds Formatadas
Imprima as 3 odds no console exatamente neste formato:
  Odd de vitória do Bayern Munich: 1.33
  Odd de empate: 3.25
  Odd de vitória do Borrussia Dortmund: 6.5
Regra: Não escreva os nomes dos times na mão (exceto "empate"). Extraia os nomes dinamicamente do objeto 'game'. 
Dica: note como as propriedades dentro de game.odds têm os mesmos nomes das propriedades dos times no objeto game principal.

BÔNUS: Criar o objeto de Artilheiros
Crie um objeto vazio chamado 'scorers'. Preencha esse objeto dinamicamente usando os dados de quem fez gol. Os nomes dos jogadores viram as chaves (propriedades) e a quantidade de gols vira o valor.
Resultado esperado: { Gnarby: 1, Hummels: 1, Lewandowski: 2 }
*/


const game = {
  team1: 'Bayern Munich',
  team2: 'Borrussia Dortmund',
  players: [
    [
      'Neuer',
      'Pavard',
      'Martinez',
      'Alaba',
      'Davies',
      'Kimmich',
      'Goretzka',
      'Coman',
      'Muller',
      'Gnarby',
      'Lewandowski',
    ],
    [
      'Burki',
      'Schulz',
      'Hummels',
      'Akanji',
      'Hakimi',
      'Weigl',
      'Witsel',
      'Hazard',
      'Brandt',
      'Sancho',
      'Gotze',
    ],
  ],
  score: '4:0',
  scored: ['Lewandowski', 'Gnarby', 'Lewandowski', 'Hummels'],
  date: 'Nov 9th, 2037',
  odds: {
    team1: 1.33,
    x: 3.25,
    team2: 6.5,
  },
};



/* =================================================================
 * GUIA RÁPIDO: EXTRAÇÃO DE DADOS EM ARRAYS E OBJETOS
 * =================================================================
 * 
 * 1. .entries()
 *    Transforma arrays e objetos em um "mini-array" com duas posições.
 *    - Em Objetos: entrega a chave e o valor -> [key, value]
 *    - Em Arrays: entrega a posição e o valor -> [index, value]
 * 
 * 2. Object.values()
 *    Entrega APENAS o recheio. 
 *    Puxa somente os valores e ignora os nomes/posições.
 *  ex: object.values(game.odds) vai entregar o 1.33 , 3.25...
 * 
 * 3. Object.keys()
 *    Entrega APENAS as etiquetas. 
 *    Puxa somente as chaves e ignora os valores.
 * ex: ...keys(game.odds) vai entregar team1, x...
 * ================================================================= */


// Comece seu código a partir daqui!
//1
for (const [gol, jogador] of game.scored.entries()) {
  console.log(`gol ${gol + 1}: ${jogador} `);
} 

//2

const odds = Object.values(game.odds);

let soma = 0

for(const odd of odds) {
  soma += odd
}
console.log(soma);

const media = soma / odds.length 
console.log(media);


//3

for (const [key, valor] of Object.entries(game.odds)) {
  const nomeDaAposta = key === 'x' ? 'empate' : `vitória do ${game[key]}`;
  console.log(`odd de vitoria do ${game[key]} é ${valor}`);
}

console.log(Object.keys(game.odds))