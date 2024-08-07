function longWords(arr) {
    return arr.every(val => val.length > 5);
}

function oneLongWord(arr) {
    return arr.some(val => val.length >= 10);
}

function noLongWords(arr) {
    return arr.every(val => val.length < 7);
}