function firstDayWeek(week, year) {
    const firstDayOfYear = new Date(`${year}-01-01`);
    let firstMonday = new Date(firstDayOfYear);

    if (week === 1) {
        return `${String(firstDayOfYear.getDate()).padStart(2, '0')}-${String(firstDayOfYear.getMonth() + 1).padStart(2, '0')}-${year}`;
    }
    
    const dayOfWeek = firstDayOfYear.getDay();
    const daysToAdd = (dayOfWeek === 0 ? 1 : 8 - dayOfWeek);
    firstMonday.setDate(firstDayOfYear.getDate() + daysToAdd);

    firstMonday.setDate(firstMonday.getDate() + (week - 2) * 7);

    const day = String(firstMonday.getDate()).padStart(2, '0');
    const month = String(firstMonday.getMonth() + 1).padStart(2, '0');
    const formattedDate = `${day}-${month}-${year}`;
    
    return formattedDate;
}