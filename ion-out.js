function ionOut(string) {
    let words = string.split(' ');
    let result = words.filter(word => word.includes('tion')).map(word => word.replace('ion', ''));
    return result;
}
console.log(ionOut("citation education nation"));