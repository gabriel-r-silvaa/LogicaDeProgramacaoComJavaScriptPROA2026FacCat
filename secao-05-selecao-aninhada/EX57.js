const prompt = require('prompt-sync')({ sigint: true });

let posicaoAlta = parseFloat(prompt('Primeiro valor: '));
let posicaoMedia = parseFloat(prompt('Segundo valor: '));
let posicaoBaixa = parseFloat(prompt('Terceiro valor: '));
let auxiliar;

if (posicaoAlta < posicaoMedia) {
  auxiliar = posicaoAlta;
  posicaoAlta = posicaoMedia;
  posicaoMedia = auxiliar;
}

if (posicaoAlta < posicaoBaixa) {
  auxiliar = posicaoAlta;
  posicaoAlta = posicaoBaixa;
  posicaoBaixa = auxiliar;
}

if (posicaoMedia < posicaoBaixa) {
  auxiliar = posicaoMedia;
  posicaoMedia = posicaoBaixa;
  posicaoBaixa = auxiliar;
}

console.log(`Ordem decrescente: ${posicaoAlta}, ${posicaoMedia}, ${posicaoBaixa}`);
