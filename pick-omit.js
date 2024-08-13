function pick(obj, str) {
    return obj[str] || '';
}

function omit(obj, str) {
    return { ...Object.keys(obj).reduce((acc, key) => key !== str ? { ...acc, [key]: obj[key] } : acc, {}) };
}