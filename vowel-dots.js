function vowelDots(str) {
        let vowels = /[aeiou]/gi;
        return str.replace(vowels, function(match) {
            return match + '.';
        });
    }   
    console.log(vowelDots("Hello World"));