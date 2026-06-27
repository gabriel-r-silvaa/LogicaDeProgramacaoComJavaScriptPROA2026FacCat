const prompt = require('prompt-sync')({ sigint: true });

const valorX = parseFloat(prompt('X: '));
const valorY = parseFloat(prompt('Y: '));
const resultadoZ = (valorX * valorY) + 5;

let categoriaResposta;
if (resultadoZ <= 0) {
  categoriaResposta = 'A';
} else if (resultadoZ <= 100) {
  categoriaResposta = 'B';
} else {
  categoriaResposta = 'C';
}

console.log(`Z: ${resultadoZ} | Resposta: ${categoriaResposta}`);
