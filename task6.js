// Refer to Task 6 in your Instructions to complete this task

let seq = [];
for (let i = 1; i <= 105; i++) {
  let out = "";
  if (i % 3 === 0) out += "Fizz";
  if (i % 5 === 0) out += "Buzz";
  if (i % 7 === 0) out += "Woof";
  seq.push(out || i);
}

console.log(seq);