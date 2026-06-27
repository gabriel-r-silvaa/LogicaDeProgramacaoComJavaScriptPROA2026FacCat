const prompt = require('prompt-sync')({ sigint: true });

const PRECO_COMBUSTIVEL = 2.90;

const odometroInicioDia = parseFloat(prompt('Odômetro início do dia (Km): '));
const odometroFimDia = parseFloat(prompt('Odômetro fim do dia (Km): '));
const litrosConsumidos = parseFloat(prompt('Litros de combustível gastos: '));
const receitaPassageiros = parseFloat(prompt('Valor total recebido dos passageiros: R$ '));

const quilometragemDia = odometroFimDia - odometroInicioDia;
const mediaConsumoKml = quilometragemDia / litrosConsumidos;
const gastoCombustivel = litrosConsumidos * PRECO_COMBUSTIVEL;
const lucroLiquidoDia = receitaPassageiros - gastoCombustivel;

console.log(`Média de consumo: ${mediaConsumoKml.toFixed(2)} km/L`);
console.log(`Lucro líquido do dia: R$ ${lucroLiquidoDia.toFixed(2)}`);
