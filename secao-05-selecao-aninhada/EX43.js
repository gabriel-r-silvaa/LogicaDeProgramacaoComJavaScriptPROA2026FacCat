const prompt = require('prompt-sync')({ sigint: true });

const PRECO_GASOLINA = 3.30;
const PRECO_ALCOOL = 2.90;

const litrosVendidos = parseFloat(prompt('Litros vendidos: '));
const tipoCombustivel = prompt('Tipo de combustível (A-álcool, G-gasolina): ').toUpperCase();

let precoUnitario;
let percentualDesconto;

if (tipoCombustivel === 'A') {
  precoUnitario = PRECO_ALCOOL;
  percentualDesconto = litrosVendidos <= 20 ? 0.03 : 0.05;
} else {
  precoUnitario = PRECO_GASOLINA;
  percentualDesconto = litrosVendidos <= 20 ? 0.04 : 0.06;
}

const valorBruto = litrosVendidos * precoUnitario;
const valorDesconto = valorBruto * percentualDesconto;
const valorFinalAbastecimento = valorBruto - valorDesconto;

console.log(`Valor a pagar: R$ ${valorFinalAbastecimento.toFixed(2)}`);
