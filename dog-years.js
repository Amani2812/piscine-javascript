function dogYears(planet, ageInSeconds) {
    let earthYears;
    switch (planet.toLowerCase()) {
        case 'earth':
            earthYears = ageInSeconds / 31536000;
            break;
        case 'mercury':
            earthYears = ageInSeconds / 31536000 * 0.2408467;
            break;
        case 'venus':
            earthYears = ageInSeconds / 31536000 * 0.61519726;
            break;
        case 'mars':
            earthYears = ageInSeconds / 31536000 * 1.8808158;
            break;
        case 'jupiter':
            earthYears = ageInSeconds / 31536000 * 11.862615;
            break;
        case 'saturn':
            earthYears = ageInSeconds / 31536000 * 29.447498;
                break;
        case 'uranus':
            earthYears = ageInSeconds / 31536000 * 84.016846;
            break;
        case 'neptune':
            earthYears = ageInSeconds / 31536000 * 164.79132;
            break;
        default:
            alert('Invalid planet');
            return;
    }
    const dogYears = earthYears * 7;
    alert(`Your dog is ${dogYears.toFixed(2)} years old on ${planet}!`);
}