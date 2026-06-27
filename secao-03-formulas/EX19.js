const prompt = require('prompt-sync')({ sigint: true });

const AREA_POR_CAIXA = 1.5;

const comprimentoCozinha = parseFloat(prompt('Comprimento da cozinha (m): '));
const larguraCozinha = parseFloat(prompt('Largura da cozinha (m): '));
const alturaCozinha = parseFloat(prompt('Altura da cozinha (m): '));

const areaParedes = 2 * (comprimentoCozinha + larguraCozinha) * alturaCozinha;
const caixasNecessarias = Math.ceil(areaParedes / AREA_POR_CAIXA);

console.log(`Área total das paredes: ${areaParedes.toFixed(2)} m²`);
console.log(`Caixas de azulejos necessárias: ${caixasNecessarias}`);
