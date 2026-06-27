const prompt = require('prompt-sync')({ sigint: true });

const notaPrimeiraVerificacao = parseFloat(prompt('Nota da 1ª verificação: '));
const notaSegundaVerificacao = parseFloat(prompt('Nota da 2ª verificação: '));
const notaTerceiraVerificacao = parseFloat(prompt('Nota da 3ª verificação: '));
const mediaExercicios = parseFloat(prompt('Média dos exercícios: '));

const mediaAproveitamento = (
  notaPrimeiraVerificacao +
  notaSegundaVerificacao * 2 +
  notaTerceiraVerificacao * 3 +
  mediaExercicios
) / 7;

let conceito;
if (mediaAproveitamento >= 9.0) {
  conceito = 'A';
} else if (mediaAproveitamento >= 7.5) {
  conceito = 'B';
} else if (mediaAproveitamento >= 6.0) {
  conceito = 'C';
} else {
  conceito = 'D';
}

console.log(`Média de aproveitamento: ${mediaAproveitamento.toFixed(2)}`);
console.log(`Conceito: ${conceito}`);
