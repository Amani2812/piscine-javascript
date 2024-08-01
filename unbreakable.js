function split(string, delimiter) {
    if (delimiter === undefined) {
        return string.trim().split(/\s+/);
    } else {
        return string.split(delimiter);
    }
}
function join(array, delimiter = '') {
    return array.join(delimiter);
}
