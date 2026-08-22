'use strict';

const restaurant = {
  name: 'Classico Italiano',
  location: 'Via Angelo Tavanti 23, Firenze, Italy',
  categories: ['Italian', 'Pizzeria', 'Vegetarian', 'Organic'],
  starterMenu: ['Focaccia', 'Bruschetta', 'Garlic Bread', 'Caprese Salad'],
  mainMenu: ['Pizza', 'Pasta', 'Risotto'],

  openingHours: {
    thu: {
      open: 12,
      close: 22,
    },
    fri: {
      open: 11,
      close: 23,
    },
    sat: {
      open: 0, // Open 24 hours
      close: 24,
    },
  },

  order: function(starterIndex, mainIndex){
    return [this.starterMenu[starterIndex], this.mainMenu[mainIndex]];

  },
}


// 1. O BÁSICO
// Extrai propriedades do objeto usando o nome exato da chave.
const {name, openingHours, categories}= restaurant;
console.log(name, openingHours, categories);

// 2. RENOMEANDO VARIÁVEIS
// Sintaxe: 'chaveAntiga: novoNome'. Extrai o valor e cria a variável com nome diferente.
const {
  name: restaurantName,
  openingHours: hours,
  categories: tags,
} = restaurant;
console.log(restaurantName, hours, tags)


// 3. VALORES PADRÃO (Default values)
// Usa '=' para definir um plano B. Como 'menu' não existe no objeto, ele assume o array vazio [].
const {menu = [], starterMenu : starters = []} = restaurant;
console.log(menu, starters);


// 4. REATRIBUINDO VARIÁVEIS EXISTENTES (Mutating)
// Para sobrescrever variáveis 'let' usando propriedades de um objeto, é OBRIGATÓRIO envolver tudo com parênteses ().
let a = 111;
let b = 999;
const obj = {a:23, b:33};
({a , b } = obj);
console.log(a, b);


// 5. OBJETOS ANINHADOS (Nested Objects)
// Entra na propriedade 'fri' e extrai o 'open' (renomeando para 'o') e 'close' (renomeando para 'c').
const {
  fri: {open: o, close : c} 
}= openingHours 
console.log(o, c)