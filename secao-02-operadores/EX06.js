const prompt = require('prompt-sync')({ sigint: true });

const baseRetangulo = parseFloat(prompt('Base do retângulo: '));
const alturaRetangulo = parseFloat(prompt('Altura do retângulo: '));
const areaRetangulo = baseRetangulo * alturaRetangulo;

console.log(`Área do retângulo: ${areaRetangulo.toFixed(2)}`);
