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
    if (b === 0) {
      throw new Error("Cannot divide by zero");
    }
    let result = 0;
    let absA = Math.abs(a);
    let absB = Math.abs(b);
    while (absA >= absB) {
      absA -= absB;
      result++;
    }
    if (a < 0 && b > 0 || a > 0 && b < 0) {
      result = -result;
    }
    return result;
  }
  
  function modulo(a, b) {
    if (b === 0) {
      throw new Error("Cannot calculate modulo by zero");
    }
    let result = Math.abs(a);
    let absB = Math.abs(b);
    while (result >= absB) {
      result -= absB;
    }
    if (a < 0) {
      result = -result;
    }
    return result;
  }