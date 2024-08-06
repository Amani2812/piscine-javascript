function firstDayWeek(week, year) {
    const firstDayOfYear = new Date(`${year}-01-01`);
    let firstMonday = new Date(firstDayOfYear);
    
    const dayOfWeek = firstDayOfYear.getDay();
    if (dayOfWeek !== 1) {
        const daysToAdd = (dayOfWeek === 0 ? 1 : 8 - dayOfWeek);
        firstMonday.setDate(firstDayOfYear.getDate() + daysToAdd);
    }

    if (week === 1) {
        firstMonday = firstDayOfYear;
    } else {
        firstMonday.setDate(firstMonday.getDate() + (week - 2) * 7);
    }

    const day = String(firstMonday.getDate()).padStart(2, '0');
    const month = String(firstMonday.getMonth() + 1).padStart(2, '0');
    const formattedDate = `${day}-${month}-${year}`;
    
    return formattedDate;
}