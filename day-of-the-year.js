function dayOfTheYear(date) {
    const year = date.getFullYear();
    const startOfYear = new Date(year, 0, 1);
    const diffInMilliseconds = date - startOfYear;
    const diffInDays = Math.floor(diffInMilliseconds / (1000 * 60 * 60 * 24)) + 1;
    return diffInDays;
};