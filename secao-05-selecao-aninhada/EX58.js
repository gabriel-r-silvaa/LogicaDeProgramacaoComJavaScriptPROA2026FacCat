const prompt = require('prompt-sync')({ sigint: true });

const ladoUm = parseFloat(prompt('Lado A: '));
const ladoDois = parseFloat(prompt('Lado B: '));
const ladoTres = parseFloat(prompt('Lado C: '));

if (ladoUm === ladoDois && ladoDois === ladoTres) {
  console.log('Triângulo Equilátero');
} else if (ladoUm === ladoDois || ladoDois === ladoTres || ladoUm === ladoTres) {
  console.log('Triângulo Isósceles');
} else {
  console.log('Triângulo Escaleno');
}
