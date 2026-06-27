const prompt = require('prompt-sync')({ sigint: true });

const comprimentoPistaMetros = parseFloat(prompt('Comprimento da pista (metros): '));
const totalVoltasGP = parseInt(prompt('Total de voltas no GP: '));
const quantidadeReabastecimentos = parseInt(prompt('Número de reabastecimentos: '));
const consumoKmL = parseFloat(prompt('Consumo do carro (Km/L): '));

const segmentosDeVolta = quantidadeReabastecimentos + 1;
const voltasAtePrimeiroAbast = totalVoltasGP / segmentosDeVolta;
const distanciaPrimeiroSegmento = (comprimentoPistaMetros / 1000) * voltasAtePrimeiroAbast;
const litrosMinimosNecessarios = distanciaPrimeiroSegmento / consumoKmL;

console.log(`Voltas até o 1º reabastecimento: ${voltasAtePrimeiroAbast}`);
console.log(`Litros mínimos necessários: ${litrosMinimosNecessarios.toFixed(2)} L`);
