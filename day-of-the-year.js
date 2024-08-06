function dayOfTheYear(date) {
    const startOfYear = new Date(date.getFullYear(), 0, 1);
    const diff = date - startOfYear;
    const daysSinceFirstDay = Math.floor(diff / (1000 * 60 * 60 * 24)) + 1;
    return daysSinceFirstDay;
}