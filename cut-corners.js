function round(num) {
  return num < 0 ? -floor(-num + 0.5) : floor(num + 0.5);
}
function ceil(num) {
  if (num === (num | 0)) return num;  // If the number is already an integer
  return num < 0 ? -(floor(-num)) : (floor(num) + 1);
}
function floor(num) {
  return num < 0 ? -Math.ceil(-num) : Math.floor(num);
}
function trunc(num) {
  return num < 0 ? -Math.floor(-num) : Math.floor(num);
}
