'use strict';

/* 
DESAFIO DE CÓDIGO: AUDITORIA DE REDE

1. Listar as Vulnerabilidades
Faça um loop no array audit.vulnsFound e imprima no console o número da falha e o nome da vulnerabilidade.
(Exemplo: "Falha 1: Porta 80 Aberta", "Falha 2: SQL Injection")

2. Calcular a Média de Risco
Use um loop para passar pelos níveis de risco (dentro de audit.riskScores), somar todos eles, calcular a média de risco da infraestrutura e imprimir o resultado no console.

3. Imprimir os Riscos Formatados
Imprima os 3 alertas no console exatamente neste formato:
  Nível de risco do Servidor Web (Apache): 7.5
  Nível de risco geral da rede: 2
  Nível de risco do Banco de Dados (MySQL): 9.8
Regra: Não escreva os nomes dos alvos na mão (exceto "geral da rede"). Extraia os nomes dinamicamente do objeto 'audit'. 
Dica: Use o operador ternário para tratar a chave 'geral' de forma diferente das chaves 'target1' e 'target2'.
*/

const audit = {
  target1: 'Servidor Web (Apache)',
  target2: 'Banco de Dados (MySQL)',
  tools: [
    ['Nmap', 'Masscan', 'Wireshark'],
    ['Metasploit', 'Burp Suite', 'Hydra'],
  ],
  status: 'Crítico',
  vulnsFound: ['Porta 80 Aberta', 'SQL Injection', 'Porta 80 Aberta', 'Senha Fraca SSH'],
  date: '31 Jul 2026',
  riskScores: {
    target1: 7.5,
    geral: 2.0,
    target2: 9.8,
  },
};

/* =================================================================
 * GUIA RÁPIDO: EXTRAÇÃO DE DADOS EM ARRAYS E OBJETOS
 * =================================================================
 * 1. .entries() -> Mini-array [index, value] (Arrays) ou [key, value] (Objetos)
 * 2. Object.values() -> Extrai apenas os VALORES.
 * 3. Object.keys() -> Extrai apenas as CHAVES.
 * ================================================================= */

// Comece seu código a partir daqui!
// 1.
  
for (const [posicao, vulnerabilidade] of audit.vulnsFound.entries()) {
  console.log(`Falha ${posicao +1}: ${vulnerabilidade}`)
}

// 2.

let soma = 0

const riskScores =  Object.values(audit.riskScores)

for (const risco of riskScores){
  soma += risco;
}


console.log(soma)

const media = soma / riskScores.length

console.log (`a somados niveis de riso é: ${soma} com uma media de risco de: ${media} `)


// 3.

for (const [key, valor] of Object.entries(audit.riskScores)) {
  const descricaoAlvo = key === 'geral' ? 'geral da rede' : audit[key];
  console.log(`Nível de risco do ${descricaoAlvo}: ${valor}`);
}