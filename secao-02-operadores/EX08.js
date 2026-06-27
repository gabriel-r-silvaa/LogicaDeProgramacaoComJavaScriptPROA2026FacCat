const prompt = require('prompt-sync')({ sigint: true });

const medidaEmMetros = parseFloat(prompt('Medida em metros: '));
const medidaEmCentimetros = medidaEmMetros * 100;

console.log(`${medidaEmMetros}m = ${medidaEmCentimetros}cm`);
