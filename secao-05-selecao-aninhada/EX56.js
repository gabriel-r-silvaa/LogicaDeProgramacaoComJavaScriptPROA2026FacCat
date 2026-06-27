const prompt = require('prompt-sync')({ sigint: true });

const primeiroOperando = parseFloat(prompt('Primeiro valor: '));
const segundoOperando = parseFloat(prompt('Segundo valor: '));
const operacaoEscolhida = parseInt(prompt('Operação (1-Adição, 2-Subtração, 3-Divisão, 4-Multiplicação): '));

let resultadoOperacao;

switch (operacaoEscolhida) {
  case 1:
    resultadoOperacao = primeiroOperando + segundoOperando;
    break;
  case 2:
    resultadoOperacao = primeiroOperando - segundoOperando;
    break;
  case 3:
    resultadoOperacao = primeiroOperando / segundoOperando;
    break;
  case 4:
    resultadoOperacao = primeiroOperando * segundoOperando;
    break;
}

console.log(`Resultado: ${resultadoOperacao}`);
