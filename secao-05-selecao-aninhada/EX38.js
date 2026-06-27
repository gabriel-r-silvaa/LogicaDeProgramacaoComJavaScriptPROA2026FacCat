const prompt = require('prompt-sync')({ sigint: true });

let posicaoBaixa = parseFloat(prompt('Primeiro valor: '));
let posicaoMedia = parseFloat(prompt('Segundo valor: '));
let posicaoAlta = parseFloat(prompt('Terceiro valor: '));
let auxiliar;

if (posicaoBaixa > posicaoMedia) {
  auxiliar = posicaoBaixa;
  posicaoBaixa = posicaoMedia;
  posicaoMedia = auxiliar;
}

if (posicaoBaixa > posicaoAlta) {
  auxiliar = posicaoBaixa;
  posicaoBaixa = posicaoAlta;
  posicaoAlta = auxiliar;
}

if (posicaoMedia > posicaoAlta) {
  auxiliar = posicaoMedia;
  posicaoMedia = posicaoAlta;
  posicaoAlta = auxiliar;
}

console.log(`Ordem crescente: ${posicaoBaixa}, ${posicaoMedia}, ${posicaoAlta}`);
