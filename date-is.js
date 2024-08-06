function isValid(date) {
    return date instanceof Date && !isNaN(date);
}
function isAfter(date1, date2) {
    return isValid(date1) && isValid(date2) && date1 > date2;
}
function isBefore(date1, date2) {
    return isValid(date1) && isValid(date2) && date1 < date2;
}
function isFuture(date) {
    return isValid(date) && date > new Date();
}
function isPast(date) {
    return isValid(date) && date < new Date();
}
console.log(isValid(new Date('2024-03-16T10:30:00')));
console.log(isAfter(new Date('2024-03-16T10:30:00'),new Date('2024-03-16T10:00:00')));
console.log(isBefore(new Date('2024-08-05'), new Date('2024-08-06')));
console.log(isFuture(new Date('2025-01-01')));
console.log(isPast(new Date('2025-01-01')));