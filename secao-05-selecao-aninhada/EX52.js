const prompt = require('prompt-sync')({ sigint: true });

const alturaPessoa = parseFloat(prompt('Altura (m): '));
const codigoSexo = parseInt(prompt('Sexo (1-feminino, 2-masculino): '));

let pesoIdeal;
if (codigoSexo === 2) {
  pesoIdeal = (72.7 * alturaPessoa) - 58;
} else {
  pesoIdeal = (62.1 * alturaPessoa) - 44.7;
}

console.log(`Peso ideal: ${pesoIdeal.toFixed(2)} kg`);
