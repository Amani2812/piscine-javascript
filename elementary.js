function multiply(a, b) {
  if (a === 0 || b === 0) {
    return 0;
  }
  let result = 0;
  for (let i = 0; i < Math.abs(a); i++) {
    result += Math.abs(b);
  }
  if (a < 0 && b > 0 || a > 0 && b < 0) {
    result = -result;
  }
  return result;
}

function divide(a, b) {
  if (b === 0) {
    throw new Error('DivideByZeroError');
  }
  let result = 0;
  while (a >= b) {
    a -= b;
    result++;
  }
  return result;
}

function modulo(a, b) {
  if (b === 0) {
    throw new Error('DivideByZeroError');
  }
  let result = a;
  while (result >= b) {
    result -= b;
  }
  return result;
}