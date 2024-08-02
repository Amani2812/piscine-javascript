function pyramid(char, height) {
    let result = '';
    for (let i = 0; i < height; i++) {
        let spaces = height - i - 1;
        result += '  '.repeat(spaces) + (char + ' ').repeat(2 * i + 1);
        if (i < height - 1) {
            result += '\n';
        }
    }
    return result;
}