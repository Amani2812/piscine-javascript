function flat(arr, depth = 1) {
    return !Array.isArray(arr) || depth < 1 
        ? arr 
        : arr.reduce((acc, cur) => acc.concat(flat(cur, depth - 1)), []);
}
