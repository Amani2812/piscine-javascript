function round(x) {
  let decimal = x - Math.floor(x);
  if (decimal >= 0.5) {
    return Math.ceil(x);
  } else {
    return Math.floor(x);
  }
}
  
function myCeil(x) {
    let n = 0;
    while (n < x) {
      n++;
    }
    return n;
}
  
function myFloor(x) {
    let n = 0;
    while (n <= x) {
      n++;
    }
    return n - 1;
}
  
function trunc(x) {
    return x < 0 ? myCeil(x) : myFloor(x);
}

const numbers = [3.7, -3.7, 3.1, -3.1];
console.log(numbers.map(round));
console.log(numbers.map(myFloor));
console.log(numbers.map(trunc));
console.log(numbers.map(myCeil));