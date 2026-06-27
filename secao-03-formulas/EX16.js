const prompt = require('prompt-sync')({ sigint: true });

const primeiraNota = parseFloat(prompt('Nota 1 (peso 2): '));
const segundaNota = parseFloat(prompt('Nota 2 (peso 3): '));
const terceiraNota = parseFloat(prompt('Nota 3 (peso 5): '));
const mediaPonderada = (primeiraNota * 2 + segundaNota * 3 + terceiraNota * 5) / 10;

console.log(`Média final: ${mediaPonderada.toFixed(2)}`);
