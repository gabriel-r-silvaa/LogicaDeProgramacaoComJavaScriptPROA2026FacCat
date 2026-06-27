const prompt = require('prompt-sync')({ sigint: true });

const ladoA = parseFloat(prompt('Lado a: '));
const ladoB = parseFloat(prompt('Lado b: '));
const ladoC = parseFloat(prompt('Lado c: '));

let mensagem;

if (ladoA < ladoB + ladoC && ladoB < ladoA + ladoC && ladoC < ladoA + ladoB) {
  if (ladoA === ladoB && ladoB === ladoC) {
    mensagem = 'Triângulo Equilátero';
  } else if (ladoA === ladoB || ladoB === ladoC || ladoA === ladoC) {
    mensagem = 'Triângulo Isósceles';
  } else {
    mensagem = 'Triângulo Escaleno';
  }
} else {
  mensagem = 'Não é possível formar um triângulo';
}

console.log(mensagem);
