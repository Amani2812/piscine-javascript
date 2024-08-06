function firstDayWeek(week, year) {
    const firstDayOfYear = new Date(`${year}-01-01`);
    const dayOfWeek = firstDayOfYear.getDay();
    const firstMonday = new Date(firstDayOfYear);
    if (dayOfWeek !== 1) {
        const daysToAdd = (dayOfWeek === 0 ? 1 : 8 - dayOfWeek);
        firstMonday.setDate(firstDayOfYear.getDate() + daysToAdd);
    }
    const firstDayOfWeek = new Date(firstMonday);
    firstDayOfWeek.setDate(firstMonday.getDate() + (week - 1) * 7);
    if (firstDayOfWeek.getFullYear() < parseInt(year)) {
        firstDayOfWeek.setFullYear(parseInt(year));
        firstDayOfWeek.setMonth(0);
        firstDayOfWeek.setDate(1);
    }
    const day = String(firstDayOfWeek.getDate()).padStart(2, '0');
    const month = String(firstDayOfWeek.getMonth() + 1).padStart(2, '0');
    const formattedDate = `${day}-${month}-${year}`;
    return formattedDate;
}