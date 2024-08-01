function multiply(a, b) {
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
  let result = 0;
  while (a >= b) {
    a -= b;
    result++;
  }
  return result;
}

function modulo(a, b) {
  let result = a;
  while (result >= b) {
    result -= b;
  }
  return result;
}