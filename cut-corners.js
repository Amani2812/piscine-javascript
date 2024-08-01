function round(num) {
  return num < 0 ? -floor(-num + 0.5) : floor(num + 0.5);
}

function ceil(num) {
  if (num === (num | 0)) return num;  // If the number is already an integer
  return num < 0 ? -(floor(-num)) : (floor(num) + 1);
}

function floor(num) {
  return num < 0 ? -Math.ceil(-num) : Math.floor(num);
}

function trunc(num) {
  return num < 0 ? -Math.floor(-num) : Math.floor(num);
}

const nums = [3.7, -3.7, 3.1, -3.1];

console.log(nums.map(round)); // [ 4, -4, 3, -3 ]
console.log(nums.map(floor)); // [ 3, -4, 3, -4 ]
console.log(nums.map(trunc)); // [ 3, -3, 3, -3 ]
console.log(nums.map(ceil));  // [ 4, -3, 4, -3 ]
