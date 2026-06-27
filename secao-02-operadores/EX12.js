const prompt = require('prompt-sync')({ sigint: true });

const salarioAtual = parseFloat(prompt('Salário atual: R$ '));
const percentualReajuste = parseFloat(prompt('Percentual de reajuste (%): '));
const incrementoSalarial = salarioAtual * (percentualReajuste / 100);
const novoSalario = salarioAtual + incrementoSalarial;

console.log(`Novo salário: R$ ${novoSalario.toFixed(2)}`);
