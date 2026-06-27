const prompt = require('prompt-sync')({ sigint: true });

const ladoA = parseFloat(prompt('Lado A: '));
const ladoB = parseFloat(prompt('Lado B: '));
const ladoC = parseFloat(prompt('Lado C: '));

if (ladoA < ladoB + ladoC && ladoB < ladoA + ladoC && ladoC < ladoA + ladoB) {
  console.log('Forma um triângulo!');
} else {
  console.log('Não forma um triângulo.');
}
