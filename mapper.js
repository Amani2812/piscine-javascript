function map(arr, func) {
    return Array.from({ length: arr.length }, (_, i) => func(arr[i], i, arr));
}

function flatMap(arr, func) {
    return arr.reduce((acc, curr, i) => acc.concat(func(curr, i, arr)), []);
} 