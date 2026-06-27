const prompt = require('prompt-sync')({ sigint: true });

const MARGEM_DISTRIBUIDOR = 0.28;
const ALIQUOTA_IMPOSTOS = 0.45;

const custoFabrica = parseFloat(prompt('Custo de fábrica: R$ '));
const margemDistribuidor = custoFabrica * MARGEM_DISTRIBUIDOR;
const encargosImpostos = custoFabrica * ALIQUOTA_IMPOSTOS;
const precoFinalConsumidor = custoFabrica + margemDistribuidor + encargosImpostos;

console.log(`Custo final ao consumidor: R$ ${precoFinalConsumidor.toFixed(2)}`);
