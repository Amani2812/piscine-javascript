function pick(obj, arr) {
    return arr.reduce((acc, key) => {
        if (obj.hasOwnProperty(key)) {
            acc[key] = obj[key];
        }
        return acc;
    }, {});
}
function omit(obj, str) {
    return Object.keys(obj).reduce((acc, key) => {
        if (key !== str) {
            acc[key] = typeof obj[key] === 'object' ? omit(obj[key], str) : obj[key];
        }
        return acc;
    }, {});
}