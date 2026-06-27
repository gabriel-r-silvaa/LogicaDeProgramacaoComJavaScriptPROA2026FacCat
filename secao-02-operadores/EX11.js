const prompt = require('prompt-sync')({ sigint: true });

const totalEleitores = parseInt(prompt('Total de eleitores: '));
const votosBrancos = parseInt(prompt('Votos brancos: '));
const votosNulos = parseInt(prompt('Votos nulos: '));
const votosValidos = parseInt(prompt('Votos válidos: '));

const percentualBrancos = (votosBrancos / totalEleitores) * 100;
const percentualNulos = (votosNulos / totalEleitores) * 100;
const percentualValidos = (votosValidos / totalEleitores) * 100;

console.log(`Brancos: ${percentualBrancos.toFixed(2)}%`);
console.log(`Nulos: ${percentualNulos.toFixed(2)}%`);
console.log(`Válidos: ${percentualValidos.toFixed(2)}%`);
