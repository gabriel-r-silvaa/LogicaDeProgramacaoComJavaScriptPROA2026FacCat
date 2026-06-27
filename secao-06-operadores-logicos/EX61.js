const prompt = require('prompt-sync')({ sigint: true });

const nomeProduto = prompt('Descrição do produto: ');
const quantidadeAdquirida = parseInt(prompt('Quantidade adquirida: '));
const precoUnitario = parseFloat(prompt('Preço unitário: R$ '));

const valorBruto = quantidadeAdquirida * precoUnitario;

let percentualDesconto;
if (quantidadeAdquirida <= 5) {
  percentualDesconto = 0.02;
} else if (quantidadeAdquirida <= 10) {
  percentualDesconto = 0.03;
} else {
  percentualDesconto = 0.05;
}

const valorDesconto = valorBruto * percentualDesconto;
const totalAPagar = valorBruto - valorDesconto;

console.log(`Produto: ${nomeProduto}`);
console.log(`Total: R$ ${valorBruto.toFixed(2)}`);
console.log(`Desconto (${percentualDesconto * 100}%): R$ ${valorDesconto.toFixed(2)}`);
console.log(`Total a pagar: R$ ${totalAPagar.toFixed(2)}`);
