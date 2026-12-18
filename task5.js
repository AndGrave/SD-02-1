// Refer to Task 5 in your Instructions to complete this task
const prompt = require("prompt-sync")();
let mode = prompt("'cantidad' o 'linea': ");
let num = Number(prompt("Numero: "));

function rule(n) {
  let out = (n % 3 ? "" : "Fizz") + (n % 5 ? "" : "Buzz") + (n % 7 ? "" : "Woof");
  return out || n;
}

if (mode === "linea") console.log(rule(num));
else for (let i = 1; i <= num; i++) console.log(rule(i));