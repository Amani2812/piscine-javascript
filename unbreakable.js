function split(string, delimiter) {
    let result = [];
    let temp = '';
    if (delimiter === undefined) {
        delimiter = /\s+/;
    }
    if (delimiter instanceof RegExp) {
        let match;
        let lastIndex = 0;
        while ((match = delimiter.exec(string)) !== null) {
            result.push(string.slice(lastIndex, match.index));
            lastIndex = match.index + match[0].length;
        }
        result.push(string.slice(lastIndex));
    } else {
        for (let i = 0; i < string.length; i++) {
            if (string.slice(i, i + delimiter.length) === delimiter) {
                result.push(temp);
                temp = '';
                i += delimiter.length - 1;
            } else {
                temp += string[i];
            }
        }
        result.push(temp);
    }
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
