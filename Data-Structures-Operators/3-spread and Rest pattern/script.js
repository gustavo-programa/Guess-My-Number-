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

},}



//utilizacao basica do spread
const arr = [7,8,9]

const newArr = [1,2, ...arr]
console.log(newArr)


//Desempacotando o mainMenu e acrescentando bolonhesa ao main menu (na variavel new menu)
const newMenu = [...restaurant.mainMenu, 'bolonhesa'];
console.log(newMenu)

//Desempacotando o starterMenu e Desempacotando o mainMenu e acrescentando Tiramisu
const menuCompleto = [...restaurant.starterMenu, ...restaurant.mainMenu, 'Tiramisu']
console.log(menuCompleto)



const novoRestaurante = {
    // 1. Espalha TUDO do restaurante original aqui dentro
    ...restaurant, 
    
    // 2. Adiciona coisas novas que não existiam no original
    nomeDoDono: 'Giovanni',
    anoDeFundacao: 1998,
    
    // 3. Você pode até SOBRESCREVER coisas do original!
    name: 'Classico Italiano - Filial' 
};

console.log(novoRestaurante);


        /************  REST PATTERNS******************** */


// --- BÁSICO DO REST ---
// Rest (...) do lado ESQUERDO do '=' empacota o que sobrou.
const [a,b, ...others] = [1,2,3,4,5];
console.log(a,b, others); // 1, 2 e [3,4,5]


// --- ARRAY: REST + SPREAD ---
// 1. Spread (DIREITA): Junta tudo numa FILA ÚNICA gigante primeiro. 
// 2. Arrays []: Seguem a ORDEM da fila. JS ignora o nome da variável.
// 3. Pega o 1º (pizza), PULA o 2º (vírgula), pega o 3º (risotto). Rest guarda o resto.
const [pizza, ,risotto, ...otherfood] = [...restaurant.mainMenu, ...restaurant.starterMenu]
console.log(pizza,risotto,otherfood)


// --- OBJETOS: REST ---
// Objetos {}: Buscam pelo NOME EXATO da chave. A ordem não importa!
// 'sat' é "pescado" pelo nome de dentro do objeto. Rest guarda o que sobrou.
const {sat, ...wekdays} = restaurant.openingHours;
console.log(wekdays)