function split(str, separator) {
    if (typeof str !== 'string') {
        throw new TypeError('First argument must be a string');
    }
    const result = [];
    let currentPart = '';
    if (separator === '') {
        for (let i = 0; i < str.length; i++) {
            result.push(str[i]);
        }
        return result;
    }
    for (let i = 0; i < str.length; i++) {
        if (str.substring(i, i + separator.length) === separator) {
            result.push(currentPart);
            currentPart = '';
            i += separator.length - 1;
        } else {
            currentPart += str[i];
        }
    }
    result.push(currentPart);
    return result;
}

function join(arr, separator) {
    if (!Array.isArray(arr)) {
        throw new TypeError('First argument must be an array');
    }
    let result = '';
    for (let i = 0; i < arr.length; i++) {
        result += arr[i];
        if (i < arr.length - 1) {
            result += separator;
        }
    }
    return result;
}