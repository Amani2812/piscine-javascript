function round(num) {
  return num < 0 ? -floor(-num + 0.5) : floor(num + 0.5);
}

function ceil(num) {
  return (num === Math.floor(num)) ? num : (num < 0 ? -Math.floor(-num) : Math.floor(num) + 1);
}

function floor(num) {
  return num < 0 ? -Math.ceil(-num) : Math.floor(num);
}

function trunc(num) {
  return num < 0 ? -Math.floor(-num) : Math.floor(num);
}