const smalls = x / y < Number.MIN_VALUE
? Math.floor(x / y)
: 0;
console.log(smalls);
const biggie = x * y > Number.MAX_VALUE
? Math.floor(x * y)
: 0;
console.log(biggie);