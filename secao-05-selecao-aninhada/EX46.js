const prompt = require('prompt-sync')({ sigint: true });

const CODIGO_VALIDO = 1234;
const SENHA_VALIDA = 9999;

const codigoDigitado = parseInt(prompt('Código de usuário: '));

if (codigoDigitado !== CODIGO_VALIDO) {
  console.log('Usuário inválido!');
} else {
  const senhaDigitada = parseInt(prompt('Senha: '));

  if (senhaDigitada !== SENHA_VALIDA) {
    console.log('Senha incorreta');
  } else {
    console.log('Acesso permitido');
  }
}
