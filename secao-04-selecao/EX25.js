const prompt = require('prompt-sync')({ sigint: true });

const primeiraAvaliacao = parseFloat(prompt('1ª avaliação: '));
const segundaAvaliacao = parseFloat(prompt('2ª avaliação: '));
const mediaAritmetica = (primeiraAvaliacao + segundaAvaliacao) / 2;

if (mediaAritmetica >= 6.0) {
  console.log('Você foi aprovado!');
} else {
  console.log('Você NÃO foi aprovado.');
}

console.log(`Média: ${mediaAritmetica.toFixed(2)}`);
