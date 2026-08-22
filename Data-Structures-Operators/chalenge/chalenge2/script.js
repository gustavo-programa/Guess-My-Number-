/* 1- Crie um array de ingredientes para cada hambúrguer (variáveis ingredientesClassico e ingredientesMonstro) puxando de dentro da propriedade menu.

2-O primeiro ingrediente em qualquer array do menu é o pão, e os outros são o recheio. Para o primeiro hambúrguer (o Clássico), crie uma variável chamada tipoPao com o nome do pão, e um array chamado recheio com os 5 ingredientes restantes.

3- Chegou a hora de fazer o inventário. Crie um array todosIngredientes contendo todos os ingredientes dos dois hambúrgueres em uma lista única e plana.

4- Um cliente pediu o hambúrguer Monstro (o segundo do menu), mas quis adicionar "Ovo Frito" e "Cebola Crispy". Crie um novo array monstroTurbinado contendo todos os ingredientes originais do Monstro mais esses dois novos.

5- Baseado no objeto tempoEntrega, crie uma variável para cada tempo. Porém, renomeie a propriedade zap para whatsapp direto na desestruturação.

6- Crie uma Arrow Function chamada anunciarPedido que receba um número arbitrário de nomes de sanduíches (NÃO um array). Ela deve imprimir no console os nomes dos sanduíches que entraram e, no final, imprimir a frase usando crase/template literal: "Atenção chapa, temos X pedidos na fila!" (onde X é o total de sanduíches passados).

Teste 1: Chame a função passando 3 nomes de hambúrgueres soltos.

Teste 2: Chame a função usando os dados do array jeronimoBurguer.pedidos.

7- O sistema precisa dar prioridade de entrega. O tempo do whatsapp tem que ser menor que o do ifood. Imprima no console a frase "Priorizar pedidos do Whatsapp!" comparando os dois tempos, SEM usar if/else ou operador ternário.*/

'use strict';

const jeronimoBurguer = {
  unidade: 'Belo Horizonte',
  menu: [
    [
      'Pão Brioche',
      'Blend 160g',
      'Queijo Cheddar',
      'Bacon',
      'Cebola Caramelizada',
      'Maionese da Casa'
    ],
    [
      'Pão Australiano',
      'Blend Duplo 160g',
      'Queijo Prato',
      'Alface',
      'Tomate',
      'Molho Especial',
      'Picles'
    ],
  ],
  vendasDia: 'R$ 4500',
  pedidos: ['Clássico', 'Duplo Bacon', 'Clássico', 'Smash'],
  tempoEntrega: {
    ifood: 45,
    telefone: 40,
    zap: 25,
  },
};

// Comece seu código a partir daqui!

//1
let [ingredientesClassicos, ingredientesMonstro] = jeronimoBurguer.menu;
console.log(ingredientesClassicos, ingredientesMonstro);

//2
const [tipoPao, ...recheio] = ingredientesClassicos
console.log(tipoPao, recheio)

//3
const todosIngredientes = [...ingredientesClassicos, ...ingredientesMonstro]
console.log(todosIngredientes)

//4
const  monstroTurbinado = [...ingredientesMonstro, 'ovoFrito', 'CebolaCrispy' ] 
console.log(monstroTurbinado)

//5
const {
  ifood,
  telefone,
  zap: whatsapp
} = jeronimoBurguer.tempoEntrega
console.log(ifood, telefone, whatsapp)

//6

const anunciarPedido = (...nomeSanduiche) => {
  console.log(...nomeSanduiche)
  console.log(`Atenção chapa, temos ${nomeSanduiche.length} pedidos na fila!`);
}
anunciarPedido('x-hamburguer', 'x-salada', 'x-cheese')
anunciarPedido(...jeronimoBurguer.pedidos);
//7
whatsapp < ifood && console.log('Priorizar pedidos do Whatsapp')