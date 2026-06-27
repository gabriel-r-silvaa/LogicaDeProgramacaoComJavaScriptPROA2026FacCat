const prompt = require('prompt-sync')({ sigint: true });

const valorDigitado = parseFloat(prompt('Informe um valor: '));
const antecessorDoValor = valorDigitado - 1;

console.log(`Antecessor: ${antecessorDoValor}`);
