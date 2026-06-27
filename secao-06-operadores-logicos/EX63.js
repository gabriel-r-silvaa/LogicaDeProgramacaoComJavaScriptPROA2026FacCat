const prompt = require('prompt-sync')({ sigint: true });

const codigoFuncionario = prompt('Código do funcionário: ');
const anoNascimento = parseInt(prompt('Ano de nascimento: '));
const anoIngresso = parseInt(prompt('Ano de ingresso na empresa: '));
const anoAtual = new Date().getFullYear();

const idadeFuncionario = anoAtual - anoNascimento;
const tempoServico = anoAtual - anoIngresso;

console.log(`Idade: ${idadeFuncionario} anos`);
console.log(`Tempo de trabalho: ${tempoServico} anos`);

const podeAposentar =
  idadeFuncionario >= 65 ||
  tempoServico >= 30 ||
  (idadeFuncionario >= 60 && tempoServico >= 25);

if (podeAposentar) {
  console.log('Requerer aposentadoria');
} else {
  console.log('Não requerer aposentadoria');
}
