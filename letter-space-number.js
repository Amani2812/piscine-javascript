function letterSpaceNumber(str){
let result = [];
let regex = /([a-zA-Z])\s([0-9])(?!\w)/
let match = regex.exec(str);
while(match !== null){
    result.push(match[0]);
    match = regex.exec(str);
    }
    return result;
}
console.log(letterSpaceNumber("Hello 1 World 2")); // ["Hello 1", "