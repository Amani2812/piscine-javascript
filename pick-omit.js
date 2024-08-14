function pick(obj, key) {
    if (obj.hasOwnProperty(key)) {
        return { [key]: obj[key] };
    }
    return {};
}

function omit(obj, key) {
    return Object.keys(obj).reduce((acc, k) => {
        if (k !== key) {
            acc[k] = typeof obj[k] === 'object' ? omit(obj[k], key) : obj[k];
        }
        return acc;
    }, {});
}