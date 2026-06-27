const prompt = require('prompt-sync')({ sigint: true });

const primeiroValor = parseFloat(prompt('Primeiro valor: '));
const segundoValor = parseFloat(prompt('Segundo valor: '));
const terceiroValor = parseFloat(prompt('Terceiro valor: '));

let menorDeTres;
if (primeiroValor < segundoValor && primeiroValor < terceiroValor) {
  menorDeTres = primeiroValor;
} else if (segundoValor < primeiroValor && segundoValor < terceiroValor) {
  menorDeTres = segundoValor;
} else {
  menorDeTres = terceiroValor;
}

const somaDoisMaiores = primeiroValor + segundoValor + terceiroValor - menorDeTres;

console.log(`Soma dos dois maiores: ${somaDoisMaiores}`);
