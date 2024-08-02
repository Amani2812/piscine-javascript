function sameAmount(string, regex1, regex2) {
    let matches1 = string.match(new RegExp(regex1, 'g'));
    let matches2 = string.match(new RegExp(regex2, 'g'));
    matches1 = matches1 === null ? [] : matches1;
    matches2 = matches2 === null ? [] : matches2;
    return matches1.length === matches2.length;
}