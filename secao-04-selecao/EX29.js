const prompt = require('prompt-sync')({ sigint: true });

const horaInicio = parseInt(prompt('Hora de início do jogo: '));
const horaFim = parseInt(prompt('Hora de fim do jogo: '));

let duracaoPartida;
if (horaFim >= horaInicio) {
  duracaoPartida = horaFim - horaInicio;
} else {
  duracaoPartida = 24 - horaInicio + horaFim;
}

console.log(`Duração da partida: ${duracaoPartida} hora(s)`);
