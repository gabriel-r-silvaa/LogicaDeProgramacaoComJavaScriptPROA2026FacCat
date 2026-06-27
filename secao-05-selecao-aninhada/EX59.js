const prompt = require('prompt-sync')({ sigint: true });

const anguloUm = parseFloat(prompt('Ângulo 1 (graus): '));
const anguloDois = parseFloat(prompt('Ângulo 2 (graus): '));
const anguloTres = parseFloat(prompt('Ângulo 3 (graus): '));

if (anguloUm === 90 || anguloDois === 90 || anguloTres === 90) {
  console.log('Triângulo Retângulo');
} else if (anguloUm > 90 || anguloDois > 90 || anguloTres > 90) {
  console.log('Triângulo Obtusângulo');
} else {
  console.log('Triângulo Acutângulo');
}
