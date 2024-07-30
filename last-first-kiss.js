function first (input){
if (typeof input == 'string') {
    return input.charAt(0);
}
}
function last(input){
    if (typeof input == 'string') {
        return input.charAt(input.length - 1);
    }
}
function kiss(input){
    if (typeof input == 'string') {
        const firstCharacter = input.charAt(0);
        const lastCharacter = input.charAt(input.length - 1);
        return [lastCharacter, firstCharacter];
    }
}
console.log(kiss('yolo'));
console.log(last('yolo'));
console.log(first('yolo'));