function filter(arr, func) {
return arr.reduce((res, item, i) => func(item, i, arr) ? [...res, item] : res, []);
}
function reject(arr, func) {
return filter(arr, (item, i, arr) => !func(item, i, arr));
}
function partition(arr, func) {
return [filter(arr, func), reject(arr, func)];
}