const prompt = require('prompt-sync')({ sigint: true });

const primeiroValor = parseFloat(prompt('Primeiro valor: '));
const segundoValor = parseFloat(prompt('Segundo valor: '));

if (primeiroValor === segundoValor) {
  console.log('Números iguais');
} else if (primeiroValor > segundoValor) {
  console.log('Primeiro é maior');
} else {
  console.log('Segundo maior');
}
