'use strict';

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
    
  },};


// PASSO 1: Crie um array de jogadores para cada time (variáveis 'players1' e 'players2').
 let [players1,players2] = game.players;
 console.log(players1, players2);

// PASSO 2: O primeiro jogador é o goleiro e os outros são jogadores de linha. Para o time 1, crie uma variável ('gk') com o goleiro e um array ('fieldPlayers') com os 10 restantes.
const [gk, ...fieldPlayers] = players1;
console.log (gk, fieldPlayers);

// PASSO 3: Crie um array 'allPlayers' contendo todos os jogadores de ambos os times (22 jogadores).
const allPlayers = [...players1, ...players2]
console.log(allPlayers);

// PASSO 4: Durante o jogo, o time 1 usou 3 substitutos. Crie um novo array ('players1Final') contendo todos os jogadores originais do time 1 mais 'Thiago', 'Coutinho' e 'Perisic'.
const players1Final = ['Thiago', 'Coutinho', 'Persic', ...players1]
console.log(players1Final);

// PASSO 5: Baseado no objeto game.odds, crie uma variável para cada odd (chamadas 'team1', 'draw' e 'team2').
const {team1: team1, 
      x:draw, 
      team2:team2} = game.odds
console.log(team1, draw,team2);


// PASSO 6: Escreva uma função ('printGoals') que receba um número arbitrário de nomes (NÃO um array) e imprima cada um no console, junto com o total de gols (quantidade de nomes passados).
const printGoals = (...jogadoresQueMarcaram) => {
  console.log(...jogadoresQueMarcaram);
  console.log(`Total de gols: ${jogadoresQueMarcaram.length}`);
  
}

printGoals("burki");

// PASSO 7: O time com a menor odd é o mais provável de vencer. Imprima no console qual time tem mais chance, SEM usar if/else ou operador ternário.
team1 <= team2 && console.log("Tem menor chance de vencer")