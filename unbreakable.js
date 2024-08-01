function split(str, separator) {
    // Check if the input string is valid
    if (typeof str !== 'string') {
        throw new TypeError('First argument must be a string');
    }

    // Initialize an empty array to hold the split parts
    const result = [];
    let currentPart = '';

    // If separator is an empty string, return an array of characters
    if (separator === '') {
        for (let i = 0; i < str.length; i++) {
            result.push(str[i]);
        }
        return result;
    }

    // Iterate over the string to manually split it
    for (let i = 0; i < str.length; i++) {
        if (str.substring(i, i + separator.length) === separator) {
            result.push(currentPart);
            currentPart = '';
            i += separator.length - 1;
        } else {
            currentPart += str[i];
        }
    }

    // Push the last part
    result.push(currentPart);

    return result;
}
function join(arr, separator) {
    // Check if the input is a valid array
    if (!Array.isArray(arr)) {
        throw new TypeError('First argument must be an array');
    }

    // Initialize an empty string to hold the joined result
    let result = '';

    // Iterate over the array to manually join the elements
    for (let i = 0; i < arr.length; i++) {
        result += arr[i];
        if (i < arr.length - 1) {
            result += separator;
        }
    }

    return result;
}
