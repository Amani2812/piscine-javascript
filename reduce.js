function fold(arr, func, accumulator = 0) {
  for (let i = 0; i < arr.length; i++) {
      accumulator = func(accumulator, arr[i])
  }
  return accumulator
}
function foldRight(arr, func, accumulator = 0) {
  for (let i = arr.length - 1; i >= 0; i--) {
      accumulator = func(accumulator, arr[i])
  }
  return accumulator
}
function reduce(arr, func, accumulator) {
  accumulator = typeof arr[0] === 'number' ? 0 : '';
  return fold(arr, func, accumulator)
}
function reduceRight(arr, func, accumulator) {
  accumulator = typeof arr[0] === 'number' ? 0 : '';
  return foldRight(arr, func, accumulator)
}