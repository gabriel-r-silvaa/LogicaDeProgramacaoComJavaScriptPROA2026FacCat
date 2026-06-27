const prompt = require('prompt-sync')({ sigint: true });

const nomePessoa = prompt('Nome: ');
const alturaPessoa = parseFloat(prompt('Altura (m): '));
const sexoPessoa = prompt('Sexo (M/F): ').toUpperCase();

let pesoIdeal;
if (sexoPessoa === 'M') {
  pesoIdeal = (72.7 * alturaPessoa) - 58;
} else {
  pesoIdeal = (62.1 * alturaPessoa) - 44.7;
}

console.log(`Peso ideal de ${nomePessoa}: ${pesoIdeal.toFixed(2)} kg`);
