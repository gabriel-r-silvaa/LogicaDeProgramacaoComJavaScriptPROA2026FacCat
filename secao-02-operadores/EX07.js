const prompt = require('prompt-sync')({ sigint: true });

const anosVividos = parseInt(prompt('Anos: '));
const mesesVividos = parseInt(prompt('Meses: '));
const diasVividos = parseInt(prompt('Dias: '));
const totalDiasVividos = (anosVividos * 365) + (mesesVividos * 30) + diasVividos;

console.log(`Total de dias vividos: ${totalDiasVividos} dias`);
