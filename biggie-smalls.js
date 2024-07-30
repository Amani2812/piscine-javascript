const smalls = (num1 / num2 >= Number.MIN_VALUE)
? Math.floor(num1 / num2)
: 0;
console.log(smalls);
const biggie = (num1 * num2 <= Number.MAX_VALUE)
? Math.floor(num1 * num2)
: 0;
console.log(biggie);
