const prompt = require('prompt-sync')({ sigint: true });

const quilosDeMorego = parseFloat(prompt('Kg de morango: '));
const quilosDeMaca = parseFloat(prompt('Kg de maçã: '));

let custoMorango;
if (quilosDeMorego <= 5) {
  custoMorango = quilosDeMorego * 2.50;
} else {
  custoMorango = quilosDeMorego * 2.20;
}

let custoMaca;
if (quilosDeMaca <= 5) {
  custoMaca = quilosDeMaca * 1.80;
} else {
  custoMaca = quilosDeMaca * 1.50;
}

let totalCompra = custoMorango + custoMaca;
const pesoTotalCompra = quilosDeMorego + quilosDeMaca;

if (pesoTotalCompra > 8 || totalCompra > 25) {
  totalCompra = totalCompra * 0.90;
}

console.log(`Total a pagar: R$ ${totalCompra.toFixed(2)}`);
