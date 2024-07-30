const first = (input) => { if (Array.isArray(input) || typeof input == 'string'){return input [0]}};
const last = (input) => { if (Array.isArray(input) || typeof input == 'string'){return input [input.length - 1]}};
const kiss = (input) => { if (Array.isArray(input) || typeof input == 'string'){const firstElement = input[0];const lastElement = input[input.length - 1]; return lastElement, firstElement}};
console.log(last('hello'))
console.log(first([1, 2, 3]))
console.log(kiss(['a', 'b', 'c']))