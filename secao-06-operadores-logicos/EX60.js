const verdadeiroA = true;
const verdadeiroB = true;
const falsoC = false;

const resultadoExpressaoA = verdadeiroA || (falsoC && !verdadeiroB);
const resultadoExpressaoB = (verdadeiroA || verdadeiroB) && (verdadeiroA && falsoC);

console.log(`A=V, B=V, C=F`);
console.log(`a) A ou C e não B: ${resultadoExpressaoA ? 'Verdadeiro' : 'Falso'}`);
console.log(`b) (A ou B) e (A e C): ${resultadoExpressaoB ? 'Verdadeiro' : 'Falso'}`);
