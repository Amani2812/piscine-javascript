function pick(obj, keys) {
    if (!Array.isArray(keys)) {
        keys = [keys];
    }
    return keys.reduce((acc, key) => {
        if (obj.hasOwnProperty(key)) {
            acc[key] = obj[key];
        }
        return acc;
    }, {});
}

function omit(obj, keys) {
    if (!Array.isArray(keys)) {
        keys = [keys];
    }
    return Object.keys(obj).reduce((acc, k) => {
        if (!keys.includes(k)) {
            acc[k] = typeof obj[k] === 'object' ? omit(obj[k], keys) : obj[k];
        }
        return acc;
    }, {});
}