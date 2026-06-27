const prompt = require('prompt-sync')({ sigint: true });

const quantidadeVeiculosVendidos = parseInt(prompt('Carros vendidos no mês: '));
const valorTotalVendas = parseFloat(prompt('Valor total das vendas: R$ '));
const salarioFixoMensal = parseFloat(prompt('Salário fixo: R$ '));
const bonificacaoPorVeiculo = parseFloat(prompt('Valor recebido por carro vendido: R$ '));

const comissaoUnitaria = quantidadeVeiculosVendidos * bonificacaoPorVeiculo;
const bonificacaoPercentual = valorTotalVendas * 0.05;
const salarioFinalVendedor = salarioFixoMensal + comissaoUnitaria + bonificacaoPercentual;

console.log(`Salário final: R$ ${salarioFinalVendedor.toFixed(2)}`);
