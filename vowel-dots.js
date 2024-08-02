const vowels = /[aeiou]/i;

function addDotsAfterVowels(str) {
    if (typeof str !== 'string') {
        throw new Error('Input must be a string');
    }
    return str.replace(vowels, (match) => match + '.');
}

console.log(addDotsAfterVowels("Hello World"));