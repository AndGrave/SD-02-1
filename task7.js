// Refer to Task 7 in your Instructions to complete this task

let buzzWords = [
  "Fizz",
  "Buzz",
  "Woof",
  "Bark",
  "Awoo",
  "Bang",
  "Pop",
  "Zap"
];

let primes = [3, 5, 7, 11, 13, 17, 19, 23];
let seq = [];

for (let i = 1; i <= 105; i++) {
  let out = "";
  for (let j = 0; j < primes.length; j++) {
    if (i % primes[j] === 0) {
      out += buzzWords[j];
    }
  }
  seq.push(out || i);
}

console.log(seq);