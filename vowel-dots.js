
function addDotsAfterVowels(str) {
    if (typeof str !== 'string') {
        throw new Error('Input must be a string');
    }
    const vowelRegex = /[aeiou]/gi;
    return str.replace(vowelRegex, (match) => match + '.');
}
console.log(addDotsAfterVowels("Hello World"));