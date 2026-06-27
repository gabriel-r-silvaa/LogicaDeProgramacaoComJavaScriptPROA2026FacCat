const prompt = require('prompt-sync')({ sigint: true });

const estoqueAtual = parseInt(prompt('Quantidade atual em estoque: '));
const estoqueMaximo = parseInt(prompt('Quantidade máxima em estoque: '));
const estoqueMinimo = parseInt(prompt('Quantidade mínima em estoque: '));

const quantidadeMedia = (estoqueMaximo + estoqueMinimo) / 2;

console.log(`Quantidade média: ${quantidadeMedia}`);

if (estoqueAtual >= quantidadeMedia) {
  console.log('Não efetuar compra');
} else {
  console.log('Efetuar compra');
}
