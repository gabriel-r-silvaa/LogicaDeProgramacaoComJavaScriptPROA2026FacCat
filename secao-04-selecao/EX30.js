const prompt = require('prompt-sync')({ sigint: true });

const HORAS_SEMANAIS_NORMAIS = 40;
const SEMANAS_POR_MES = 4;
const LIMITE_HORAS_NORMAIS = HORAS_SEMANAIS_NORMAIS * SEMANAS_POR_MES;

const horasTrabalhadasMes = parseFloat(prompt('Horas trabalhadas no mês: '));
const valorHoraNormal = parseFloat(prompt('Salário por hora: R$ '));

let salarioTotal;
if (horasTrabalhadasMes <= LIMITE_HORAS_NORMAIS) {
  salarioTotal = horasTrabalhadasMes * valorHoraNormal;
} else {
  const horasExcedentes = horasTrabalhadasMes - LIMITE_HORAS_NORMAIS;
  const valorHoraExtra = valorHoraNormal * 1.5;
  salarioTotal = LIMITE_HORAS_NORMAIS * valorHoraNormal + horasExcedentes * valorHoraExtra;
}

console.log(`Salário total: R$ ${salarioTotal.toFixed(2)}`);
