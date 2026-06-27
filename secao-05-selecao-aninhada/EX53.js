const prompt = require('prompt-sync')({ sigint: true });

const numeroPositivo = parseInt(prompt('Número inteiro positivo: '));

if (numeroPositivo % 2 === 0) {
  console.log(`${numeroPositivo} é PAR`);
} else {
  console.log(`${numeroPositivo} é ÍMPAR`);
}
