const prompt = require('prompt-sync')({ sigint: true });

const primeiraAvaliacao = parseFloat(prompt('Nota da 1ª avaliação: '));
const segundaAvaliacao = parseFloat(prompt('Nota da 2ª avaliação: '));
const notaOptativa = parseFloat(prompt('Nota da avaliação optativa (-1 se não fez): '));

let notaUm = primeiraAvaliacao;
let notaDois = segundaAvaliacao;

if (notaOptativa !== -1) {
  if (notaUm < notaDois) {
    notaUm = notaOptativa;
  } else {
    notaDois = notaOptativa;
  }
}

const mediaSemestral = (notaUm + notaDois) / 2;

console.log(`Média semestral: ${mediaSemestral.toFixed(2)}`);

if (mediaSemestral >= 6.0) {
  console.log('Aprovado');
} else if (mediaSemestral < 3.0) {
  console.log('Reprovado');
} else {
  console.log('Em exame');
}
