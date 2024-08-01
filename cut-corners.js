function round(x) {
  let decimal = x - myFloor(x);
  if (decimal >= 0.5) {
    return myCeil(x);
  } else {
    return myFloor(x);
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
    if (x < 0) {
      while (n > x) {
        n--;
      }
      return n;
    } else {
      while (n <= x) {
        n++;
      }
      return n - 1;
    }
}
  
function trunc(x) {
    return x < 0 ? myCeil(x) : myFloor(x);
}

const numbers = [3.7, -3.7, 3.1, -3.1];
console.log(numbers.map(round));
console.log(numbers.map(myFloor));
console.log(numbers.map(trunc));
console.log(numbers.map(myCeil));