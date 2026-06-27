let prateleiraPrimeira = 10;
let prateleiraSgunda = 20;

const deposito = prateleiraPrimeira;
prateleiraPrimeira = prateleiraSgunda;
prateleiraSgunda = deposito;

console.log(`A: ${prateleiraPrimeira}`);
console.log(`B: ${prateleiraSgunda}`);
