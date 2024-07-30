function dogYears(planet, ageInSeconds) {
    if (ageInSeconds <= 0) {
        alert('Age in seconds must be a positive number');
        return;
    }

    const planetConversionFactors = {
        'earth': 1.0,
        'mercury': 0.2408467,
        'venus': 0.61519726,
        'mars': 1.8808158,
        'jupiter': 11.862615,
        'saturn': 29.447498,
        'uranus': 84.016846,
        'neptune': 164.79132
    };

    if (!planetConversionFactors[planet.toLowerCase()]) {
        alert('Invalid planet');
        return;
    }

    let earthYears = ageInSeconds / 31536000 * planetConversionFactors[planet.toLowerCase()];
    const dogYears = earthYears * 7;
    alert(`Your dog is ${dogYears.toFixed(2)} years old on ${planet}!`);
    return dogYears;
}