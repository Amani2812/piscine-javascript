function round(int) {
  let neg = int < 0;
  let absInt = Math.abs(int);
  let rounded = absInt - Math.floor(absInt) < 0.5 ? Math.floor(absInt) : Math.ceil(absInt);
  return neg ? -rounded : rounded;
}

function floor(int) {
  let neg = int < 0;
  let absInt = Math.abs(int);
  let floored = Math.floor(absInt);
  return neg ? -floored - 1 : floored;
}

function ceil(int) {
  let neg = int < 0;
  let absInt = Math.abs(int);
  let ceiled = Math.ceil(absInt);
  return neg ? -ceiled : ceiled;
}

function trunc(int) {
  let neg = int < 0;
  let absInt = Math.abs(int);
  let truncated = Math.floor(absInt);
  return neg ? -truncated : truncated;
}
