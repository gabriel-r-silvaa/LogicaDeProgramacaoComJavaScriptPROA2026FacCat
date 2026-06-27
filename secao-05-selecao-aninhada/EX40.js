const prompt = require('prompt-sync')({ sigint: true });

const nomePrimeiroTime = prompt('Nome do 1º time: ');
const nomeSegundoTime = prompt('Nome do 2º time: ');
const golsPrimeiroTime = parseInt(prompt(`Gols do ${nomePrimeiroTime}: `));
const golsSegundoTime = parseInt(prompt(`Gols do ${nomeSegundoTime}: `));

if (golsPrimeiroTime > golsSegundoTime) {
  console.log(`Vencedor: ${nomePrimeiroTime}`);
} else if (golsSegundoTime > golsPrimeiroTime) {
  console.log(`Vencedor: ${nomeSegundoTime}`);
} else {
  console.log('EMPATE');
}
