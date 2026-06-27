const prompt = require('prompt-sync')({ sigint: true });

const temperaturaFahrenheit = parseFloat(prompt('Temperatura em Fahrenheit: '));
const temperaturaCelsius = 5 * (temperaturaFahrenheit - 32) / 9;

console.log(`${temperaturaFahrenheit}°F = ${temperaturaCelsius.toFixed(2)}°C`);
