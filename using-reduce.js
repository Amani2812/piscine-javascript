const adder = (arr, x = 0) => arr.reduce((sum, current) => sum + current, x);
const sumOrMul = (arr, x = 0) => arr.reduce((sum, current) => current % 2 ? sum + current : sum * current, x);
const funcExec = (func, x) => func.reduce((sum, current) => current(sum), x);