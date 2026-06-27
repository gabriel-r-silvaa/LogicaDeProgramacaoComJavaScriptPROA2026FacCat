const prompt = require('prompt-sync')({ sigint: true });

const idadePrimeiroHomem = parseInt(prompt('Idade do 1º homem: '));
const idadeSegundoHomem = parseInt(prompt('Idade do 2º homem: '));
const idadePrimeiraMulher = parseInt(prompt('Idade da 1ª mulher: '));
const idadeSegundaMulher = parseInt(prompt('Idade da 2ª mulher: '));

let homemMaisVelho, homemMaisNovo;
if (idadePrimeiroHomem > idadeSegundoHomem) {
  homemMaisVelho = idadePrimeiroHomem;
  homemMaisNovo = idadeSegundoHomem;
} else {
  homemMaisVelho = idadeSegundoHomem;
  homemMaisNovo = idadePrimeiroHomem;
}

let mulherMaisVelha, mulherMaisNova;
if (idadePrimeiraMulher > idadeSegundaMulher) {
  mulherMaisVelha = idadePrimeiraMulher;
  mulherMaisNova = idadeSegundaMulher;
} else {
  mulherMaisVelha = idadeSegundaMulher;
  mulherMaisNova = idadePrimeiraMulher;
}

const somaVelhoComNova = homemMaisVelho + mulherMaisNova;
const produtoNovoComVelha = homemMaisNovo * mulherMaisVelha;

console.log(`Soma (homem mais velho + mulher mais nova): ${somaVelhoComNova}`);
console.log(`Produto (homem mais novo * mulher mais velha): ${produtoNovoComVelha}`);
