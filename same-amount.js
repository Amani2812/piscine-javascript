function sameAmount(str, regex1, regex2) {
    return (str.match(regex1) || []).length === (str.match(regex2) || []).length;
}