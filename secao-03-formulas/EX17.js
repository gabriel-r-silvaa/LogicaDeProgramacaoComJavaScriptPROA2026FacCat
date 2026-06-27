const prompt = require('prompt-sync')({ sigint: true });

const PI = 3.14159265358979;

const raioCirculo = parseFloat(prompt('Raio do círculo: '));
const areaCirculo = PI * raioCirculo ** 2;

console.log(`Área do círculo: ${areaCirculo.toFixed(4)}`);
