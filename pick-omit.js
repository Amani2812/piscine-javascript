function pick(obj, keys) {
    return keys.reduce((acc, key) => {
        if (obj.hasOwnProperty(key)) {
            acc[key] = obj[key];
        }
        return acc;
    }, {});
}
function omit(obj, key) {
    return Object.keys(obj).reduce((acc, k) => {
        if (k !== key) {
            acc[k] = typeof obj[k] === 'object' ? omit(obj[k], key) : obj[k];
        }
        return acc;
    }, {});
}