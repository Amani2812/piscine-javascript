function pyramid(str, int) {
    let result = ''
    let currentLine = 1
    for (let i = 1; i <= int; i++) {
        result += ' '.repeat(int - i).repeat(str.length)
        result += str.repeat(i * 2 - 1)
        if (i === int) {
            return result
        }
        result += '\n'
    }
    return result
}
console.log(pyramid('A', 5))