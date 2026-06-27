const prompt = require('prompt-sync')({ sigint: true });

const primeiroValor = parseFloat(prompt('Primeiro valor: '));
const segundoValor = parseFloat(prompt('Segundo valor: '));

if (primeiroValor > segundoValor) {
  console.log(`Maior: ${primeiroValor}`);
} else {
  console.log(`Maior: ${segundoValor}`);
}
