function round(x) {
    if (x >= 0) {
      return myFloor(x + 0.5);
    } else {
      return myCeil(x - 0.5);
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