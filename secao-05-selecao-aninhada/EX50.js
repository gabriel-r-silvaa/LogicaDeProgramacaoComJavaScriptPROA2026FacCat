const prompt = require('prompt-sync')({ sigint: true });

const primeiraAvaliacao = parseFloat(prompt('Nota da 1ª avaliação: '));
const segundaAvaliacao = parseFloat(prompt('Nota da 2ª avaliação: '));
const mediaSemestral = (primeiraAvaliacao + segundaAvaliacao) / 2;

console.log(`Média semestral: ${mediaSemestral.toFixed(2)}`);

if (mediaSemestral >= 6.0) {
  console.log('PARABÉNS! Você foi aprovado!');
} else {
  console.log('Você foi REPROVADO! Estude mais...');
}
