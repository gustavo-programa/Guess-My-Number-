/*
1-Crie um array para os dados das duas primeiras portas (variáveis portaHttp e portaHttps) puxando de dentro da propriedade ports.

2-O primeiro item de qualquer array de porta é o número dela, e os outros itens são as especificações do serviço. Para a portaHttp, crie uma variável chamada numPorta com o número da porta, e um array chamado dadosServico com os 3 itens restantes.

3-Durante o scan manual, você encontrou mais duas falhas. Crie um novo array todasVulnerabilidades contendo todas as vulnerabilidades originais listadas no objeto, seguidas de duas novas que você vai adicionar manualmente: 'XSS' e 'SQLi'.

4-Baseado no objeto responseTimes, desestruture para criar uma variável para cada tempo. Porém, renomeie a propriedade tcp para handshake no momento da desestruturação.

5-Crie uma Arrow Function chamada gerarRelatorio que receba um número arbitrário de códigos de vulnerabilidades (NÃO um array). Ela deve imprimir no console os códigos que entraram e, no final, imprimir a frase usando crase/template literal: "Alerta vermelho: [X] vulnerabilidades críticas detectadas no alvo!" (onde X é o total de falhas recebidas).

Execute os testes da sua função:

Teste 1: Chame a função passando 3 códigos aleatórios soltos (ex: 'CVE-1', 'CVE-2', 'CVE-3').

Teste 2: Chame a função usando os dados do array serverAudit.vulnerabilities.

6-O script precisa decidir se tenta uma invasão automatizada baseada na latência. O tempo de ping tem que ser menor que 20. Imprima no console a frase "Rede rápida: Iniciando ataque automatizado!" comparando o tempo, SEM usar if/else ou operador ternário.
*/
'use strict';

const serverAudit = {
  targetIp: '192.168.1.100',
  ports: [
    ['80', 'HTTP', 'Open', 'Apache 2.4'],
    ['443', 'HTTPS', 'Open', 'Nginx 1.18'],
    ['22', 'SSH', 'Filtered', 'OpenSSH 8.2']
  ],
  firewall: 'Active',
  vulnerabilities: ['CVE-2021-44228', 'CVE-2023-23397', 'CVE-2022-22965'],
  responseTimes: {
    ping: 15,
    dns: 45,
    tcp: 120
  }
};

// Comece seu código a partir daqui!

//1
let [portaHttp, portaHttps] = serverAudit.ports;
console.log(portaHttp, portaHttps);

//2
const [numPorta, ...dadosServico] = portaHttp;
console.log(numPorta, dadosServico);

//3
const todasVulnerabilidades = [...serverAudit.vulnerabilities, 'XSS', 'SQli' ]
console.log(todasVulnerabilidades)

//4
const {
  ping,
  dns,
  tcp : handshake,
} =serverAudit.responseTimes

console.log(ping, dns, handshake);

//5
const gerarRelatorio = (...codigo) => {
  console.log(...codigo),
  console.log(`Alerta vermelho: ${codigo.length} vulnerabilidades críticas detectadas no alvo!`)
}
gerarRelatorio('CVE-1', 'CVE-2', 'CVE-3')
gerarRelatorio(...serverAudit.vulnerabilities)

//6
ping < 20 && console.log('Rede rápida: Iniciando ataque automatizado!')