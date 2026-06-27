const prompt = require('prompt-sync')({ sigint: true });

const quantidadeLados = parseInt(prompt('Número de lados do polígono: '));
const medidaLado = parseFloat(prompt('Medida do lado (cm): '));

if (quantidadeLados < 3) {
  console.log("NÃO É UM POLÍGONO");
} else if (quantidadeLados === 3) {
  const perimetroTriangulo = 3 * medidaLado;
  console.log(`TRIÂNGULO | Perímetro: ${perimetroTriangulo.toFixed(2)} cm`);
} else if (quantidadeLados === 4) {
  const areaQuadrado = medidaLado * medidaLado;
  console.log(`QUADRADO | Área: ${areaQuadrado.toFixed(2)} cm²`);
} else if (quantidadeLados === 5) {
  console.log('PENTÁGONO');
} else {
  console.log('POLÍGONO NÃO IDENTIFICADO');
}
