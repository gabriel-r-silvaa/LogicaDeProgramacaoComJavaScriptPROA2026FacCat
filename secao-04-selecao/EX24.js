const prompt = require('prompt-sync')({ sigint: true });

const quantidadeMacas = parseInt(prompt('Quantidade de maçãs compradas: '));

let custoTotal;
if (quantidadeMacas < 12) {
  custoTotal = quantidadeMacas * 1.30;
} else {
  custoTotal = quantidadeMacas * 1.00;
}

console.log(`Custo total: R$ ${custoTotal.toFixed(2)}`);
