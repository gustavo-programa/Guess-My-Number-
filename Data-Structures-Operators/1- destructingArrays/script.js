'use strict';
const restaurant = {
  name: 'Classico Italiano',
  location: 'Via Angelo Tavanti 23, Firenze, Italy',
  categories: ['Italian', 'Pizzeria', 'Vegetarian', 'Organic'],
  starterMenu: ['Focaccia', 'Bruschetta', 'Garlic Bread', 'Caprese Salad'],
  mainMenu: ['Pizza', 'Pasta', 'Risotto'],

  order: function(starterIndex, mainIndex){
    return [this.starterMenu[starterIndex], this.mainMenu[mainIndex]];
  }
};


const arr = [2, 3, 4]

// 1. O BÁSICO
// Pega o array [2, 3, 4] e distribui na ordem exata.
// x = 2, y = 3, z = 4.
const [x, y, z] = arr;
console.log(x, y, z);

// 2. PULANDO ELEMENTOS (O truque da vírgula)
// 'main' pega o índice 0 ('Italian').
// O espaço vazio entre as vírgulas (, ,) faz o JS ignorar o índice 1 ('Pizzeria').
// 'secondary' pega o índice 2 ('Vegetarian').
let [main, ,secondary] = restaurant.categories;
console.log(main, secondary);

// 3. INVERTENDO VARIÁVEIS (Swap)
// Criamos um array [secondary, main] no lado direito e imediatamente desempacotamos
// ele de volta nas variáveis invertidas no lado esquerdo.
// main vira 'Vegetarian' e secondary vira 'Italian'.
[main, secondary] = [secondary, main];
console.log(main,secondary)


//receive 2 return values from a function
// 4. DESEMPACOTANDO O RETORNO DE UMA FUNÇÃO
// A função order(2,0) retorna o array ['Garlic Bread', 'Pizza'].
// Em vez de salvar numa variável só, já quebramos o array direto nas variáveis starter e mainCourse.
const [starter, mainCourse] = restaurant.order(2,0);
console.log(starter, mainCourse);

//nested destructuring
// 5. DESESTRUTURAÇÃO ANINHADA (Array dentro de array)
const nested = [2,4, [5,6]]
// 'i' recebe o 2. A vírgula vazia ignora o 4.
// Colocamos outro par de colchetes [j, k] para entrar no array de dentro [5, 6].
// 'j' recebe o 5 e 'k' recebe o 6.
const [i, ,[j,k]] = nested;

console.log(i, j, k);


//default values
// 6. VALORES PADRÃO (Default values)
// O "= 1" é um plano B (valor padrão). O array da direita [8, 9] só tem dois valores.
// 'p' pega o 8 e 'q' pega o 9. Como não tem um terceiro valor, 'r' usa o padrão que é 1 em vez de dar erro.
const [p=1, q =1, r=1] = [8, 9]
console.log(p, q, r);