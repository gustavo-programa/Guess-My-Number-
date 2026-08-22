'use strict';

const openingHours = {
  thu: {
    open: 12,
    close: 22,
  },
  fri: {
    open: 11,
    close: 23,
  },
  sat: {
    open: 0, 
    close: 24,
  }
};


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



//exemplo Object.Keys

for (const day of Object.keys(openingHours)) { // percorrendo a lista de objetos
  console.log(day);
}

//*******utilizando logicas com objectkeys, PROPERTY NAMES****

// Cria um array só com os nomes das chaves (ex: ['thu', 'fri', 'sat'])
const properties = Object.keys(openingHours); 

// Mostra o array na tela
console.log(properties);

// Cria a frase inicial usando a quantidade de itens do array (3)
let openstr = `Abriremos nos ${properties.length} dias: `

// Inicia o loop para passar por cada dia da lista
for (const dayys of properties) {
  
  // Gruda o dia atual no final da frase existente
  openstr += `${dayys}, `;
}

// Mostra a frase final toda montada
console.log(openstr);


//******* Property Values********* 

// Cria um array SÓ com os valores (ignora os nomes das chaves 'thu', 'fri'...)
const values = Object.values(openingHours);
console.log(values);

// Cria um array com "mini-arrays" contendo [chave, valor] de cada item
const entries = Object.entries(openingHours);
//console.log(entries);


// Seguindo o metodo chave e valor e desestruturar, usa [] para desestruturar o array principal,
//  e {} para desestruturar o objeto das horas
for (const [key, { open, close }] of entries) {
  
  // Imprime a frase já com os dados separados
  console.log(`On ${key} abrimos às ${open} e fechamos às ${close}`);
}