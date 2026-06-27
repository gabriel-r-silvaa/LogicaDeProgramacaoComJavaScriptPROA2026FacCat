const prompt = require('prompt-sync')({ sigint: true });

const valorLido = parseFloat(prompt('Informe um valor: '));

if (valorLido > 10) {
  console.log('É MAIOR QUE 10!');
} else {
  console.log('NÃO É MAIOR QUE 10!');
}
