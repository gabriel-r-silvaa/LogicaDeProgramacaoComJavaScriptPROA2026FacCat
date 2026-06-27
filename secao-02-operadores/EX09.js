const prompt = require('prompt-sync')({ sigint: true });

const ladoQuadrado = parseFloat(prompt('Medida do lado do quadrado: '));
const areaQuadrado = ladoQuadrado * ladoQuadrado;
const dobroDaArea = areaQuadrado * 2;

console.log(`Área do quadrado: ${areaQuadrado.toFixed(2)}`);
console.log(`Dobro da área: ${dobroDaArea.toFixed(2)}`);
