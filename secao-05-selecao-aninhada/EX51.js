const prompt = require('prompt-sync')({ sigint: true });

const SENHA_DO_SISTEMA = 1234;

const senhaInformada = parseInt(prompt('Digite a senha: '));

if (senhaInformada === SENHA_DO_SISTEMA) {
  console.log('ACESSO PERMITIDO');
} else {
  console.log('ACESSO NEGADO');
}
