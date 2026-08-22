'use strict';



/*O Set cria um Objeto (conjunto)  onde não aceita duplicadas, isto é, se tiver algum 
dado repetido ele irá ignorar e guarda apenas uma cópia de cada
*/

//Mostrando que ele nao aceita duplicadas, gerei uma array com pedidos e joguei no Set
const ordersSet = new Set([
  'pizza','pasta',"pizza","risotto","pasta","pizza",

]);
console.log(ordersSet);


//Joguei uma String dentro do Set. O set entende textis como uma lista de letras, 
// ele o nome letra por letra e criou um conjunto 
console.log(new Set('Gustavo'))

//Equivalente ao .length, ele diz quantos itens unicos sobreviveu
console.log(ordersSet.size);

//Verifica se ecxiste algum desses itens dentro do conjunto
console.log(ordersSet.has("pizza"));
console.log(ordersSet.has("bread"));

//adicionando itens ao conjunto 2x mas ele ira adicionar apenas um pois nao aceita duplicadas
ordersSet.add("garlic bread");
ordersSet.add("garlic bread");
console.log(ordersSet);

//elinando irens do conjunto Set
ordersSet.delete("pizza");
console.log(ordersSet);


//criamos um array com cargos
const staff = ['Waiter','chef',"Waiter","Manager","Chef","Waiter",]

//colocamoso staff dentro do Set para eliminar quaisquer duplicadas
//porem o Set cria conjunto, entao usamos o spread (...) para esaplhar as srings e deixar soltas
//colocamos o [] para jogar  as strings soltas para dentro de um array
const staffUnique = [...new Set(staff)];
console.log(staffUnique);

/* =================================================================
 * RECORDANDO O QUE É O SPREAD E SUA FUNÇÃO NESSE CÓDIGO ACIMA
 * =================================================================
 * 
 * O QUE É O SPREAD (...)?
 * Pense no Spread como pegar uma caixa cheia de coisas e virá-la 
 * de cabeça para baixo na mesa. Ele tira os itens de dentro de uma 
 * estrutura (Array ou Set) e os "espalha" soltos. 
 * Atenção: Ele NÃO desestrutura, ele apenas despeja os itens!
 * 
 * POR QUE USAMOS ELE NO [...new Set(staff)]?
 * Neste caso, não usamos para juntar duas listas, mas sim para 
 * CONVERTER o resultado de volta para um Array. 
 * O passo a passo é esse:
 * 
 * 1. O Filtro (new Set): 
 *    O `new Set(staff)` remove as duplicatas, mas o resultado é um 
 *    OBJETO Set (uma caixa diferente que não aceita métodos de Array).
 * 
 * 2. O Espalhador (...):
 *    O `...` "chuta a porta" desse Set, abre a caixa e espalha as 
 *    palavras (os itens únicos) soltas no ar.
 * 
 * 3. A Nova Lista ([]):
 *    Os colchetes em volta `[...]` recolhem esses itens que o Spread 
 *    espalhou e os guardam dentro de uma nova caixa, criando um 
 *    Array limpo, sem duplicatas e 100% pronto para uso!
 * ================================================================= */