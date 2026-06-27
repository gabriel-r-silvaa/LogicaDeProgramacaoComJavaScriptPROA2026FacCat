const prompt = require('prompt-sync')({ sigint: true });

const anoAtual = parseInt(prompt('Ano atual: '));
const anoNascimento = parseInt(prompt('Ano de nascimento: '));
const idadeCalculada = anoAtual - anoNascimento;

if (idadeCalculada >= 18) {
  console.log(`Com ${idadeCalculada} anos, PODERÁ votar este ano.`);
} else {
  console.log(`Com ${idadeCalculada} anos, NÃO poderá votar este ano.`);
}
