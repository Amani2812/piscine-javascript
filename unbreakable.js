function split(string, delimiter) {
    if (delimiter === undefined) {
        delimiter = /\s+/;
    }
    
    const result = [];
    let temp = '';

    for (let i = 0; i < string.length; i++) {
        if (delimiter instanceof RegExp && delimiter.test(string[i])) {
            if (temp) result.push(temp);
            temp = '';
        } else if (!(delimiter instanceof RegExp) && string.slice(i, i + delimiter.length) === delimiter) {
            if (temp) result.push(temp);
            temp = '';
            i += delimiter.length - 1;
        } else {
            temp += string[i];
        }
    }

    if (temp) result.push(temp);
    return result;
}
function join(array, delimiter = '') {
    let result = '';

    for (let i = 0; i < array.length; i++) {
        result += array[i];
        if (i < array.length - 1) {
            result += delimiter;
        }
    }

    return result;
}
