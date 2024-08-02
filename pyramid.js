function pyramid(char, height) {
    let result = '';
    for (let i = 0; i < height; i++) {
        // Add spaces for alignment
        result += ' '.repeat(height - i - 1);
        // Add characters for pyramid shape
        result += char.repeat(2 * i + 1);
        if (i < height - 1) {
            result += '\n';
        }
    }
    return result;
}