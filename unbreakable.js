function split(string, delimiter) {
    if (delimiter === undefined) {
        delimiter = /\s+/;
    }
    var result = [];
    var temp = '';
    for (var i = 0; i < string.length; i++) {
        if (delimiter instanceof RegExp && delimiter.test(string[i])) {
            if (temp) result.push(temp);
            temp = '';
        } else if (string[i] === delimiter) {
            result.push(temp);
            temp = '';
        } else {
            temp += string[i];
        }
    }
    if (temp) result.push(temp);
    return result;
}

function join(array, delimiter = '') {
    var result = '';
    for (var i = 0; i < array.length; i++) {
        result += array[i];
        if (i < array.length - 1) {
            result += delimiter;
        }
    }
    return result;
}