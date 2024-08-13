function invert(obj) {
    if (typeof obj === 'object') {
        if (Array.isArray(obj)) {
            return obj.map(invert);
            } else {
                return Object.keys(obj).reduce((acc, key) => {
                    acc[key] = invert(obj[key]);
                    return acc;
                }, {});
            }
        } else {
            return obj;
        }

}