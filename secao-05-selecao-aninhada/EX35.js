const prompt = require('prompt-sync')({ sigint: true });

const valorLido = parseFloat(prompt('Informe um valor: '));

if (valorLido > 0) {
  console.log('Positivo');
} else if (valorLido < 0) {
  console.log('Negativo');
} else {
  console.log('Zero');
}
