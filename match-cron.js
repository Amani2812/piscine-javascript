function matchCron(cron, date) {
    const [cronMinute, cronHour, cronDay, cronMonth, cronDayOfWeek] = cron.split(' ');

    const minute = date.getMinutes();
    const hour = date.getHours();
    const day = date.getDate();
    const month = date.getMonth() + 1; 
    const dayOfWeek = date.getDay() || 7; 

    function matches(cronField, dateField) {
        return cronField === '*' || parseInt(cronField) === dateField;
    }

    return matches(cronMinute, minute) &&
           matches(cronHour, hour) &&
           matches(cronDay, day) &&
           matches(cronMonth, month) &&
           matches(cronDayOfWeek, dayOfWeek);
}