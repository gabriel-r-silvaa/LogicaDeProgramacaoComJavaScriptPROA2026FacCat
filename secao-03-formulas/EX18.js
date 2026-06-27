const prompt = require('prompt-sync')({ sigint: true });

const WATTS_POR_METRO_QUADRADO = 18;

const potenciaLampada = parseFloat(prompt('Potência da lâmpada (watts): '));
const larguraCamodo = parseFloat(prompt('Largura do cômodo (m): '));
const comprimentoCamodo = parseFloat(prompt('Comprimento do cômodo (m): '));

const areaCamodo = larguraCamodo * comprimentoCamodo;
const potenciaNecessaria = areaCamodo * WATTS_POR_METRO_QUADRADO;
const quantidadeLampadas = Math.ceil(potenciaNecessaria / potenciaLampada);

console.log(`Área: ${areaCamodo.toFixed(2)} m²`);
console.log(`Potência necessária: ${potenciaNecessaria.toFixed(2)} W`);
console.log(`Lâmpadas necessárias: ${quantidadeLampadas}`);
