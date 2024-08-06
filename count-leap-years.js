function countLeapYears(date) {
    const year = date.getFullYear();
    function leapYearsUpTo(year) {
        year -= 1;
        let count = Math.floor(year / 4) - Math.floor(year / 100) + Math.floor(year / 400);
        return count;
    }
    return leapYearsUpTo(year);
}