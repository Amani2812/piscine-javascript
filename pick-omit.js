function pick(obj, str) {
    return obj[str] || '';
}
function omit(obj, str) {
    return Object.keys(obj).reduce((acc, key) => {
        if (key !== str) {
            acc[key] = typeof obj[key] === 'object' ? omit(obj[key], str) : obj[key];
        }
        return acc;
    }, {});
}