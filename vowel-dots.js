function vowelDots(str){
    var vowels = "aeiouAEIOU";
    let result = "";
    for (let i = 0; i < str.length; i++) {
        if (vowels.includes(str[i])) {
            result += str[i] + ".";
            } else {
                result += str[i];
                }
                }
                return result;
}
console.log(vowelDots("Hello World"));