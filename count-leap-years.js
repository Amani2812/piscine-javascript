function countLeapYears(date) {
    const year = date.getFullYear();
    function leapYearsUpTo(year) {
        let count = Math.floor(year / 4);
        count -= Math.floor(year / 100);
        count += Math.floor(year / 400);
        return count;
    }
    return leapYearsUpTo(year);
}