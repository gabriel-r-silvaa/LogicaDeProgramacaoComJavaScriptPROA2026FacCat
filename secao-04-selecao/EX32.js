const prompt = require('prompt-sync')({ sigint: true });

const salarioFixo = parseFloat(prompt('Salário fixo: R$ '));
const totalVendas = parseFloat(prompt('Valor total das vendas: R$ '));

let comissaoTotal;
if (totalVendas <= 1500) {
  comissaoTotal = totalVendas * 0.03;
} else {
  comissaoTotal = 1500 * 0.03 + (totalVendas - 1500) * 0.05;
}

const salarioTotal = salarioFixo + comissaoTotal;

console.log(`Comissão: R$ ${comissaoTotal.toFixed(2)}`);
console.log(`Salário total: R$ ${salarioTotal.toFixed(2)}`);
