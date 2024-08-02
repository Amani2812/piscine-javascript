function sameAmount(str, regex1, regex2) {
    return (str.match(regex1) || []).length === (str.match(regex2) || []).length;
}
const regex1 = /a/g;
const regex2 = /b/g;
console.log(sameAmount('abab', regex1, regex2));