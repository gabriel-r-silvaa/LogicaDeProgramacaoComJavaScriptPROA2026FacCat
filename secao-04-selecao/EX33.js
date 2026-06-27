const prompt = require('prompt-sync')({ sigint: true });

const numeroConta = prompt('Número da conta: ');
const saldoAnterior = parseFloat(prompt('Saldo: R$ '));
const valorDebito = parseFloat(prompt('Débito: R$ '));
const valorCredito = parseFloat(prompt('Crédito: R$ '));

const saldoAtualizado = saldoAnterior - valorDebito + valorCredito;

console.log(`Conta: ${numeroConta}`);
console.log(`Saldo atual: R$ ${saldoAtualizado.toFixed(2)}`);

if (saldoAtualizado >= 0) {
  console.log('Saldo Positivo');
} else {
  console.log('Saldo Negativo');
}
