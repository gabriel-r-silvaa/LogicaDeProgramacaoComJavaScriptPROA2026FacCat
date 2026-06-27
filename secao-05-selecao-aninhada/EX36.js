const prompt = require('prompt-sync')({ sigint: true });

const primeiroValor = parseFloat(prompt('Primeiro valor: '));
const segundoValor = parseFloat(prompt('Segundo valor: '));
const terceiroValor = parseFloat(prompt('Terceiro valor: '));

let maiorDeTres;
if (primeiroValor > segundoValor) {
  if (primeiroValor > terceiroValor) {
    maiorDeTres = primeiroValor;
  } else {
    maiorDeTres = terceiroValor;
  }
} else {
  if (segundoValor > terceiroValor) {
    maiorDeTres = segundoValor;
  } else {
    maiorDeTres = terceiroValor;
  }
}

console.log(`Maior valor: ${maiorDeTres}`);
