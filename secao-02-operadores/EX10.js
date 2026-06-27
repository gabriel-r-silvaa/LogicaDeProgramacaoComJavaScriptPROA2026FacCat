const prompt = require('prompt-sync')({ sigint: true });

const remuneracaoPorHora = parseFloat(prompt('Salário por hora: R$ '));
const horasTrabalhadasMes = parseFloat(prompt('Horas trabalhadas no mês: '));
const salarioMensal = remuneracaoPorHora * horasTrabalhadasMes;

console.log(`Salário do mês: R$ ${salarioMensal.toFixed(2)}`);
