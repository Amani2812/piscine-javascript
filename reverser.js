function reverse(input) {
    if (Array.isArray(input)) {
        let reversedArray = [];
        for (let i = input.length - 1; i >= 0; i--) {
            reversedArray.push(input[i]);
        }
        return reversedArray;
    } else if (typeof input === 'string') {
        let reversedString = '';
        for (let i = input.length - 1; i >= 0; i--) {
            reversedString += input[i];
        }
        return reversedString;
    }
}
